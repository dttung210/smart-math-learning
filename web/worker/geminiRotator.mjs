/**
 * Gemini API Key Round-Robin Rotator & Azota MCQ Grading Helpers.
 * Security: NEVER expose raw `api_key` in API responses, logs, or errors.
 */

export function maskApiKey(key) {
  const k = String(key || '').trim();
  if (!k) return '';
  if (k.length <= 8) return '***';
  return `${k.slice(0, 4)}...${k.slice(-4)}`;
}

export function gradeMcqAnswers(questions, mcqAnswers) {
  const list = Array.isArray(questions) ? questions : [];
  const answers = mcqAnswers && typeof mcqAnswers === 'object' ? mcqAnswers : {};
  let mcqScore = 0;
  let mcqCorrectCount = 0;
  let mcqTotalCount = 0;
  const details = [];

  for (const q of list) {
    if (!q || q.type !== 'mcq') continue;
    mcqTotalCount += 1;
    const qId = String(q.id || '');
    const selectedRaw = answers[qId];
    const selectedIndex =
      selectedRaw === null || selectedRaw === undefined || selectedRaw === ''
        ? -1
        : Number(selectedRaw);
    const correctIndex = Number(q.correctIndex);
    const points = Number(q.points) > 0 ? Number(q.points) : 0;
    const isCorrect = Number.isInteger(selectedIndex) && selectedIndex === correctIndex;
    if (isCorrect) {
      mcqCorrectCount += 1;
      mcqScore += points;
    }
    details.push({
      id: qId,
      selectedIndex,
      correctIndex,
      isCorrect,
      pointsEarned: isCorrect ? points : 0,
      explanation: String(q.explanation || ''),
    });
  }

  return {
    mcqScore: Math.round(mcqScore * 100) / 100,
    mcqCorrectCount,
    mcqTotalCount,
    details,
  };
}

export async function getActiveGeminiModel(db) {
  try {
    const row = await db
      .prepare("SELECT value FROM ai_settings WHERE key = 'active_model'")
      .first();
    const val = String(row?.value || '').trim();
    return val || 'gemini-2.5-flash';
  } catch {
    return 'gemini-2.5-flash';
  }
}

async function selectCandidateKeys(db, limit = 8) {
  const res = await db
    .prepare(
      `SELECT id, label, api_key, key_mask
       FROM ai_gemini_keys
       WHERE enabled = 1
       ORDER BY priority DESC,
         CASE WHEN last_status IN (400, 401, 403) THEN 1 ELSE 0 END ASC,
         COALESCE(last_used_at, '') ASC,
         id ASC
       LIMIT ?`
    )
    .bind(limit)
    .all();
  return res?.results || [];
}

export async function refreshGeminiModels(db) {
  const keys = await selectCandidateKeys(db, 8);
  if (!keys.length) {
    return { ok: false, error: 'Chưa có API Key Gemini nào đang bật.' };
  }

  let lastErr = 'Không thể kết nối Google Gemini API.';
  for (const row of keys) {
    const apiKey = String(row.api_key || '').trim();
    if (!apiKey) continue;
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, { method: 'GET' });
      const status = res.status;
      if (!res.ok) {
        const errText = `HTTP ${status}`;
        lastErr = errText;
        await db
          .prepare(
            "UPDATE ai_gemini_keys SET error_count = error_count + 1, last_status = ?, last_error = ?, last_used_at = datetime('now') WHERE id = ?"
          )
          .bind(status, errText, row.id)
          .run();
        continue;
      }

      const data = await res.json();
      const rawModels = Array.isArray(data?.models) ? data.models : [];
      const models = Array.from(
        new Set(
          rawModels
            .filter(
              (m) =>
                typeof m?.name === 'string' &&
                m.name.startsWith('models/gemini-') &&
                Array.isArray(m.supportedGenerationMethods) &&
                m.supportedGenerationMethods.includes('generateContent')
            )
            .map((m) => m.name.replace(/^models\//, ''))
        )
      );

      const finalModels = models.length
        ? models
        : ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash'];
      const syncedAt = new Date().toISOString();

      await db.batch([
        db
          .prepare(
            "UPDATE ai_gemini_keys SET usage_count = usage_count + 1, last_status = 200, last_error = '', last_used_at = datetime('now') WHERE id = ?"
          )
          .bind(row.id),
        db
          .prepare(
            "INSERT INTO ai_settings (key, value, updated_at) VALUES ('available_models_json', ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
          )
          .bind(JSON.stringify(finalModels)),
        db
          .prepare(
            "INSERT INTO ai_settings (key, value, updated_at) VALUES ('last_models_sync_at', ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
          )
          .bind(syncedAt),
      ]);

      return {
        ok: true,
        models: finalModels,
        syncedAt,
        usedKeyMask: row.key_mask || maskApiKey(apiKey),
      };
    } catch (err) {
      lastErr = err instanceof Error ? err.message : 'Lỗi mạng khi gọi Gemini';
      await db
        .prepare(
          "UPDATE ai_gemini_keys SET error_count = error_count + 1, last_status = 500, last_error = ?, last_used_at = datetime('now') WHERE id = ?"
        )
        .bind(lastErr.slice(0, 160), row.id)
        .run();
    }
  }

  return { ok: false, error: lastErr };
}

