# Báo cáo Bảo mật — SMART MATH LEARNING (GitHub Only)

Cập nhật: 2026-12-03

1. **Tách biệt hoàn toàn Quản trị và Công khai**:
   - Giao diện quản trị chỉ hoạt động trên `127.0.0.1` (máy giáo viên) thông qua `scripts/admin-server.mjs`.
   - `admin-server.mjs` kiểm tra header `Origin` trên mọi request ghi (`POST`), chặn các nguồn ngoài `127.0.0.1:8787`.
2. **Bảo vệ thông tin nhạy cảm khỏi GitHub**:
   - `.gitignore` chặn `.local/`, `.env*`, `*.secret.json`, `credentials*.json`, `*.mp4`.
   - `admin-server.mjs` kiểm tra lại danh sách file staged trước khi `git commit` và tự động gỡ nếu phát hiện file nhạy cảm.
   - `web/public/catalog.json` chỉ chứa dữ liệu đã xuất bản, không chứa email, Client ID, hay bài nháp.
3. **Google Drive & Giới hạn chia sẻ video**:
   - Upload video trực tiếp từ trình duyệt giáo viên → Google Drive bằng Google Identity Services token ngắn hạn (`drive.file`), chỉ giữ trong RAM trình duyệt.
   - Thư mục gốc `SMART_MATH_LEARNING` giữ trạng thái **PRIVATE**.
   - Vì học sinh xem không cần đăng nhập Google, video đã xuất bản sử dụng quyền **Bất kỳ ai có liên kết (chỉ xem)** trên Drive; người có link có thể xem bên ngoài website. Khi giáo viên bấm **Ẩn**, hệ thống thu hồi quyền `anyoneWithLink` trên Drive và loại video khỏi `catalog.json`.
