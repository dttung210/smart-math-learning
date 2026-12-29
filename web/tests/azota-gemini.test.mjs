import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.mjs';
import { gradeMcqAnswers, maskApiKey } from '../worker/geminiRotator.mjs';

test('maskApiKey never exposes middle characters and handles short/empty keys', () => {
  assert.equal(maskApiKey(''), '');
  assert.equal(maskApiKey('short'), '***');
  const masked = maskApiKey('AIzaSyD1234567890ABCDEFG');
  assert.equal(masked, 'AIza...DEFG');
  assert.ok(!masked.includes('1234567890'));
});

test('gradeMcqAnswers computes exact server-side MCQ score and ignores essay questions', () => {
  const questions = [
    { id: 'q1', type: 'mcq', points: 1.5, correctIndex: 0, explanation: 'OK 1' },
    { id: 'q2', type: 'mcq', points: 1.5, correctIndex: 2, explanation: 'OK 2' },
    { id: 'q3', type: 'mcq', points: 1.5, correctIndex: 1, explanation: 'OK 3' },
    { id: 'q4', type: 'mcq', points: 1.5, correctIndex: 3, explanation: 'OK 4' },
    { id: 'q5', type: 'essay', points: 4.0, prompt: 'Rút gọn' },
  ];

  const result = gradeMcqAnswers(questions, {
    q1: 0, // +1.5
    q2: 1, // wrong
    q3: 1, // +1.5
    // q4 unanswered
  });

  assert.equal(result.mcqTotalCount, 4);
  assert.equal(result.mcqCorrectCount, 2);
  assert.equal(result.mcqScore, 3);
  assert.equal(result.details.length, 4);
  assert.equal(result.details[0].isCorrect, true);
  assert.equal(result.details[1].isCorrect, false);
  assert.equal(result.details[3].selectedIndex, -1);
});

test('POST /api/admin/ai/grade-essay-scan rejects unauthenticated requests with 401', async () => {
  const req = new Request('https://toan.thaytung.workers.dev/api/admin/ai/grade-essay-scan', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://toan.thaytung.workers.dev',
    },
    body: JSON.stringify({ studentImages: ['data:image/png;base64,iVBORw0KGgo='] }),
  });
  const res = await worker.fetch(req, {
    DB: {
      prepare() {
        return { bind() { return { first: async () => null }; } };
      },
    },
    GOOGLE_CLIENT_ID: 'test-client-id',
    OWNER_EMAIL: 'owner@example.com',
  });
  assert.equal(res.status, 401);
});
