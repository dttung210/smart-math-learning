# Báo cáo Kiểm thử — SMART MATH LEARNING (Cloudflare Full-Stack)

Cập nhật: 2026-12-03

| # | Hạng mục kiểm thử | Môi trường | Kết quả | Bằng chứng thực tế |
|---|---|---|---|---|
| 1 | Unit test Worker (`node --test tests/*.test.mjs`) | Windows Node `v22.23.4` | **PASS** | **5/5 PASS**: health, admin fail-closed, D1 unavailable, SQL pagination & ancestor filtering, không rò rỉ lỗi DB. |
| 2 | TypeScript & Vite build (`npm run build`) | Windows Node `v22.23.4` | **PASS** | Biên dịch sạch `web/dist/` (kèm KaTeX, Motion, shadcn/ui) trong `4.04s`. |
| 3 | Migration D1 (`0001_catalog.sql`, `0002_full_schema.sql`) | Local & Remote D1 (`smart-math-learning-dev`) | **PASS** | Áp dụng thành công 11 bảng lên cả `--local` và `--remote` (`1.22ms`). |
| 4 | Bảo mật API trực tiếp (`e2e-cloudflare-fullstack.mjs`) | Wrangler dev + D1 local | **PASS** | `/api/admin/dashboard` chưa đăng nhập trả `401`; CSRF origin lạ trả `403`; tài khoản `HS002` bị khóa trả `403`. |
| 5 | Luồng Học sinh & Mobile UI (`390x844`) | Playwright Chromium | **PASS** | `HS001` (128-bit secret) đăng nhập thành công, chỉ thấy khóa được cấp (`Toán 9`), ẩn khóa chưa cấp (`Toán 12`) & video `draft`, không lưu token trong WebStorage, không tràn ngang mobile, đăng xuất thu hồi phiên ngay (`401`). |
| 6 | Triển khai Cloudflare Workers thật | `https://smart-math-learning-dev.smart-math-learning-web.workers.dev` | **PASS** | Đã triển khai Worker + D1 remote; chờ cấu hình Worker Secrets (`GOOGLE_CLIENT_ID`, `OWNER_EMAIL`) để mở khóa Google Login Admin. |
