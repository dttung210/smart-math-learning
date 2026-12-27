# Quy ước giao diện — Toán Thầy Tùng (`Editorial Book V3`)

- **Người dùng, nhiệm vụ, hành động ưu tiên:**
  - *Học sinh THCS (Lớp 6–9 & Ôn thi vào 10)*: Xem ngay lộ trình chuẩn SGK Kết Nối Tri Thức (KNTT), thử ngay câu hỏi KaTeX / Video mẫu 1 chạm trên Trang chủ, vào học video 60fps, làm chẩn đoán lý thuyết 3 màu, luyện Đấu trường 4 Game 3D RPG, hỏi bài trên Diễn đàn & nhắn tin riêng với Thầy Tùng.
  - *Giáo viên (Thầy Tùng)*: Quản lý khóa học/video, theo dõi học sinh đã xem & lịch sử đăng nhập, nhắn tin riêng 2 chiều kèm tệp đa định dạng, quản trị câu hỏi & sao lưu D1.
  - *Hành động ưu tiên trên Trang chủ*: Mở ra là thấy ngay dấu ấn sư phạm Thầy Tùng + góc trải nghiệm KaTeX & Video mẫu + nút **Đăng nhập Học sinh / Bắt đầu học ngay** chỉ sau 1 lần bấm.

- **Thẩm mỹ, nguồn tham chiếu, quyết định khác biệt:**
  - *Hướng thắng cuộc (5 → 3 → 1 WebStudioVN)*: **Hướng A — Trang Sách Biên Tập (`Editorial Book`) — Biến thể V3 (`Tạp Chí Ấn Phẩm Nổi Bật`)**.
  - *Nhịp trang*: Masthead tiêu đề serif `Newsreader` cỡ lớn nổi bật toàn chiều ngang; bên dưới chia tỷ lệ **40% Hồ sơ sư phạm Thầy Tùng & CTA 1 chạm / 60% Khung viền đôi sách in chứa Trải nghiệm KaTeX + Video mẫu**.
  - *Khác biệt cốt lõi*: Bỏ kiểu "dashboard AI rập khuôn nhiều bóng neon/pastel loang lổ"; dùng nền giấy ngà ấm dịu mắt (`#FAF8F5`) kết hợp đường kẻ mảnh sách in, drop-cap / số chương biên tập, và tương phản sắc nét giữa Đỏ Son (`#9F1239`), Navy Mực (`#0F172A`) và Giấy Ngà.

- **Nội dung, giọng điệu, điều cần tránh:**
  - Tiếng Việt chuẩn sư phạm, gần gũi, rõ ràng, tuyệt đối không cắt dấu (kiểm thử với chuỗi chuẩn `"Đường tiệm cận • Nguyễn Thị Ánh Tuyết • Ứng dụng đạo hàm"`).
  - Tránh số người dùng giả, khẩu hiệu chung chung, thẻ lồng nhau nhiều tầng, tiêu đề tô màu một từ vô cớ, biểu tượng trang trí lặp lại mọi dòng.

- **Màu theo vai trò (Light Mode / Dark Mode), độ tương phản ≥ 4.5:1:**
  - *Nền chính (Giấy Sách)*: `#FAF8F5` (Light) / `#141210` (Dark)
  - *Nền phân vùng xen kẽ (Giấy Sách Trầm / Slate Ấm)*: `#F2EDE4` (Light) / `#1D1916` (Dark)
  - *Nền khối nhấn (Navy Mực / Đỏ Son Đậm)*: `#0F172A` (Light) / `#090B10` (Dark)
  - *Chữ chính*: `#0F172A` (Light) / `#F8F5EE` (Dark) — đạt tương phản > 12:1 (`homeVisualAuditOk` `h1` dùng `text-foreground dark:text-white`).
  - *Chữ phụ*: `#475569` (Light) / `#B8B0A4` (Dark)
  - *Màu nhấn chính (Editorial Crimson & Royal Navy)*: `#9F1239` (Đỏ Son Sách In — hover `#881337`) / Dark `#FB7185` hoặc giữ sắc độ Đỏ Son `#E11D48` chữ trắng; đồng bộ các màu chức năng nhận diện theo Tab/Khối lớp (`Toán 6` Sky, `Toán 7` Emerald, `Toán 8` Amber, `Toán 9` Violet) nhưng giữ khung thẻ & đường kẻ tinh tế kiểu sách biên tập.
  - *Trạng thái*: Thành công `#059669`, Cảnh báo `#D97706`, Lỗi `#DC2626`, Focus Ring `2px solid #9F1239`.

- **Font có dấu, font dự phòng, cỡ, độ đậm, khoảng dòng, cách trình bày số và toán:**
  - *Tiêu đề biên tập (Display/Heading)*: `'Newsreader', Georgia, 'Times New Roman', serif` (hỗ trợ đầy đủ dấu tiếng Việt `vietnamese` subset, độ đậm `600–800`, line-height `1.12–1.25`).
  - *Nội dung & Giao diện (Body/UI)*: `'Be Vietnam Pro', system-ui, -apple-system, sans-serif` (cỡ `15–16px`, line-height `1.6`).
  - *Toán học*: Giữ nguyên KaTeX chuẩn nguồn, `tabular-nums` cho điểm số/thời gian/tiến độ; công thức dài có vùng cuộn ngang riêng (`overflow-x-auto`).

- **Lưới, chiều rộng đọc, khoảng cách, cách đổi bố cục trên điện thoại:**
  - Container chính `max-w-[1280px]` (`px-4 sm:px-6`), vùng đọc chữ dài tối đa `68ch`.
  - Kiểm thử bắt buộc 5 kích thước: `360px`, `390px`, `768px`, `1024px`, `1440px`; trên Mobile (`< 768px`) tự động xếp 1 cột, bỏ `min-width` cứng, không tràn ngang (`scrollWidth <= innerWidth`).

- **Nút, liên kết, ô nhập, bảng và các trạng thái:**
  - Vùng chạm tối thiểu `44 × 44px` trên di động; nút active luôn tương phản tuyệt đối (`bg-slate-900 text-white` hoặc `bg-[#9F1239] text-white`, không bao giờ trắng-trên-trắng).
  - Bảng dữ liệu rộng (Admin, Bảng Xếp Hạng) có `overflow-x-auto` riêng, tiêu đề cột rõ ràng.

- **Ảnh, quyền dùng, mô tả thay thế, chuyển động và chế độ giảm chuyển động:**
  - Sử dụng ảnh 3D/MathVerse hợp lệ hiện có trong `web/public/images/` đóng khung viền sách in sắc nét, luôn đặt `alt` mô tả đầy đủ.
  - Tôn trọng `@media (prefers-reduced-motion: reduce)` và giữ mặc định **Chế độ Siêu Mượt 60fps** (`.video-focus-smooth`) khi phát Video.

- **Kiểm thử, bằng chứng, điều chưa xác nhận:**
  - `npm run check` (`18/18`+ unit tests + `tsc --noEmit` + `vite build`).
  - `node tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).
  - Kiểm tra bàn phím (`Tab`, `Enter`, `Esc`), 5 kích thước `360/390/768/1024/1440px`, và `/api/health` HTTP 200 trên `https://toan.thaytung.workers.dev/`.
