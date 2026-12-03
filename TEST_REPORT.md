# Báo cáo Kiểm thử — SMART MATH LEARNING (GitHub Only)

Cập nhật: 2026-12-03

| # | Hạng mục kiểm thử | Môi trường | Kết quả | Bằng chứng thực tế |
|---|---|---|---|---|
| 1 | Build production (`tsc --noEmit && vite build`) | Windows Node `v22.23.4` | **PASS** | Biên dịch sạch `web/dist/` (`index.html`, CSS, JS) trong `3.10s`, không lỗi TypeScript. |
| 2 | Quản trị cục bộ 5 cấp & tạo 3 chủ đề (`e2e-github-only.mjs`) | `127.0.0.1:8799` + Playwright Chromium | **PASS** | Tạo Khối lớp → Chương → Bài học → 3 Chủ đề (`Chủ đề A/B/C`) → gắn video → xuất bản 1 video, giữ 1 video nháp. |
| 3 | Lọc dữ liệu công khai & chống rò rỉ nháp/cấu hình | `web/public/catalog.json` | **PASS** | `catalog.json` chỉ chứa đúng 1 video đã xuất bản; `Video Nháp Bí Mật` và `googleClientId` không xuất hiện. |
| 4 | Giao diện Học sinh (ẩn danh, mobile `390x844`) | Playwright Chromium | **PASS** | Hiển thị đúng video đã xuất bản, không tràn ngang (`mobileNoOverflow: true`), `0` lỗi console. |
| 5 | Sao lưu & Khôi phục JSON cục bộ | `.local/backups/` | **PASS** | Tự động tạo bản sao lưu trước mỗi lần lưu và tạo bản sao lưu thủ công `backup_*.json` thành công. |
| 6 | Kết nối GitHub & xuất bản GitHub Pages thật | GitHub | **CHỜ XÁC NHẬN** | Đã sẵn sàng `.github/workflows/deploy-pages.yml`; đang chờ thầy/cô đăng nhập/tạo repo GitHub. |
