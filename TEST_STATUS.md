# Trạng thái kiểm thử hệ thống — SMART MATH LEARNING (v47.0)

Cập nhật lần cuối: 2026-12-24

- **PASS — Unit tests Worker (`npm run test`)**: 7/7 test đạt (health check, fail-closed auth/mutation, D1 unavailable guard, parameterized SQL catalog pagination, safe error handling, strict 3-tier difficulty mix 80/20 – 75/25 – 80/20, `excludeIds` anti-repeat unseen prioritization & cycle-reset fallback).
- **PASS — Biên dịch & Kiểm tra kiểu (`tsc --noEmit && vite build`)**: 0 lỗi TypeScript, build production sạch cho toàn bộ React/Vite/Tailwind v4 + Anti-Repeat Campaign Engine + 4 Sân Khấu Game 3D HTML5 Canvas 60fps + Cloudflare Worker assets.
- **PASS — D1 Migrations (`0037`–`0044`, Hoàn tất Master Plan +780 câu Toán 6–9 KNTT)**: Áp dụng sạch lên cả `--local` và `--remote` (`smart-math-learning-dev`), bổ sung trọn bộ **+780 câu hỏi mới** (78 Dễ / 234 Trung bình / **468 Khó**; 20 câu/chương × 39 chương; 0 lỗi SQL/KaTeX/toán học/vượt chương), nâng tổng kho xuất bản toàn hệ thống lên **3.660 câu** (**1.291 Khó**): Toán 6 (**794** — 258E/248M/288H), Toán 7 (**943** — 307E/301M/335H), Toán 8 (**947** — 296E/310M/341H), Toán 9 (**926** — 283E/316M/327H), Toán 10 (**50** — 37E/13M).
- **PASS — Playwright E2E Full-Stack (`node tests/e2e-cloudflare-fullstack.mjs`)**:
  - Phân quyền & bảo mật: `adminUnauthStatus: 401`, `csrfBlockedStatus: 403`, `lockedUserStatus: 403`, `studentIsolationAndDraftFilter: true`, `noTokenInWebStorage: true`, `sessionRevokedOnLogout: true`.
  - Giao diện & Trải nghiệm: `homeVisualAuditOk: true`, `navClipAudit 1280px` (0px che chữ), `mobileNoOverflow: true` (`390×844`).
  - Luồng học tập & tương tác: `Theory Lab` (20–30 câu Focus Quiz → chẩn đoán theo từng Bài/Chuyên đề → đề xuất đúng Video 1 chạm), Quản lý lịch sử xem Video & truy cập 10 ngày cho Giáo viên, `vioEduGameTested: true` (Anti-Repeat `excludeIds` + Phân tầng độ khó 3 cấp + 4 Sân Khấu Game 3D HTML5 Canvas 60fps + Âm thanh SFX + 3 Thẻ Cấp Độ Lớn + Thưởng phân cấp `x1/x1.5/x2.5` + Trừ 10 điểm Nối bảng Ải 1 + BXH + Đổi Khung Avatar), `forumUpgradeTested: true`.
- **PASS — Production Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health`)**: `ok: true`, `mode: production-ready`, `adminReady: true`, `d1Bound: true`.
