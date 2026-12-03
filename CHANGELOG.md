# Nhật ký thay đổi — CHANGELOG

## v4.0 (GitHub Only — 2026-12-03)
- Chuyển hoàn toàn sang kiến trúc **GitHub Pages + Local Admin (`127.0.0.1`) + Google Drive** theo yêu cầu chốt của chủ dự án.
- Loại bỏ hoàn toàn Cloudflare Workers/D1, Google Apps Script, Google Sheets, Firebase.
- Thêm `scripts/admin-server.mjs` và `MO_QUAN_TRI.bat` khởi động trang quản trị bằng 1 lần bấm chuột.
- Thêm `.github/workflows/deploy-pages.yml` tự động build & deploy GitHub Pages khi `git push`.
- Cập nhật `StudentPublicView.tsx` đọc tĩnh `web/public/catalog.json` (không cần đăng nhập học sinh).
- Kiểm thử Playwright E2E đạt PASS 100% (`0` lỗi console, mobile responsive, lọc sạch bản nháp).
