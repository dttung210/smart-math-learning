# Web starter 3.0
UI cục bộ kế thừa 2.0, đã bỏ tab quản lý HS giai đoạn 1. Chưa nối API thật.
- `npm install` / `npm ci` nếu lockfile có sẵn. `npm run dev` chỉ localhost, `npm run check` chạy unit test và build.
- `worker/index.mjs`: GET /api/health, GET /api/catalog đọc D1; tất cả ghi/admin 503. Không phải backend production.
- `migrations/0001_catalog.sql`: schema starter, chưa có dữ liệu thật.
- `wrangler.example.json`: phải tạo config thật với ID D1 dev, áp dụng local migration, kiểm thử trước remote. Không tự deploy.
- Tham khảo Cloudflare React/Hono template; giữ Vite build hiện tại nếu phù hợp, không ghi đè UI. Thay demo bằng live UI sau khi auth và upload POC đạt. Giữ mọi biến bí mật ở server, không VITE_* secret.
