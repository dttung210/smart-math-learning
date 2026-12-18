# Nhật ký thay đổi — CHANGELOG

## v5.0 — Kho Trò Chơi Toán Học (VioEdu Style) — 2026-12-18
- Tích hợp chức năng **Trò chơi Toán học** (`/game`) trên cùng website `https://toan.thaytung.workers.dev` mà không ảnh hưởng các mục Ôn Lý thuyết, Video, Infographic, Forum hiện có.
- Nạp **1,605 câu hỏi** Toán 6–9 KNTT đã kiểm tra cú pháp KaTeX nghiêm ngặt và chống trùng lặp đáp án/dạng câu (`318+54` Toán 6, `343+60` Toán 7, `352+60` Toán 8, `358+60` Toán 9).
- Xây dựng luật thi Lần 1 tính điểm XP, 1–3 Sao ⭐, Kim cương ảo và thứ tự tham gia theo Chặng; thi lại nhiều lần ở chế độ Tự luyện (`0 XP`); Cửa hàng Khung Avatar bằng Kim cương ảo.
- Bổ sung tab **Kho Trò chơi** trong khu vực Giáo viên (`/admin`) hỗ trợ lọc khối lớp/chặng, Ẩn/Mở chặng, sửa câu hỏi kèm xem trước KaTeX và **Nhập hàng loạt từ Word (`.docx`), Text, CSV**.

## v4.0 (GitHub Only — 2026-12-03)
- Chuyển hoàn toàn sang kiến trúc **GitHub Pages + Local Admin (`127.0.0.1`) + Google Drive** theo yêu cầu chốt của chủ dự án.
- Loại bỏ hoàn toàn Cloudflare Workers/D1, Google Apps Script, Google Sheets, Firebase.
- Thêm `scripts/admin-server.mjs` và `MO_QUAN_TRI.bat` khởi động trang quản trị bằng 1 lần bấm chuột.
- Thêm `.github/workflows/deploy-pages.yml` tự động build & deploy GitHub Pages khi `git push`.
- Cập nhật `StudentPublicView.tsx` đọc tĩnh `web/public/catalog.json` (không cần đăng nhập học sinh).
- Kiểm thử Playwright E2E đạt PASS 100% (`0` lỗi console, mobile responsive, lọc sạch bản nháp).
