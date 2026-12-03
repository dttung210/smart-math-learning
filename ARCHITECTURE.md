# Kiến trúc hệ thống — SMART MATH LEARNING (GitHub Only)

Cập nhật: 2026-12-03

## 1. Sơ đồ tổng thể

```
[Máy tính Giáo viên]
  MO_QUAN_TRI.bat -> scripts/admin-server.mjs (http://127.0.0.1:8787/admin)
    ├── Lưu dữ liệu đầy đủ (gồm bản nháp, cấu hình) -> .local/admin-data.json (KHÔNG đẩy lên GitHub)
    ├── Tự động sao lưu JSON -> .local/backups/
    ├── Google Identity Services (OAuth drive.file trong RAM) -> Upload trực tiếp MP4 lên Google Drive
    └── Xuất bản -> lọc chỉ các mục 'published' ra web/public/catalog.json -> git push lên GitHub

[GitHub & Học sinh]
  GitHub Repository -> GitHub Actions (.github/workflows/deploy-pages.yml) -> GitHub Pages
    └── Website Học sinh tĩnh (React + Vite + Tailwind + shadcn/ui):
          - Truy cập công khai, KHÔNG yêu cầu đăng nhập
          - Đọc web/public/catalog.json
          - Phát video MP4 qua Google Drive /preview (16:9)
```

## 2. Nguyên tắc bảo mật & tách biệt dữ liệu
- **Không dùng Cloudflare, Firebase, Apps Script, Google Sheets hay dịch vụ trả phí**.
- **Trang Quản trị chỉ chạy cục bộ** tại `http://127.0.0.1:8787/admin`. Trên GitHub Pages, thành phần quản trị không được kích hoạt.
- **Không lộ bí mật lên GitHub**:
  - `.local/admin-data.json` (chứa `googleClientId`, `ownerEmail`, `rootFolderId`, các bài nháp `draft`/`hidden`) nằm trong `.gitignore` và bị `admin-server.mjs` chặn tuyệt đối khi `git commit`.
  - `web/public/catalog.json` chỉ chứa các Khối lớp → Chương → Bài học → Chủ đề → Video đều đang ở trạng thái `published`.
- **Google Drive (20.00 TB)**:
  - Thư mục gốc `SMART_MATH_LEARNING` giữ nguyên **PRIVATE**.
  - Video mới tải lên mặc định là `draft` (riêng tư). Chỉ khi giáo viên bấm **Xuất bản** và xác nhận cảnh báo chia sẻ liên kết, hệ thống mới cấp quyền `anyone` (chỉ đọc) cho **riêng file video đó**.
