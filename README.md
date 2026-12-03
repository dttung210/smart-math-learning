# SMART MATH LEARNING 3.0 — Bộ khởi động Antigravity Windows

**Đọc SETUP_GUIDE.md trước.** Đây là bộ cài online, không phải website đã triển khai hoặc bản offline đủ repo. Kế thừa mã nguồn UI 2.0, sửa kiến trúc Workers+D1+Drive. Tất cả repo tải từ GitHub khi chạy; npm từ registry chính thức. Không dùng Apps Script/Sheets/Clasp/Firebase.

## Dùng ngay
1. Giải nén thư mục mới. `01_CAI_DAT.bat` → Y (kiểm tra/cài Node, Git, npm, tải repo, build + tests).
2. `02_KIEM_TRA.bat` (kiểm tra local).
3. Tùy chọn `05_XEM_GIAO_DIEN.bat` (demo localhost, chưa kết nối thật).
4. Mở thư mục này trong Antigravity. Chạy `04_MO_PROMPT.bat` và dán prompt vào Agent. Agent điều phối.
5. Khi Agent yêu cầu, chạy `03_KET_NOI_CLOUDFLARE.bat` và xác thực Google/GitHub theo SETUP_GUIDE.

Không cần tự nhập lệnh hoặc chỉnh code. Không ghi đè dự án đang làm. Không chọn paid/billing. Không công khai thư mục Drive hoặc lưu secret vào GitHub.

## Bên trong
- 13 repo trong repos.json (clone tham khảo, không chạy toàn bộ repo).
- web/: UI mẫu React/Vite kế thừa; schema D1; Worker GET health/catalog đọc thử; 5 unit test. API quản trị chưa được lập trình và cố ý từ chối. Cấu hình mẫu có ID giả, không deploy trực tiếp.
- MASTER_PROMPT.txt, AGENTS.md: điều phối chi tiết, thay thế bản cũ.
- PROJECT_SPEC.md, ARCHITECTURE.md, SETUP_GUIDE.md, TASKS.md, SOURCES.md, TEST_STATUS.md: tài liệu và nghiệm thu.

## Phạm vi
Giai đoạn 1 giáo viên đăng nhập Google, HS không login; upload trực tiếp Drive, D1 danh mục, Worker host frontend + API, GitHub chỉ source. Tài khoản HS để giai đoạn 2 khi có yêu cầu. Link Drive public có thể bị chia sẻ, giới hạn phát do Google. Chưa kiểm thử Windows, npm build, tài khoản thật hoặc deploy tại thời điểm đóng gói; xem TEST_STATUS.md.
