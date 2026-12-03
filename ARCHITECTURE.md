# Kiến trúc hệ thống — SMART MATH LEARNING (Cloudflare Full-Stack)

Cập nhật: 2026-12-03

## 1. Tổng quan
- **Frontend & Backend cùng origin**: **Cloudflare Workers Free** (`web/dist/` static assets + Hono API `/api/*`).
- **Cơ sở dữ liệu**: **Cloudflare D1 Free** (`smart-math-learning-dev`, ID `6b210c81-0c35-4554-b471-427fbde0c4a8`) với 11 bảng (`users`, `enrollments`, `courses`, `chapters`, `lessons`, `topics`, `videos`, `sessions`, `login_attempts`, `settings`, `audit_logs`).
- **Lưu trữ video**: **Google Drive** hiện có (`dttung210@gmail.com`, 20.00 TB). Video truyền **trực tiếp từ trình duyệt giáo viên → Google Drive** (Resumable Upload + token ngắn hạn `drive.file` trong RAM), không qua Worker.
- **Mã nguồn**: **GitHub** (`https://github.com/dttung210/smart-math-learning`), tuyệt đối không chứa bí mật hay dữ liệu học sinh.

## 2. Bảo mật & Phân quyền
- **Giáo viên (`/admin`)**: Đăng nhập bằng Google Identity Services (OIDC ID Token), Worker xác minh chữ ký RS256 JWKS, `iss`, `aud`, `exp`, `email_verified`, allowlist `OWNER_EMAIL`, và ghim `sub` vào `settings`. Phiên quản trị lưu hash SHA-256 trong D1, cookie `HttpOnly; Secure; SameSite=Lax`.
- **Học sinh (`/student`)**: Không cần Gmail. Giáo viên cấp mã `HS001`, `HS002`... kèm **mã truy cập bí mật ngẫu nhiên >= 128-bit entropy** (chỉ hiển thị 1 lần, lưu `SHA-256(salt + ':' + secret)` trong D1). Chống brute-force (`login_attempts`, khóa tạm 15 phút sau 5 lần sai), tùy chọn 1 phiên đồng thời, kiểm tra trạng thái/hạn dùng/khóa học ở server.
- **Giới hạn bảo vệ video**: Tài khoản website kiểm soát danh mục học liệu và quyền hiển thị. Vì học sinh xem không cần Gmail, từng video khi xuất bản được bật `anyone` (chỉ đọc) trên Drive; người có link trực tiếp có thể xem bên ngoài website. Thư mục gốc `SMART_MATH_LEARNING` luôn giữ **PRIVATE**.
