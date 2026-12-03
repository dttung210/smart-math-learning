# Tiến độ dự án — SMART MATH LEARNING (GitHub Only)

Cập nhật lần cuối: 2026-12-03

- [x] Kiểm tra môi trường Windows, Node `v22.23.4`, Git `2.56.0`, Playwright `1.65.2`, `web/` dependencies & 13 repo tham khảo.
- [x] Cấu hình Vite (`base: './'`), `web/public/catalog.json`, và GitHub Actions (`.github/workflows/deploy-pages.yml`).
- [x] Xây dựng Local Admin Server (`scripts/admin-server.mjs`) và file khởi động 1 lần bấm (`MO_QUAN_TRI.bat`).
- [x] Cập nhật Giao diện Học sinh tĩnh (`StudentPublicView.tsx`) và Quản trị cục bộ (`AdminDashboard.tsx`) hỗ trợ 5 cấp, upload nhiều MP4 trực tiếp Drive, sao lưu/khôi phục JSON, và nút đồng bộ GitHub Pages.
- [x] Kiểm thử `npm run build` (`3.10s`) và Playwright E2E (`e2e-github-only.mjs`) đạt **PASS 100%**.
- [x] Cập nhật đầy đủ `ARCHITECTURE.md`, `TEST_REPORT.md`, `SECURITY_REPORT.md`, `USER_GUIDE.md`, `CHANGELOG.md`.
- [x] Kết nối GitHub `https://github.com/dttung210/smart-math-learning` và bật GitHub Pages (`GitHub Actions`).
- [ ] Xác minh URL thật `https://dttung210.github.io/smart-math-learning/` sau khi GitHub Actions build xong và bàn giao.