export async function callGeminiWithRotation(
  db,
  { prompt, imageDataUrls = [], modelOverride = '', responseMimeType = '' }
) {
  const model = String(modelOverride || '').trim() || (await getActiveGeminiModel(db));
  const keys = await selectCandidateKeys(db, 8);
  if (!keys.length) {
    return { ok: false, error: 'Chưa có API Key Gemini nào đang bật.' };
  }

  const parts = [{ text: String(prompt || '') }];
  const images = Array.isArray(imageDataUrls) ? imageDataUrls.slice(0, 4) : [];
  for (const dataUrl of images) {
    const m = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl || '').trim());
    if (m) {
      parts.push({
        inlineData: {
          mimeType: m[1],
          data: m[2],
        },
      });
    }
  }

  const payload = {
    contents: [{ role: 'user', parts }],
    ...(responseMimeType ? { generationConfig: { responseMimeType } } : {}),
  };

  let lastErr = 'Không thể gọi Gemini API.';
  for (const row of keys) {
    const apiKey = String(row.api_key || '').trim();
    if (!apiKey) continue;
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const status = res.status;

      if (!res.ok) {
        let detail = `HTTP ${status}`;
        try {
          const errBody = await res.json();
          if (errBody?.error?.message) {
            detail = `HTTP ${status}: ${String(errBody.error.message).slice(0, 120)}`;
          }
        } catch {
          // ignore parse error
        }
        lastErr = detail;
        await db
          .prepare(
            "UPDATE ai_gemini_keys SET error_count = error_count + 1, last_status = ?, last_error = ?, last_used_at = datetime('now') WHERE id = ?"
          )
          .bind(status, detail.slice(0, 180), row.id)
          .run();
        continue;
      }

      const data = await res.json();
      const candidateParts = data?.candidates?.[0]?.content?.parts || [];
      const text = candidateParts
        .map((p) => (typeof p?.text === 'string' ? p.text : ''))
        .join('')
        .trim();

      await db
        .prepare(
          "UPDATE ai_gemini_keys SET usage_count = usage_count + 1, last_status = 200, last_error = '', last_used_at = datetime('now') WHERE id = ?"
        )
        .bind(row.id)
        .run();

      return {
        ok: true,
        text,
        model,
        keyMask: row.key_mask || maskApiKey(apiKey),
      };
    } catch (err) {
      lastErr = err instanceof Error ? err.message : 'Lỗi mạng khi gọi Gemini';
      await db
        .prepare(
          "UPDATE ai_gemini_keys SET error_count = error_count + 1, last_status = 500, last_error = ?, last_used_at = datetime('now') WHERE id = ?"
        )
        .bind(lastErr.slice(0, 160), row.id)
        .run();
    }
  }

  return { ok: false, error: lastErr };
}
