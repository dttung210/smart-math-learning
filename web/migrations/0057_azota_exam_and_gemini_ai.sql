-- Migration 0057: Azota-style Exam Room & Gemini AI Key Rotation + Model Selection

CREATE TABLE IF NOT EXISTS ai_gemini_keys (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  label TEXT NOT NULL DEFAULT '',
  api_key TEXT NOT NULL UNIQUE,
  key_mask TEXT NOT NULL DEFAULT '',
  enabled INTEGER NOT NULL DEFAULT 1,
  priority INTEGER NOT NULL DEFAULT 0,
  usage_count INTEGER NOT NULL DEFAULT 0,
  error_count INTEGER NOT NULL DEFAULT 0,
  last_status INTEGER,
  last_error TEXT NOT NULL DEFAULT '',
  last_used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ai_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO ai_settings (key, value) VALUES
  ('active_model', 'gemini-2.5-flash'),
  ('available_models_json', '["gemini-2.5-flash","gemini-2.5-pro","gemini-2.0-flash"]'),
  ('last_models_sync_at', '');

CREATE TABLE IF NOT EXISTS azota_exams (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  grade TEXT NOT NULL DEFAULT 'Toán 9',
  subject TEXT NOT NULL DEFAULT 'Toán THCS',
  description TEXT NOT NULL DEFAULT '',
  duration_minutes INTEGER NOT NULL DEFAULT 45,
  open_at TEXT,
  close_at TEXT,
  status TEXT NOT NULL DEFAULT 'published',
  source_content TEXT NOT NULL DEFAULT '',
  answer_key_text TEXT NOT NULL DEFAULT '',
  questions_json TEXT NOT NULL DEFAULT '[]',
  total_mcq_points REAL NOT NULL DEFAULT 6.0,
  total_essay_points REAL NOT NULL DEFAULT 4.0,
  allow_ai_grade INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS azota_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  exam_id INTEGER NOT NULL,
  student_id INTEGER,
  student_name TEXT NOT NULL DEFAULT '',
  student_code TEXT NOT NULL DEFAULT '',
  started_at TEXT NOT NULL DEFAULT (datetime('now')),
  submitted_at TEXT NOT NULL DEFAULT (datetime('now')),
  status TEXT NOT NULL DEFAULT 'submitted',
  mcq_answers_json TEXT NOT NULL DEFAULT '{}',
  mcq_score REAL NOT NULL DEFAULT 0,
  mcq_correct_count INTEGER NOT NULL DEFAULT 0,
  mcq_total_count INTEGER NOT NULL DEFAULT 0,
  essay_images_json TEXT NOT NULL DEFAULT '[]',
  essay_score REAL,
  total_score REAL NOT NULL DEFAULT 0,
  ai_feedback TEXT NOT NULL DEFAULT '',
  teacher_feedback TEXT NOT NULL DEFAULT '',
  graded_by TEXT NOT NULL DEFAULT '',
  graded_at TEXT,
  expires_at TEXT DEFAULT (datetime('now', '+10 days')),
  FOREIGN KEY (exam_id) REFERENCES azota_exams(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_azota_exams_status ON azota_exams(status, grade);
CREATE INDEX IF NOT EXISTS idx_azota_submissions_exam ON azota_submissions(exam_id, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_azota_submissions_student ON azota_submissions(student_id, exam_id);

-- Seed 1 sample Azota Math 9 exam (MCQ + Essay) so teachers & students can test immediately
INSERT OR IGNORE INTO azota_exams (
  id, title, grade, subject, description, duration_minutes, status,
  total_mcq_points, total_essay_points, allow_ai_grade, questions_json, answer_key_text
) VALUES (
  1,
  'Đề Luyện Thi Mẫu Toán 9 — Căn Bậc Hai & Phương Trình Bậc Hai (Chuẩn Azota)',
  'Toán 9',
  'Toán THCS',
  'Đề luyện thi mẫu gồm 4 câu Trắc nghiệm chấm điểm tự động và 2 câu Tự luận nộp ảnh bài làm trực tiếp cho Giáo viên & AI Gemini chấm.',
  45,
  'published',
  6.0,
  4.0,
  1,
  '[{"id":"q1","type":"mcq","points":1.5,"prompt":"Điều kiện xác định của biểu thức $\\sqrt{2x - 4}$ là:","options":["$x \\ge 2$","$x > 2$","$x \\le 2$","$x \\ge -2$"],"correctIndex":0,"explanation":"Biểu thức $\\sqrt{2x-4}$ xác định khi $2x - 4 \\ge 0 \\Leftrightarrow x \\ge 2$."},{"id":"q2","type":"mcq","points":1.5,"prompt":"Giá trị của biểu thức $\\sqrt{(3 - \\sqrt{10})^2} + 3$ bằng:","options":["$\\sqrt{10}$","$6 - \\sqrt{10}$","$\\sqrt{10} - 6$","$6 + \\sqrt{10}$"],"correctIndex":0,"explanation":"Vì $3 = \\sqrt{9} < \\sqrt{10}$ nên $|3 - \\sqrt{10}| = \\sqrt{10} - 3$, cộng thêm $3$ được $\\sqrt{10}$."},{"id":"q3","type":"mcq","points":1.5,"prompt":"Phương trình $x^2 - 5x + 6 = 0$ có tổng hai nghiệm $x_1 + x_2$ và tích $x_1 x_2$ lần lượt là:","options":["$5$ và $6$","$-5$ và $6$","$6$ và $5$","$5$ và $-6$"],"correctIndex":0,"explanation":"Theo định lí Viète: $x_1 + x_2 = -\\frac{b}{a} = 5$ và $x_1 x_2 = \\frac{c}{a} = 6$."},{"id":"q4","type":"mcq","points":1.5,"prompt":"Hàm số bậc nhất $y = (m - 2)x + 3$ đồng biến trên $\\mathbb{R}$ khi và chỉ khi:","options":["$m > 2$","$m < 2$","$m \\ge 2$","$m \\ne 2$"],"correctIndex":0,"explanation":"Hàm số bậc nhất $y = ax + b$ đồng biến khi $a > 0 \\Leftrightarrow m - 2 > 0 \\Leftrightarrow m > 2$."},{"id":"q5","type":"essay","points":2.0,"prompt":"(Tự luận — 2,0 điểm) Rút gọn biểu thức $P = \\left(\\frac{1}{\\sqrt{x}-1} - \\frac{1}{\\sqrt{x}+1}\\right) : \\frac{2}{x-1}$ với $x \\ge 0, x \\ne 1$.","rubric":"Quy đồng trong ngoặc đúng được 1,0đ; chia phân thức và rút gọn ra $P = 1$ đúng được 1,0đ."},{"id":"q6","type":"essay","points":2.0,"prompt":"(Tự luận — 2,0 điểm) Giải phương trình $x^2 - 4x - 5 = 0$ và tính giá trị biểu thức $A = x_1^2 + x_2^2$.","rubric":"Tính $\\Delta = 36 > 0$ và tìm nghiệm $x_1 = 5, x_2 = -1$ được 1,0đ; áp dụng Viète hoặc thay trực tiếp tính $A = 26$ được 1,0đ."}]',
  'Câu 1: A (x >= 2). Câu 2: A (sqrt(10)). Câu 3: A (5 và 6). Câu 4: A (m > 2). Câu 5 (TL 2đ): P = 1. Câu 6 (TL 2đ): x1 = 5, x2 = -1; A = 26.'
);
