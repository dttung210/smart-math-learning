# SMART MATH LEARNING 3.0 — Đặc tả chính thức
Phiên bản này thay thế toàn bộ kiến trúc 1.0/2.0. Không xóa dữ liệu cũ khi nâng cấp.

## Phạm vi đã chốt
- Một website tiếng Việt dùng chung cho giáo viên và dưới 50 học sinh.
- Giai đoạn 1: học sinh truy cập công khai, không đăng nhập. Giáo viên đăng nhập Google, quản trị riêng. Không làm chức năng tài khoản học sinh trong giai đoạn 1.
- Giai đoạn 2 chỉ khi chủ dự án yêu cầu: mã học sinh/mật khẩu, quyền khóa học, khóa/gia hạn, thu hồi phiên. Đăng nhập không tự bảo vệ video Drive công khai.
- Khối lớp → Chương → Bài học → Chủ đề kiến thức tự đặt tên → nhiều video do giáo viên upload. Không bài tập cơ bản/nâng cao, không kiểm tra hay tự đăng ký.
- React, TypeScript, Vite, Tailwind, shadcn/ui, Lucide; giữ giao diện mẫu bản 2.0 đã chỉnh theo giai đoạn 1. Cloudflare Workers Free phục vụ frontend và API cùng origin; D1 Free lưu danh mục và phiên quản trị; Drive hiện có lưu video. GitHub quản lý mã nguồn, không dùng Pages làm nơi đăng nhập.
- Không Apps Script, Sheets, Clasp, Firebase, R2, Stream, VPS hay ứng dụng Windows riêng. Không bật billing/paid plan.
- Upload nhiều video trực tiếp trình duyệt → Drive, đúng parent folder ID, resumable, không qua Worker. Mặc định nháp; chỉ chia sẻ từng video khi giáo viên xác nhận xuất bản.
- Giáo viên quản trị trực tuyến, không dùng IDE/Terminal hằng ngày; có backup, phục hồi, kiểm tra kết nối, sắp xếp, chỉnh sửa, ẩn, thay thế và xóa mềm học liệu.

## Nghiệm thu
Thiết lập bằng Antigravity; người dùng chỉ đăng nhập/cấp quyền/xác nhận tác vụ quan trọng. Kiểm thử OAuth, quyền admin, D1, upload thật, phát ẩn danh, mobile và quota trước khi phát hành. Bộ cài là starter online, UI demo + schema + API đọc thử; chưa phải website hoàn chỉnh.
