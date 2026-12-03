# Hướng dẫn thiết lập — chỉ thao tác khi Agent yêu cầu

## A. Bắt đầu trên Windows
1. Giải nén ZIP vào thư mục mới, ví dụ D:\SMART_MATH_LEARNING_3. Không ghi đè 1.0/2.0 hoặc repo đang làm. Nếu Windows không có D:, dùng Documents. Không chạy trực tiếp trong ZIP.
2. Bấm 01_CAI_DAT.bat, nhập Y. Bộ cài kiểm tra Git/Node, dùng WinGet khi thiếu, tải 13 repo và cài npm dependencies trong web/. Không cần cài Clasp. Khi Windows hỏi quyền cài phần mềm, kiểm tra tên nhà phát hành rồi xác nhận. Nếu lỗi, giữ ảnh lỗi; chạy lại sau khi Agent xử lý. Không cần tắt antivirus, không đổi execution policy toàn máy.
3. Bấm 02_KIEM_TRA.bat. PASS chỉ là build/unit test cục bộ, không phải web thật.
4. Bấm 05_XEM_GIAO_DIEN.bat nếu muốn xem bản mẫu; trình duyệt localhost, Ctrl+C để dừng. Không nhập thông tin thật. Bản mẫu chưa login/upload.
5. Mở Antigravity bằng tài khoản hiện có; chọn Open Folder/Project, chọn đúng thư mục gốc vừa giải nén, không chọn riêng web/. Bấm 04_MO_PROMPT.bat, prompt được mở trong Notepad và thử sao chép clipboard. Ctrl+V vào Agent, gửi. Nếu clipboard lỗi, Ctrl+A Ctrl+C trong Notepad. AGENTS.md là workspace rule. Nếu không tự load, yêu cầu Agent đọc file hoặc vào Customizations > Rules theo phiên bản.
6. Giữ chế độ xác nhận tác vụ nhạy cảm. Agent tiếp tục từ TASKS.md, không dùng prompt 2.0. Nếu cô đã có dự án đang làm, mở dự án đó; yêu cầu Agent so sánh và chuyển các file 3.0 vào nhánh mới, không copy đè hoặc xóa dữ liệu.

## B. Cloudflare (khi Agent yêu cầu)
- Nếu chưa có tài khoản: https://dash.cloudflare.com/sign-up ; tạo tài khoản, xác minh email nếu yêu cầu, vào Workers & Pages. Không mua domain, không chọn Paid, không nhập thẻ.
- Chạy 03_KET_NOI_CLOUDFLARE.bat rồi Y. Wrangler mở trình duyệt, cô kiểm tra đúng tài khoản, bấm Allow sau khi đọc quyền. Nếu trình duyệt không mở, Agent xử lý theo URL CLI cung cấp. `whoami` chỉ xác nhận account kết nối, không chứng minh plan Free; kiểm tra Dashboard riêng.
- Agent xem `wrangler --help`, dùng CLI local để tạo/tái sử dụng D1 dev, khai báo binding DB, áp dụng migrations local trước remote, deploy bản thử nghiệm có kiểm soát để có URL workers.dev cho OAuth. Cô xác nhận tạo tài nguyên Free; không tự deploy UI demo công khai.
- Agent dùng địa chỉ thật của Worker (không đoán URL), thiết lập Google OAuth ở phần C. Sau POC, hoàn thành admin và catalog rồi deploy bản chính. Ghi lại link và tên DB ở .local/ riêng tư.

## C. Google Drive API và OAuth (không phải đăng ký gói Cloud trả phí)
Agent mở https://console.cloud.google.com/ ; hướng dẫn đúng menu đang hiển thị. Mục đích là bật Drive API, không tạo VM/bucket/billing.
1. Chọn đúng Google account sở hữu Drive; kiểm tra quota/chính sách tổ chức. Tạo project mới hoặc tái sử dụng project riêng của app với xác nhận.
2. APIs & Services > Library, tìm Google Drive API > Enable.
3. Google Auth Platform (hoặc OAuth consent screen), thiết lập Branding, Audience và Data Access. Internal chỉ khi Workspace cho phép; External Testing thì thêm đúng Gmail giáo viên vào Test users. Chỉ yêu cầu scope nhận diện và drive.file tối thiểu.
4. Clients > Create client > Web application. Authorized JavaScript origins là origin HTTPS thật (không path), thêm origin localhost dev khi cần; authorized redirect URI đúng callback nếu dùng code flow. Không dùng wildcard hoặc domain giả. Google có thể yêu cầu xác minh domain/app hoặc giới hạn workers.dev; Agent kiểm tra thực tế, báo nếu bị chặn. Không lách.
5. OAuth Client ID cấu hình public phù hợp; Client secret (nếu dùng) nhập trực tiếp Worker secret/secret store tại máy cô, không gửi qua chat, screenshot, GitHub hay file prompt. Agent không in token/secret. Cô xác nhận OAuth consent, giới hạn quyền thư mục dự án.
6. Kiểm tra trạng thái Testing (token/consent có thể cần cấp lại) và chính sách xuất bản phù hợp chỉ một GV. Không tự public ứng dụng OAuth hoặc mở rộng quyền Drive. Khi upload GV có thể cần cấp lại quyền ngắn hạn.

## D. GitHub
Nếu có repo, dùng đúng repo sau khi kiểm tra origin và branch, sao lưu trước. Nếu chưa, Agent hướng dẫn tạo repository (ưu tiên private). GitHub đăng nhập qua trình duyệt/Git Credential Manager hoặc gh CLI chính thức nếu cần. Không cần bật GitHub Pages. Không gửi khóa Google/Cloudflare hoặc dữ liệu học viên. Agent làm git diff, kiểm tra secret, commit/push khi được đồng ý.

## E. Vận hành sau nghiệm thu
Mở website > Góc giáo viên > đăng nhập Google > tạo/chọn bài, chủ đề > kéo thả MP4 > xem tiến độ > kiểm tra video > xác nhận xuất bản. Học sinh mở cùng website và học không đăng nhập. Không phải chạy bộ cài lần nữa, không phải mở Antigravity hằng ngày. Chỉ dùng Agent khi cần cập nhật/khắc phục.

Lưu ý: Học liệu công khai qua link, bất kỳ ai có link đều có thể xem nếu Drive cho phép. Google có thể giới hạn lượt phát. Không có cam kết bảo mật nội dung hay hạn mức miễn phí vĩnh viễn. Chưa nghiệm thu upload thật hoặc triển khai trong bộ cài này.
