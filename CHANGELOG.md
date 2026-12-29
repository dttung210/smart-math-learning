# Nhật ký thay đổi — CHANGELOG

## v140.0 — Phòng Luyện Thi Tổng Hợp 2 Chế Độ (Tự Luyện Xem Đáp Án vs Azota Thầy Chấm) & Dọn Tab Lý Thuyết — 2026-12-29
- **Backend & D1 Seed (`web/migrations/0060_seed_self_practice_exam.sql`, `web/worker/index.mjs`)**:
  - Áp dụng D1 Migration `0060_seed_self_practice_exam.sql` (seed Đề Tự Luyện Mẫu Toán 9 `id=2`, `exam_mode='self_practice'` bên cạnh Đề Thi Azota Mẫu `id=1`, `exam_mode='teacher_graded'`).
  - `POST /api/exams/:id/submit`: Khi `exam_mode === 'self_practice'`, trả thêm `examMode: 'self_practice'`, `reviewQuestions` (đầy đủ `id, type, points, prompt, options, correctIndex, explanation, rubric`), `answerKeyText`, `hasAnswerFile`, `answerFileName`, `answerFileMime`.
  - `GET /api/exams` & `GET /api/admin/exams`: trả đồng thời camelCase (`durationMinutes`, `mcqCount`, `essayCount`, `totalMcqPoints`, `totalEssayPoints`, `examMode`) và snake_case (`duration_minutes`, `mcq_count`, `essay_count`, `mcq_max_score`, `essay_max_score`, `exam_mode`).
- **Giao Diện Phòng Luyện Thi, Admin & Tab Lý Thuyết (`ExamRoomView.tsx`, `AdminGeminiAndExamPanel.tsx`, `TheoryLabView.tsx`)**:
  - `ExamRoomView.tsx`: bổ sung 2 Thẻ Chọn Chế Độ lớn (`📖 Chế Độ Tự Luyện` vs `🧑‍🏫 Phòng Thi Kiểu Azota`), sửa triệt để lỗi lặp `Toán Toán 9` và hiển thị `durationMinutes • mcqCount TN • essayCount TL`, phân biệt luồng `self_practice` (tự do thời gian, nút `✅ Hoàn thành & Xem Đáp Án`, mở khóa ngay Đề bài + Đáp án + Lời giải KaTeX + File Đáp án) với `teacher_graded` (đồng hồ đếm ngược Azota, phiếu trả lời, upload tối đa 4 ảnh Tự luận).
  - `AdminGeminiAndExamPanel.tsx`: sửa danh sách đề đọc chuẩn `durationMinutes`, `totalMcqPoints`, `totalEssayPoints` và tránh lặp `Toán Toán`.
  - `TheoryLabView.tsx`: gỡ bỏ hoàn toàn 3 nút thừa (`🃏 Thẻ Lật 3D`, `🗺️ Sơ Đồ Tư Duy`, `🩺 Chẩn Đoán 3 Màu`) và state `studyMode`.
- **Kiểm chứng, 3 Ảnh QA Production & Deploy**:
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `6.07s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`c56cf72e-57c0-4e8d-9ae9-bb8d807e8260`, `/api/health` HTTP 200 & `/api/exams` HTTP 200 trả cả `id=2` và `id=1`) và kiểm tra 3 ảnh QA `1366×768` (`qa_v140_exam_room_2modes.png`, `qa_v140_self_practice_answers.png`, `qa_v140_theory_cleaned.png`) PASS.

## v139.0 — Thiết Kế Toàn Bộ Website Theo Chủ Đề Genshin Impact (Teyvat & Celestia) — 2026-12-29
- **Gói Màu Mặc Định `genshin-teyvat` (`web/src/index.css`)**:
  - Bổ sung gói màu `[data-palette='genshin-teyvat']` (`✦ Teyvat Hoàng Kim — Genshin Impact`) và đặt làm mặc định `:root` (giữ nguyên toàn bộ 8 gói màu cũ `crimson-gold`..`sakura-indigo`): Sidebar Celestia `#131A2E -> #1B2642` viền vàng đồng `#D3BC8E`, nền giấy da cổ `#F4EFE2`/`#E8DEC6`, `.toon-quest-hero` Celestia đêm sao, `.teal-glass-card` `#FFFDF7` viền `#D3BC8E`, Dark Mode `#0B1020`, và giữ `h1` contrast chuẩn E2E (`#1E2538` Light / `#F8FAFC` Dark).
- **Shell, Bảng Hồ Sơ & Trang Chủ Teyvat (`web/src/App.tsx`, `web/src/components/avatar/HeroIdentityHeaderCard.tsx`, `web/src/components/HomeLanding.tsx`)**:
  - `App.tsx`: đặt `'genshin-teyvat'` (`✦ Teyvat (Genshin)`) làm mặc định (không ghi `localStorage` khi mount), Sidebar viền `#D3BC8E/35`, tab đang chọn `#ECE5D8`, Footer viền `#D3BC8E`.
  - `HeroIdentityHeaderCard.tsx`: nâng cấp thành **Bảng Hồ Sơ Lữ Khách Teyvat** nền Celestia đêm sao viền `#D3BC8E/65`, vòng tinh đồ nhỏ sau nhân vật, 3 nút `✦ Vẫy tay`, `✦ Tung chiêu`, `✦ Kho Trang Bị Teyvat`.
  - `HomeLanding.tsx`: huy hiệu `✦ Học Viện Toán Teyvat • Toán THCS 6–9 & Ôn thi vào 10 (KNTT)`, đường phân cách kim cương vàng `✦ ━━━ ✦`, nút CTA Teyvat giữ nguyên `<h1>` tương phản & `hero-primary-cta` trong `720px`.
- **Kiểm chứng, 4 Ảnh QA Production & Deploy**:
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `6.11s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`a8d29418-f36d-43fb-9b02-d7e676e5a520`, `/api/health` HTTP 200) và kiểm tra 4 ảnh QA `1366×768` (`qa_v139_genshin_home.png`, `qa_v139_genshin_student_portal.png`, `qa_v139_genshin_theory_lab.png`, `qa_v139_genshin_exam_room.png`) PASS.

## v138.0 — 4 Màn Chơi Theo 4 Vùng Đất Genshin Impact (Mondstadt • Inazuma • Liyue • Natlan) + 4 Boss Teyvat & Phản Ứng Nguyên Tố — 2026-12-29
- **4 Boss Teyvat 2D Cel-Shading (`web/src/components/game2d/AnimeMonster2DRig.tsx`)**:
  - Ải 1: **Thủ Vệ Di Tích (Ruin Guard 2D)** — giáp đồng cổ đại + lõi mắt cam phát sáng.
  - Ải 2: **Lãng Khách Lôi Kiếm (Kairagi Samurai 2D)** — giáp samurai tím-vàng + thanh Lôi Kiếm.
  - Ải 3: **Pháp Sư Vực Sâu (Abyss Mage 2D)** — áo choàng lông trắng-tím lơ lửng + khiên cầu nguyên tố.
  - Ải 4: **Hỏa Long Chúa Tể (Fire Dragon 2D)** — vỗ cánh 60fps + khè Luồng Lửa Rồng 3 lớp trực diện.
- **4 Vùng Đất Teyvat Parallax 60fps & Phản Ứng Nguyên Tố (`web/src/components/game2d/AnimeBattleArena2D.tsx`)**:
  - 4 vùng đất tách biệt: **Mondstadt** (trời xanh, cối xay gió quay 60fps, tường thành đá trắng mái đỏ, hạt Phong), **Inazuma** (hoàng hôn tím, Cổng Torii đỏ, hoa Anh Đào rơi), **Liyue** (núi đá vôi, đèn lồng đỏ bay lên, vòng tinh đồ Nham đồng vàng), **Natlan** (bầu trời nhật thực đỏ-vàng, pháo đài núi lửa, tàn lửa Hỏa).
  - Giữ biên đạo cận chiến 3 pha `dash -> strike -> retreat`, bật chữ **Phản Ứng Nguyên Tố** (`🌪️ KHUẾCH TÁN!`, `⚡ QUÁ TẢI!`, `💎 KẾT TINH!`, `🔥 BỐC HƠI!`) và **Cut-in `✦ NỘ NGUYÊN TỐ • COMBO xN!`** viền `#D3BC8E` khi `combo >= 3`.
- **Kiểm chứng, 4 Ảnh QA Production & Deploy**:
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `6.39s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`3ffc7b3d-2563-4b37-b3e8-f1a9edcf2f25`, `/api/health` HTTP 200) và kiểm tra 4 ảnh QA `1366×768` (`qa_v138_genshin_shop_novice.png`, `qa_v138_genshin_shop_5star.png`, `qa_v138_genshin_stage1_mondstadt.png`, `qa_v138_genshin_stage4_dragon_burst.png`) PASS.

## v137.0 — Nhân Vật Anime Chuẩn Genshin Impact & Cửa Hàng Celestia Độ Hiếm 3★ / 4★ / 5★ — 2026-12-29
- **Nhân Vật Anime Chuẩn Genshin Impact (`web/src/components/avatar/AnimeHero2DRig.tsx`, `web/src/components/avatar/AnimePet2DRig.tsx`)**:
  - `AnimeHero2DRig.tsx` (`viewBox="0 0 260 320"`): Tỉ lệ thanh thiếu niên Genshin thanh thoát (cằm V sắc nét, mắt dài ánh sao ✦ + 2 điểm sáng trắng + mi đậm, tóc nhiều lọn + hair halo, cổ thanh, chân dài + bốt chiến binh viền vàng), Thần Nhãn Nguyên Tố (Vision Emblem) đổi màu theo bộ đồ, trạng thái Tân binh Lữ Khách gọn gàng, áo choàng đuôi én / váy xếp tầng viền vàng `#D3BC8E` cho các bộ 4★/5★, giữ đủ 16 kiểu tóc/mắt, 12 Mũ, 6 Khiên tay trái, 14 Vũ khí và 6 Cánh Lượn.
  - `AnimePet2DRig.tsx`: Nâng cấp phong cách Tiên Linh Seelie / Paimon Genshin (vòng hào quang vàng đồng `#D3BC8E` trên đầu, đôi cánh tiên nhỏ, hạt bụi sao lơ lửng).
- **Sân Khấu & Cửa Hàng Celestia (`web/src/components/avatar/HeroAvatar3DWebGL.tsx`, `web/src/components/avatar/WardrobeShopModal.tsx`)**:
  - `HeroAvatar3DWebGL.tsx`: Nền bầu trời sao đêm Celestia (`#0E1528 -> #1B2746`), Vòng Tinh Đồ Astrolabe 2 lớp viền vàng đồng (`#D3BC8E`) xoay chậm phía sau nhân vật, hạt sao bay lên, bệ ánh sáng Nguyên Tố, hiển thị `<AnimeHero2DRig />` + `<AnimePet2DRig />`.
  - `WardrobeShopModal.tsx`: Khung modal nền tối Celestia viền vàng đồng `#D3BC8E`, tiêu đề `✦ Kho Trang Bị & Nhân Vật Teyvat`, 6 Tab (`✦ Nhân vật`, `✦ Mũ`, `✦ Khiên`, `✦ Vũ khí`, `✦ Linh vật`, `✦ Cánh Lượn`), thẻ vật phẩm phân bậc độ hiếm Genshin (`★★★` `#355C8C -> #4F86C6`, `★★★★` `#634294 -> #9A68D8`, `★★★★★` `#A66A1E -> #E8A838`), nút hành động kem ngà `#ECE5D8` bo tròn (`rounded-full`) với kim cương `◆`.
- **Kiểm chứng & Deploy**:
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `7.01s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`7341f606-e0a9-4967-b8d0-0cf290f51034`, `/api/health` HTTP 200).

## v136.0 — Phòng Thi Thử Upload 2 File Đề & Đáp Án (Tự Luyện Mở Đáp Án / Nộp Ảnh Thầy Chấm) & Trạm Quét Ảnh Chấm Bài Tự Luận AI Gemini — 2026-12-29
- **Backend Upload 2 File Đề/Đáp Án & Trạm Quét Ảnh AI (`web/migrations/0059_azota_exam_files_and_modes.sql`, `web/worker/index.mjs`, `web/tests/azota-gemini.test.mjs`)**:
  - Thêm `examMode` (`'self_practice' | 'teacher_graded'`), `examFileData`/`answerFileData` (base64 `<2.4MB` hoặc link `https://`) vào `POST /api/admin/exams` & `PATCH /api/admin/exams/:id`.
  - `GET /api/exams/:id/exam-file` (nhúng inline PDF/Ảnh hoặc redirect link) và `GET /api/exams/:id/answer-file` (chỉ mở khi Admin, hoặc HS đã nộp bài + chế độ `self_practice` hoặc bài đã `graded`, trả `403` nếu chưa đủ điều kiện).
  - `POST /api/admin/ai/grade-essay-scan` (`requireAdminSession`, trả `401` nếu chưa đăng nhập): nhận 1–4 ảnh bài làm + 0–2 ảnh đáp án mẫu, gọi `callGeminiWithRotation` chấm bài sư phạm Toán THCS chuẩn & đề xuất điểm.
- **Giao Diện Admin & Học Sinh (`AdminGeminiAndExamPanel.tsx`, `ExamRoomView.tsx`)**:
  - `AdminGeminiAndExamPanel.tsx`: chọn Chế độ Thi, 2 ô Upload trực tiếp File Đề Thi & File Đáp Án, và khối **`📸 Trạm Quét Ảnh Chấm Bài Tự Luận (Hỗ Trợ Giáo Viên)`** (chọn 1–4 ảnh, xoay 90°, phóng to lightbox, đáp án mẫu, thang điểm, nút `🤖 Quét Ảnh & Chấm Tự Luận AI Gemini` + `📋 Chép nhận xét`).
  - `ExamRoomView.tsx`: huy hiệu chế độ & file trên thẻ sảnh, nhúng xem trực tiếp File Đề khi làm bài & tự mở khóa File Đáp Án sau khi nộp bài.
- **Kiểm chứng, 3 Ảnh QA Production & Deploy**:
  - `npm run check` (`25/25` unit tests gồm test `401` cho `/api/admin/ai/grade-essay-scan`, `tsc --noEmit`, `vite build` `6.11s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`85bc4631-d0c8-4515-a83a-2c71e8002ceb`, `/api/health` HTTP 200).
  - Chụp & kiểm tra trực quan 3 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=136`: `qa_v136_admin_upload_2files.png`, `qa_v136_admin_essay_scanner.png`, `qa_v136_student_exam_room.png`.

## v135.0 — Nhân Vật Anime Tân Binh Kiếm Gỗ → Nâng Cấp Giáp Đẹp & Hoạt Cảnh Giao Chiến 3 Pha Cho Cả 4 Ải — 2026-12-29
- **Khuôn Mặt Anime Cằm V & Tân Binh Kiếm Gỗ (`web/src/components/avatar/AnimeHero2DRig.tsx`)**:
  - Nâng cấp khuôn mặt Anime cằm V mềm mại, mắt to 2 tầng tròng gradient + mi cong + 2 chấm sáng trắng + chớp mắt tự nhiên, mái tóc nhiều lọn highlight.
  - `outfit_boy_uniform` & `outfit_girl_uniform` tối giản mộc mạc chuẩn Tân binh Kiếm Gỗ (`Kiếm Gỗ Tập Sự`, chưa giáp/mũ/khiên/cánh) để làm nổi bật sự lột xác khi mua trang bị trong Shop.
- **Hoạt Cảnh Giao Chiến 3 Pha & Phản Đòn 4 Ải (`AnimeMonster2DRig.tsx`, `AnimeBattleArena2D.tsx`)**:
  - Trả lời ĐÚNG (`attack`/`ultimate`): 3 Pha Cận Chiến 860ms — `0–260ms` `dash` bứt tốc từ `14% -> 56%` kèm 2 dư ảnh + Linh vật bay theo -> `260–580ms` `strike` chém kiếm khí/chiêu theo vũ khí trực diện vào Boss (+ X-Slash khi `ultimate`) -> `580–860ms` `retreat` lùi về `14%`.
  - Trả lời SAI (`enemyState === 'attack'`): Ải 1 Sóng chấn động đá & 4 mảnh pha lê; Ải 2 Nhát chém chữ X song kiếm sét vàng; Ải 3 Chùm tia hắc ám tím-đen + 3 cầu phép; Ải 4 Boss Rồng Lửa há hàm khè Luồng Lửa Rồng 3 lớp (`Fire Breath Beam`) trực diện vào Nhân vật Anime (`hurt` `>_<`).
- **Kiểm chứng, 4 Ảnh QA Production & Deploy**:
  - `npm run check` (`24/24` unit tests, `tsc --noEmit`, `vite build` `7.69s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`60c8cddd-ba2b-40a6-ad2f-ed8b1cdc7735`, `/api/health` HTTP 200).
  - Chụp & kiểm tra trực quan 4 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=135`: `qa_v135_novice_wood_sword.png`, `qa_v135_upgraded_anime_hero.png`, `qa_v135_hero_dash_slash_boss.png`, `qa_v135_dragon_fire_breath_hero.png`.

## v133.0 — Ghi Nhớ Đăng Nhập Bảo Mật (HttpOnly Persistent Cookie) & Đại Tu Giao Diện Đăng Nhập 2 Cột Sang Trọng — 2026-12-29
- **Ghi Nhớ Đăng Nhập Bảo Mật Qua `HttpOnly` Persistent Cookie (`web/worker/index.mjs`, `web/tests/worker-auth.test.mjs`, `web/src/lib/api.ts`)**:
  - `buildCookie(name, value, maxAgeSec, reqUrl)`: đặt `HttpOnly; SameSite=Lax; Path=/` (+ `Secure` trên HTTPS); chỉ gắn `Max-Age` khi `rememberMe === true`.
  - `POST /api/student/login`: `rememberMe = true` (mặc định) -> phiên D1 `180 ngày` + cookie `Max-Age=15552000`; `false` -> phiên D1 `12 giờ` + session cookie.
  - `POST /api/admin/login`: `rememberMe = true` (mặc định) -> phiên D1 `90 ngày` + cookie `Max-Age=7776000`; `false` -> phiên D1 `12 giờ` + session cookie. Đăng xuất thu hồi phiên D1 & xóa cookie (`Max-Age=0`), 0 lưu token/mật khẩu vào Web Storage.
- **Giao Diện Đăng Nhập 2 Cột Sang Trọng (`StudentPortal.tsx`, `AdminDashboard.tsx`)**:
  - `StudentPortal.tsx`: bố cục 2 cột (Cột trái nền gradient Hoàng gia + `<AnimeHero2DRig action="greet" />` + `<AnimePet2DRig />` + 3 thẻ lợi ích; Cột phải `#stCode`, `#stSecret` có nút hiện/ẩn, nút bật/tắt `🔒 Tự lưu đăng nhập` & nút `🚀 Vào Lớp Học Ngay`).
  - `AdminDashboard.tsx`: bố cục 2 cột Executive (Cột trái 3 điểm quản trị; Cột phải nút bật/tắt `🔒 Lưu đăng nhập Gmail` nối vào `adminGoogleLogin` + nút Google Sign-In).
- **Kiểm chứng, 2 Ảnh QA Production & Deploy**:
  - `npm run check` (`24/24` unit tests gồm `worker-auth.test.mjs`, `tsc --noEmit`, `vite build` `7.70s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`b778fb72-1eba-4d28-bdbf-dc8253cdc221`, `/api/health` HTTP 200).
  - Chụp & kiểm tra trực quan 2 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=133`: `qa_v133_student_login.png`, `qa_v133_teacher_login.png`.

## v132.0 — Plan 02: Linh Vật Đứng Cạnh Hỗ Trợ Đánh Boss Trong 4 Ải & Khung Nhận Diện Avatar Nhân Vật Anime Cố Định Đầu Tab — 2026-12-29
- **Linh Vật Hỗ Trợ Đánh Boss 4 Ải (`web/src/components/game2d/AnimeBattleArena2D.tsx`)**:
  - Hiển thị `<AnimePet2DRig petId={wardrobe?.petId || 'pet_slime_math'} />` đứng/bay ngay bên cạnh Nhân vật Anime (tự chạy theo khi Auto-Run mở màn, ẩn khi `pet_none`).
  - Khi Nhân vật tung chiêu (`attack` / `ultimate`), Linh vật chuyển `action="attack"` và phóng thêm tia năng lượng hỗ trợ mini theo màu `petId` bay trúng Boss; khi chiến thắng (`victory`), Linh vật nhảy ăn mừng cùng Nhân vật.
- **Khung Nhận Diện Nhân Vật Anime Cố Định Đầu Tab (`web/src/components/avatar/HeroIdentityHeaderCard.tsx`, `web/src/App.tsx`)**:
  - Tạo `HeroIdentityHeaderCard.tsx` (`data-testid="hero-identity-header-card"`): khung 1 hàng ngang gọn đẹp hiển thị `<AnimeHero2DRig showPedestal />` + `<AnimePet2DRig />`, tên học sinh, huy hiệu `💎 Kim Cương`, 5 nhãn trang bị đang mang, gợi ý theo Tab, 2 nút biểu cảm (`👋 Vẫy tay`, `⚔️ Tung chiêu`) & nút `✨ Phòng Thay Đồ & Shop` (0 ghi `localStorage`/`sessionStorage` khi mount).
  - `App.tsx`: gỡ bỏ hoàn toàn `<CompanionAvatar3D />` nổi góc dưới-phải, đặt `<HeroIdentityHeaderCard />` ở đầu 5 Tab học sinh (`student`, `exam`, `theory`, `game`, `forum`), tự ẩn khi ở `home` & `isInBattle`.
- **Kiểm chứng, 4 Ảnh QA Production & Deploy**:
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.49s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`ab3babb4-2784-4e39-a118-5ff508c9cbf5`, `/api/health` HTTP 200).
  - Chụp & kiểm tra trực quan 4 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=132`: `qa_v132_wardrobe_6tabs_pet_shield.png`, `qa_v132_wardrobe_different_outfit_hero.png`, `qa_v132_tab_top_identity_frame.png`, `qa_v132_battle_with_pet_boss.png`.

## v131.0 — Plan 01: Thời Trang Anime Lắp Ghép (16 Thiết Kế Nhân Vật Riêng • 6 Khiên Tay Trái • 4 Kiếm Anime Mới • 7 Linh Vật Đồng Hành & Phòng Thay Đồ 6 Tab) — 2026-12-29
- **Mở Rộng Kho Thời Trang & D1 Migration 0058 (`0058_wardrobe_pet_and_shield.sql`, `wardrobeCatalog.mjs`, `worker/index.mjs`, `api.ts`)**:
  - Thêm cột `shield_id` (`shield_none`) & `pet_id` (`pet_slime_math`) vào `student_wardrobe`; mở rộng `WardrobeCategory` thêm `'shield'` & `'pet'`, cập nhật `GET /api/student/wardrobe` & `POST /api/student/wardrobe/equip`.
  - Bổ sung 4 Kiếm Anime mới (`weapon_sakura_katana`, `weapon_frost_blade`, `weapon_shadow_katana`, `weapon_phoenix_greatsword`), 6 Khiên tay trái (`shield_none`..`shield_dragon_ruby`), và 7 Linh vật đồng hành (`pet_none`, `pet_slime_math` miễn phí, `pet_fox_star`..`pet_phoenix_spirit`).
- **16 Thiết Kế Nhân Vật Riêng, Khiên Tay Trái, Linh Vật 2D & Phòng Thay Đồ 6 Tab (`AnimeHero2DRig.tsx`, `AnimePet2DRig.tsx`, `HeroAvatar3DWebGL.tsx`, `WardrobeShopModal.tsx`)**:
  - `AnimeHero2DRig.tsx`: mỗi trong 16 `outfitId` có kiểu tóc, màu tóc & màu mắt riêng biệt (`OUTFIT_CHARACTER_STYLES`), gắn 5 mẫu Khiên chi tiết lên tay trái (`renderShield`) & vẽ chi tiết 4 thanh Kiếm Anime mới trên tay phải.
  - `AnimePet2DRig.tsx` & `HeroAvatar3DWebGL.tsx`: tạo rig SVG Anime 2D 60fps cho 6 Linh vật đồng hành đứng/bay ngay bên cạnh nhân vật trên Sân khấu Anime 2D.
  - `WardrobeShopModal.tsx`: nâng cấp thành 6 Tab thời trang lắp ghép (`👗 Nhân vật & Đồ`, `👑 Mũ`, `🛡️ Khiên`, `⚔️ Kiếm & Vũ khí`, `🐾 Linh vật`, `✨ Hào quang`) + 6 huy hiệu trang bị dưới sân khấu.
- **Kiểm chứng & Deploy**:
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.35s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health` HTTP 200).

## v130.0 — Plan 02: Game 2D Anime Action RPG 4 Lớp Parallax, 4 Quái/Rồng 2D Ghép Khớp & Hoạt Ảnh Tung Chiêu Tương Tác — 2026-12-29
- **4 Quái / Trùm 2D Anime Ghép Khớp (`web/src/components/game2d/AnimeMonster2DRig.tsx`)**:
  - `viewBox="0 0 260 260"` SVG cel-shading + keyframe 60fps riêng cho 4 Ải: Ải 1 Vệ Binh Đá Cổ Ngữ (búa ngọc), Ải 2 Chiến Binh Sét Tốc Độ (song kiếm sét), Ải 3 Pháp Sư Tháp Hắc Ám (sách cổ + 3 cầu xoay), Ải 4 Hỏa Long Trùm Cuối (cánh đỏ-vàng vỗ 60fps, đuôi vẫy, khạc cầu lửa) với đủ trạng thái `idle`, `attack`, `hurt`, `defeated`.
- **Sân Khấu 2D Action RPG 4 Lớp Parallax (`web/src/components/game2d/AnimeBattleArena2D.tsx`, `KnightArenaStageWebGL.tsx`)**:
  - `AnimeBattleArena2D.tsx`: 4 màn chơi 2D Parallax 4 lớp chiều sâu riêng biệt, Auto-Run mở màn (1.1s), lao đòn kèm dư ảnh, chiêu thức 2D riêng theo loại vũ khí đang cầm (Kiếm khí, Mũi tên ánh sáng, Cầu phép, Lốc hoa anh đào, Tia sét, Thương lửa), Cut-in `⚡ TUYỆT KỸ ANIME COMBO xN!` khi `combo >= 3` / `ultimate`, phản đòn Quái/Rồng & ăn mừng chiến thắng.
  - `KnightArenaStageWebGL.tsx`: hủy bỏ hoàn toàn `ArenaBattle3DWebGL` (Three.js `.glb` 3D), render trực tiếp `<AnimeBattleArena2D />` toàn chiều ngang (chunk `29.98 kB`), giữ nguyên HUD đối kháng, số sát thương bay 60fps, `triggerConfettiCelebrate('victory')` & bố cục Không Cuộn `100vh`.
- **Kiểm chứng, 4 Ảnh QA Production & Deploy**:
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.08s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`cc3b0fa3-1b73-4eff-a4b8-967a92c04f97`, `/api/health` HTTP 200).
  - Chụp & kiểm tra trực quan 4 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=130`: `qa_v130_anime2d_wardrobe_base.png`, `qa_v130_anime2d_wardrobe_fullgear.png`, `qa_v130_anime2d_stage1_bridge.png`, `qa_v130_anime2d_stage4_dragon_boss.png`.

## v129.0 — Plan 01: Nhân Vật 2D Anime Ghép Khớp 60fps Chi Tiết Từng Món Đồ & Phòng Thay Đồ 2D Anime — 2026-12-29
- **Nhân Vật 2D Anime Cel-Shading 60fps (`web/src/components/avatar/AnimeHero2DRig.tsx`)**:
  - Xây dựng nhân vật 2D Anime Chibi/Action RPG (`viewBox="0 0 240 280"`) gồm các lớp khớp tách rời (`backAuraLayer`, `capeLayer`, `backHairLayer`, `legsGroup`, `torsoGroup`, `headGroup`, `weaponArmGroup`, `slashArc`) chạy keyframe 60fps (`idle`, `run`, `attack`, `ultimate`, `hurt`, `victory`, `greet`).
  - Vẽ chi tiết riêng biệt cho đủ **16 `outfitId`** (8 Nam + 8 Nữ), **12 Mũ** (`hat_none` lộ tóc đẹp), **10 Vũ Khí** (vung `-65° -> +85°` kèm vệt chém sáng `vfxColor`), **6 Hào Quang/Cánh** (vỗ/xoay 60fps), dùng `useId()` tránh trùng gradient ID.
- **Đại Tu Phòng Thay Đồ & Đồng Bộ Avatar Toàn Trang (`HeroAvatar3DWebGL.tsx`, `WardrobeShopModal.tsx`, `CartoonHeroAvatar.tsx`, `CompanionAvatar3D.tsx`)**:
  - `HeroAvatar3DWebGL.tsx`: hủy bỏ hoàn toàn `three` và `glbHeroEngine.ts` (chunk giảm từ `62.48 kB` xuống `3.35 kB`), thay bằng Sân Khấu Anime 2D (`data-testid="hero-anime-2d-stage"`) đặt `<AnimeHero2DRig showPedestal />` kèm vòng hào quang 2D xoay & hạt lấp lánh `vfxColor`.
  - `WardrobeShopModal.tsx`, `CartoonHeroAvatar.tsx`, `CompanionAvatar3D.tsx`: đồng bộ `<AnimeHero2DRig />` cho mọi kích thước avatar (Topbar, Sảnh, Phòng Thay Đồ, Trợ Lý Anime nổi góc dưới-phải).
- **Kiểm chứng & Deploy**:
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.88s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health` HTTP 200).

## v128.0 (v127.0 + QA Production) — Hệ Thống Xoay Vòng Key Gemini + Cập Nhật Mô Hình Mới Nhất + Phòng Luyện Thi Kiểu Azota Toàn Diện — 2026-12-28
- **Backend Xoay Vòng Key Gemini & Phòng Thi Azota (`web/worker/geminiRotator.mjs`, `web/worker/index.mjs`, `web/migrations/0057_azota_exam_and_gemini_ai.sql`, `web/tests/azota-gemini.test.mjs`)**:
  - `geminiRotator.mjs`: `maskApiKey` (`AIza...xxxx`, tuyệt đối không lộ key thô), `getActiveGeminiModel`, `refreshGeminiModels`, `callGeminiWithRotation` (Round-Robin tối đa 8 key `enabled = 1`, tự bỏ qua 429/400/401/403, hỗ trợ ảnh base64 `inlineData`, cập nhật `usage_count`/`error_count`/`last_status`/`last_used_at` vào D1) & `gradeMcqAnswers`.
  - `worker/index.mjs`: Admin AI (`/api/admin/ai/config`, `/keys`, `/keys/:id`, `/models/refresh`, `/models/select`), Admin Azota Exam (`/api/admin/exams`, `/parse-ai`, `/submissions`, `/ai-grade`, `/grade`), Student/Public Exam (`/api/exams`, `/api/exams/:id` gỡ đáp án mẫu, `/submit` chấm TN trên server + tối đa 4 ảnh TL `<650KB/ảnh`, `/my-submission`).
- **Frontend Phòng Luyện Thi Azota & Quản Trị AI/Đề Thi (`ExamRoomView.tsx`, `AdminGeminiAndExamPanel.tsx`, `App.tsx`, `AdminDashboard.tsx`)**:
  - `ExamRoomView.tsx` & `App.tsx`: Tab `📝 Luyện thi` (`/exam`), làm bài 2 cột kiểu Azota với đồng hồ đếm ngược, phiếu trả lời nhanh, nén ảnh bài làm tự luận `<350KB` & màn hình kết quả.
  - `AdminGeminiAndExamPanel.tsx` & `AdminDashboard.tsx`: Tab `🤖 AI Gemini` (danh sách key che mặt nạ, dán nhiều key, nút `🔄 Cập nhật mô hình mới nhất`, chọn model) & Tab `📝 Phòng thi Azota` (AI tách đề/đáp án, cài giờ mở/đóng, AI Gemini chấm ảnh tự luận + chốt điểm tay).
- **Kiểm chứng, 4 Ảnh QA Production & Deploy**:
  - Security scan: 0 raw `AIza` keys trong code/git/API response.
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.42s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`2f089b4d-eac2-464d-b158-5288b9326996`, `/api/health` HTTP 200 & `GET /api/exams` HTTP 200).
  - Chụp & kiểm tra trực quan 4 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=128`: `qa_v128_multicolor_theory.png`, `qa_v128_azota_exam_room.png`, `qa_v128_admin_gemini_keys.png`, `qa_v128_admin_exam_grading.png`.

## v126.0 — Plan 01: Thêm 4 Gói Màu Đa Sắc & Đại Tu Phòng Chẩn Đoán Lý Thuyết Hoạt Hình Trực Quan — 2026-12-28
- **Hệ Thống 8 Gói Màu Tương Phản Đậm (`web/src/index.css`, `web/src/App.tsx`)**:
  - Bổ sung 4 gói màu mới bên cạnh 4 gói cũ: `multicolor-vivid` (`🌈 Đa Sắc Học Đường`), `sunset-amber` (`☀️ Hoàng Hôn Năng Động`), `ocean-mint` (`🌊 Đại Dương Neon`), `sakura-indigo` (`🌸 Anh Đào Học Viện`), đầy đủ token Light & Dark Mode tương phản cao, 0 ghi `localStorage` khi mount.
- **Phòng Chẩn Đoán Lý Thuyết Hoạt Hình Trực Quan (`web/src/components/TheoryLabView.tsx`)**:
  - Nâng cấp Banner đầu trang với `<CartoonIcon name="brain" />`, ảnh minh họa 3D `loading="eager"` & thống kê 3 màu Đèn Giao Thông (`🟢 Vững` • `🟡 Cần ôn` • `🔴 Hổng`).
  - Phân màu riêng từng Khối Lớp (Toán 6 Xanh Lam, Toán 7 Xanh Ngọc, Toán 8 Tím, Toán 9 Đỏ Ruby), 3 Tab chế độ nổi khối 3D (`🃏 Thẻ Lật 3D`, `🗺️ Sơ Đồ Tư Duy`, `🩺 Chẩn Đoán 3 Màu`), và viền trái dày `border-l-[6px]` theo trạng thái trên thẻ chương.
- **Kiểm chứng & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `7.09s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health` HTTP 200).

## v125.0 — Plan 02: 4 Công Trình Kiến Trúc 3D Thật Sự `IdleRpgArchitecture3D.ts` & Game Idle RPG Tự Chạy Liền Mạch — 2026-12-28
- **4 Công Trình Kiến Trúc 3D PBR (`web/src/components/game3d/IdleRpgArchitecture3D.ts`)**:
  - `buildZoneArchitecture3D(stageNum)`: Khu Vực 1 Cầu Đá Pha Lê 10 phiến + lan can đá + 6 trụ đèn lồng + Cổng Thành 2 tháp canh; Khu Vực 2 Đại Lộ Đền Thờ 6 cột đá cẩm thạch + vòm hành lang + chậu đuốc + 3 cổng sấm sét; Khu Vực 3 Tháp Cổ Xoắn Ốc 10 Tầng + Vòng Thiên Văn đồng vàng; Khu Vực 4 Pháo Đài Ngai Vàng Hắc Long sừng đá + khe dung nham + 4 tháp chậu nham thạch phun 36 tàn lửa.
- **Game Idle RPG Auto-Run Liền Mạch (`web/src/components/game3d/ArenaBattle3DWebGL.tsx`)**:
  - Nhân vật Anime 3D xuất phát từ `x = -4.0` tự động chạy (`'jog'`) dọc công trình kiến trúc 3D tới vị trí chiến đấu `x = -2.15` đối mặt Quái/Boss 3D `.glb` (`x = +2.15`), camera góc nhìn thứ 3 lướt mượt từ `(-1.35, 2.35, 7.1)` vào `(0, 2.05, 6.2)` `lookAt(0, 0.95, 0)`, dọn sạch RAM (`arch.dispose()`, `hero.dispose()`, `enemy.dispose()`, `renderer.dispose()`).
- **Kiểm chứng, 4 Ảnh QA Production & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `8.07s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`207542a7-5ac8-429c-b115-6d520d526595`, `/api/health` HTTP 200).
  - Chụp & kiểm tra trực quan 4 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=125`: `qa_v125_anime_wardrobe_base.png`, `qa_v125_anime_wardrobe_fullgear.png`, `qa_v125_idle_bridge_arch_3d.png`, `qa_v125_idle_boss_fortress_3d.png`.

## v124.0 — Plan 01: Nhân Vật Anime 3D 19k Tam Giác Chuẩn Genshin & Hệ Thống Thay Đổi Ngoại Hình 3D Thật Chất Trên Khớp Xương — 2026-12-28
- **Bộ 2 Mô Hình Anime 3D CC0 19k Tam Giác (`web/public/models/anime/`, `SOURCES.md`)**:
  - Bổ sung `anime-girl.glb` (1.62m — học sinh Nữ) & `anime-boy-samurai.glb` (1.78m — học sinh Nam) với xương Humanoid (`Hips`, `Spine`, `Chest`, `Neck`, `Head`, `LeftUpperArm`, `RightUpperArm`, `RightHand`) và 20 clip hoạt ảnh xương thật (`idle-a`, `jog`, `punch-cross`, `kick-roundhouse`, `greeting`, `jump-2`, `cheer-two-arms`, `backflip`).
- **Gắn Ngoại Hình 3D Thật Chất Trên Khớp Xương (`glbHeroEngine.ts`, `HeroAvatar3DWebGL.tsx`, `WardrobeShopModal.tsx`)**:
  - `glbHeroEngine.ts`: `resolveHeroGlbUrl(wardrobe)` ánh xạ sang `anime-girl.glb` / `anime-boy-samurai.glb`, nhuộm ánh sắc PBR tinh tế (`lerp 0.35`), gắn giáp ngực/cầu vai/áo choàng/váy xếp tầng/vòng hào quang chân theo cấp Starter/Pro/Legend, 12 mũ 3D lên `Head`, 10 vũ khí PBR phát sáng lên `RightHand`, 6 hào quang/đôi cánh lên `Chest`, và `playClip(kind)` hỗ trợ cả 20-clip Anime lẫn KayKit Enemy.
  - `HeroAvatar3DWebGL.tsx` & `WardrobeShopModal.tsx`: camera toàn thân Anime (`position(0, 1.15, 3.35)`, `lookAt(0, 0.92, 0)`, `fov = 38`), ánh sáng 3 điểm tươi sáng, tự phát `'greet'` (mũ), `'attack'` (vũ khí), `'victory'` (trang phục/hào quang) khi thử đồ.
- **Kiểm chứng & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `8.40s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`/api/health` HTTP 200, `/models/anime/anime-girl.glb` & `/models/anime/anime-boy-samurai.glb` HTTP 200).

## v123.0 — Hoàn Thiện Góc Camera Toàn Thân, Hướng Vũ Khí Cầm Tay & Vũ Khí Trùm Cuối 3D — 2026-12-28
- **Góc Camera Toàn Thân & Tiếp Đất `Box3` (`HeroAvatar3DWebGL.tsx`, `glbHeroEngine.ts`, `ArenaBattle3DWebGL.tsx`)**:
  - `HeroAvatar3DWebGL.tsx`: lùi camera sang `camera.position.set(0, 1.55, 4.45)`, `camera.lookAt(0, 1.05, 0)`, `fov = 38` hiển thị trọn vẹn toàn thân 3D từ đỉnh Mũ đến đôi giày, vũ khí & đôi cánh trên bệ ma pháp.
  - `glbHeroEngine.ts`: chỉnh góc cầm vũ khí `handslot.r` (`rotation.set(Math.PI / 2, 0, 0)`, scale `1.3x`, tăng `emissiveIntensity`), gắn Vũ khí Trùm 3D phát sáng vào `handslot.r` của `loadEnemyGlb3D` (Búa Đá Ngọc Ải 1, Kiếm Sét Ải 2, Trượng Hắc Ám Ải 3, Thương Lửa Khổng Lồ 1.45x Ải 4), và tính `Box3` đặt `root.position.y = -box.min.y` để chân Hero & Enemy chạm chuẩn mặt sàn `y = 0`.
  - `ArenaBattle3DWebGL.tsx`: đặt `camera.position.set(0, 2.25, 6.9)` nhìn về `(0, 1.05, 0)` + `Box3` đặt chuẩn chân Hero (`x = -2.35`) và Enemy (`x = +2.35`) tại `y = 0`.
- **Kiểm chứng, 3 Ảnh QA Production & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `7.02s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`e71d3dfe-d701-4a01-a5c4-fc28e5be412a`, `/api/health` HTTP 200).
  - Chụp & kiểm tra trực quan 3 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=123`: `qa_v123_wardrobe_glb_starter.png`, `qa_v123_wardrobe_glb_equipped.png`, `qa_v123_battle_glb_3d_real.png`.

## v122.0 — Plan 02 & Plan 03: Đưa Mô Hình 3D `.glb` Thật & Hoạt Ảnh Xương `AnimationMixer` Vào Đấu Trường 4 Ải Không Cuộn — 2026-12-28
- **Đấu Trường 4 Ải Dùng Mô Hình 3D `.glb` Thật (`web/src/components/game3d/ArenaBattle3DWebGL.tsx`, `KnightArenaStageWebGL.tsx`)**:
  - `ArenaBattle3DWebGL.tsx`: tích hợp `loadEquippedHero3D(wardrobe)` (bên Trái `x = -2.35`) ↔ `loadEnemyGlb3D(stageNum, gradeNum)` (bên Phải `x = +2.35`, `1.05x` Ải 1–3 & `1.32x` Trùm Cuối Ải 4) với `HemisphereLight` + `DirectionalLight` + Rim Light trên cả 4 bối cảnh 3D WebGL khác biệt.
  - Biên đạo hoạt ảnh xương thật qua `THREE.AnimationMixer`: `Idle`, `Running_A` lao tới -> tung đòn đúng vũ khí / `2H_Melee_Attack_Spin` (Combo x3 + camera zoom + sóng xung kích + 48 hạt) -> `Hit_A` -> lùi về; `Death_A` / `Cheer` khi thắng/thua; dọn sạch RAM (`cancelAnimationFrame`, `ResizeObserver.disconnect()`, `hero.dispose()`, `enemy.dispose()`, `renderer.dispose()`).
  - `KnightArenaStageWebGL.tsx`: gỡ bỏ hoàn toàn 2 thẻ ảnh `<img>` 2D đè trên sân khấu để 2 mô hình 3D `.glb` thật chiến đấu trực diện làm nhân vật chính duy nhất; giữ nền HD `opacity-45`, HUD gọn, số sát thương bay & `triggerConfettiCelebrate('victory')`.
- **Kiểm chứng, 3 Ảnh QA Production & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `7.16s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`f54759dd-f903-486a-ac07-76ed44533d2a`, `/api/health` HTTP 200 & `/models/kaykit/Skeleton_Warrior.glb` HTTP 200).
  - Chụp & kiểm tra trực quan 3 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=122`: `qa_v122_wardrobe_glb_starter.png`, `qa_v122_wardrobe_glb_equipped.png`, `qa_v122_battle_glb_3d_real.png`.

## v121.0 — Plan 01: Mô Hình 3D `.glb` Thật Có Khung Xương & Động Cơ Gắn Đồ Thật Vào Xương Trong Phòng Thay Đồ 3D Xoay 360° — 2026-12-28
- **Bộ 8 Mô Hình 3D `.glb` CC0 KayKit (`web/public/models/kaykit/`, `SOURCES.md`)**:
  - Bổ sung 4 Hero (`Knight.glb`, `Mage.glb`, `Rogue.glb`, `Barbarian.glb`) & 4 Enemy/Boss (`Skeleton_Minion.glb`, `Skeleton_Rogue.glb`, `Skeleton_Mage.glb`, `Skeleton_Warrior.glb`) kèm `LICENSE.txt` CC0.
- **Động Cơ Khung Xương & Gắn Đồ 3D (`web/src/components/avatar/glbHeroEngine.ts`)**:
  - `GLTFLoader` + `SkeletonUtils.clone` với cache `Promise<GLTF>` theo URL.
  - `resolveHeroGlbUrl(wardrobe)`, `loadEquippedHero3D(wardrobe)`: ẩn vũ khí/khiên/mũ mặc định, bật `*_Cape` cho đồ Pro/Legend, clone & nhuộm PBR theo `outfit.color`, gắn váy xòe 3D vào `hips` (Nữ), cầu vai kim loại vào `upperarm.l/r`, 12 mũ 3D vào `head`, 10 vũ khí 3D vào `handslot.r`, 6 hào quang/đôi cánh 3D vào `chest`, và `playClip(kind)` qua `THREE.AnimationMixer` + `crossFadeTo` mượt.
  - Bổ sung `loadEnemyGlb3D(stageNum, gradeNum)` chuẩn bị sẵn cho Plan 02.
- **Phòng Thay Đồ 3D Xoay 360° (`HeroAvatar3DWebGL.tsx`, `WardrobeShopModal.tsx`)**:
  - Hiển thị mô hình `.glb` thật trên bệ ma pháp 3D, kéo chuột/chạm xoay 360°, tự chạy clip `Cheer`/`Attack` + sóng năng lượng 3D + 40 hạt nổ mỗi khi đổi món đồ hoặc bấm `⚔️ Thử tung chiêu 3D`, dọn sạch RAM (`cancelAnimationFrame`, `ResizeObserver.disconnect()`, `dispose()`).
- **Kiểm chứng & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `6.76s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health` HTTP 200 & `/models/kaykit/Knight.glb` HTTP 200).

## v120.0 — Plan 03: Trợ Lý Avatar 3D Tương Tác Hướng Dẫn Toàn Trang & Chụp 3 Ảnh QA Production — 2026-12-28
- **Trợ Lý Avatar 3D Tương Tác Toàn Trang (`web/src/components/avatar/CompanionAvatar3D.tsx`, `web/src/App.tsx`)**:
  - Tạo `CompanionAvatar3D.tsx`: hiển thị nổi góc dưới-phải (`fixed bottom-4 right-4 z-40`), tự ẩn hoàn toàn khi `hidden` (`isInBattle`) để không che đáp án, có nút thu gọn thành nút tròn nhỏ.
  - Dùng đúng chân dung Anime 3D Studio học sinh đang mặc (`resolveHeroStudioPortrait(wardrobe)`) + viền hào quang `resolveHeroAuraColor(wardrobe)`, lời thoại hướng dẫn theo từng Tab (`home`, `student`, `theory`, `game`, `forum`, `admin`), 3 nút biểu cảm có hoạt ảnh thật (`👋 Vẫy tay`, `🎉 Cổ vũ`, `⚔️ Tung chiêu`) và nút `✨ Mở Phòng Thay Đồ 3D` (`onOpenWardrobe`).
  - Chỉ dùng React `useState` (0 ghi `localStorage`/`sessionStorage` khi mount, bảo toàn `noTokenInWebStorage: true` & không che `[data-testid="hero-primary-cta"]`).
- **Kiểm chứng, 3 Ảnh QA Production & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `6.87s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`44b9ff42-0a36-4e0e-9260-a9e322f2a3f4`, `/api/health` HTTP 200).
  - Chụp & kiểm tra trực quan 3 ảnh `1366×768` trên `https://toan.thaytung.workers.dev/?v=120`: `qa_v120_wardrobe_anime3d.png`, `qa_v120_battle_zeroscroll_4color.png`, `qa_v120_companion_3d.png`.

## v119.0 — Plan 02: Màn Hình Chiến Đấu Không Cuộn `100vh` + 4 Ô Đáp Án Game 3D 4 Màu + 4 Ải 3D WebGL Khác Biệt Hoàn Toàn — 2026-12-28
- **4 Bối Cảnh & Cơ Chế 3D WebGL Khác Biệt (`web/src/components/game3d/ArenaBattle3DWebGL.tsx`)**:
  - Bỏ hoàn toàn `buildHeroRig3D` / `buildEnemyRig3D` hình trụ thô; dùng WebGL transparent canvas (`alpha: true`) phủ lên 4 nền Ải HD.
  - **4 Ải 3D riêng biệt**: Ải 1 Cầu Pha Lê (8 phiến đá pha lê phát sáng theo `progress` + 12 tinh thể nổi); Ải 2 Hành Lang Sét (10 cổng vòng điện lao về camera + 18 vệt sáng theo `combo`); Ải 3 Tháp Xoắn Ốc 10 Tầng (10 vòng cao độ xoay + 28 hạt sao); Ải 4 Đấu Trường Nham Thạch Trùm Cuối (vòng cổ ngữ ruby + 34 tàn lửa + rung camera & sóng xung kích khi `combo >= 3` / `ultimate`), kèm tia năng lượng 32 hạt 3D theo `vfxColor` & `dispose()` sạch RAM.
- **Chiến Binh/Trùm 3D Studio & Bố Cục Không Cuộn `100vh` (`KnightArenaStageWebGL.tsx`, `GameStage3DCanvas.tsx`, `GameCampaignPlayer.tsx`)**:
  - `KnightArenaStageWebGL.tsx`: Trái dùng `resolveHeroStudioPortrait(wardrobe)` vs Phải dùng bộ Trùm 3D Studio (`/images/game3d/boss-g{6..9}-*.jpg`) với hoạt cảnh 60fps & HUD gọn.
  - `GameStage3DCanvas.tsx` (`h-[235px] sm:h-[260px] lg:h-[275px] w-full`) & `GameCampaignPlayer.tsx`: gộp điều hướng + Kỹ năng (`Khiên`, `Đóng băng`, `x2`) + Vật phẩm vào 1 Command Bar gọn phía trên; hình SVG xếp ngang `max-h-[115px]`; 4 ô Trắc nghiệm `2×2` kiểu Game 3D nổi khối 4 màu tươi đậm (A Đỏ Ruby `#E11D48`, B Xanh Lam `#0284C7`, C Vàng Hổ Phách `#D97706`, D Tím Hoàng Gia `#7C3AED`, `[&_.katex]:text-white`) & Nối bảng thu gọn vừa trọn `1366×768` không cuộn chuột.
- **Kiểm chứng & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `6.59s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health` HTTP 200).

## v118.0 — Plan 01 (GĐ 1.2): Bộ 8 Nhân Vật Anime 3D Studio & Đại Tu Phòng Thay Đồ 3D WebGL — 2026-12-28
- **Bộ 8 Nhân Vật Anime 3D Studio (`web/public/images/wardrobe3d/`, `web/src/lib/wardrobeStudioAssets.ts`)**:
  - Bổ sung 8 chân dung Anime 3D Studio sắc nét (`540×720`, `44–80 KB/ảnh`) cho Nam (`boy-t1-uniform.jpg`..`boy-t4-dragon.jpg`) và Nữ (`girl-t1-uniform.jpg`..`girl-t4-phoenix.jpg`).
  - `wardrobeStudioAssets.ts`: `resolveHeroStudioPortrait(wardrobe)` ánh xạ chính xác `outfitId` + `gender` về 8 ảnh, `resolveHeroAuraColor(wardrobe)` lấy `vfxColor`, và `resolveEquippedGearBadges(wardrobe)` xuất 4 nhãn trang bị đang mặc (`Giáp/Váy`, `Mũ`, `Vũ khí`, `Hào quang`).
- **Đại Tu Phòng Thay Đồ 3D WebGL & Avatar Đồng Bộ (`HeroAvatar3DWebGL.tsx`, `WardrobeShopModal.tsx`, `CartoonHeroAvatar.tsx`)**:
  - `HeroAvatar3DWebGL.tsx`: xóa bỏ hoàn toàn `buildHeroRig3D` hình trụ thô; thay bằng sân khấu Anime 3D Studio (`object-contain`, mask vignette hòa nền `#090E1C`, nghiêng 3D `perspective(900px)` theo chuột + nhún thở 60fps) kết hợp canvas Three.js WebGL trong suốt (Vòng Ma Pháp 3D dưới chân + 36 hạt bay lên + Sóng Chém Năng Lượng 3D & 48 hạt nổ khi tung chiêu + `dispose()` sạch RAM).
  - `WardrobeShopModal.tsx`: thêm dải 4 huy hiệu trang bị đang mặc (`resolveEquippedGearBadges`), nhãn `✨ Di chuột nghiêng 3D • Đổi đồ xem hiệu ứng thật`, giữ nguyên `⚔️ Thử tung chiêu 3D` & khóa giới tính 1 lần.
  - `CartoonHeroAvatar.tsx`: ưu tiên chân dung tròn Anime 3D Studio (`object-cover object-top`) kèm viền sáng theo cấp đồ và giữ SVG 5 lớp làm `onError` fallback.
- **Kiểm chứng & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `6.67s`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health` HTTP 200).

## v117.0 — Plan 03: Sân Khấu Chiến Đấu 3D WebGL Three.js PBR 4 Ải Có Chiều Sâu — 2026-12-28
- **Kẻ Địch 3D PBR 4 Ải (`web/src/components/game3d/enemyRig3D.ts`)**:
  - `buildEnemyRig3D(THREE, stageNum, gradeNum)`: dựng 4 Kẻ Địch 3D PBR mượt bóng (Ải 1 Vệ Binh Đá Cổ Ngữ, Ải 2 Chiến Binh Sét Tốc Độ, Ải 3 Thủ Hộ Tháp Hắc Ám, Ải 4 Trùm Cuối theo `gradeNum` — nổi bật Rồng Lửa 3D vỗ cánh & vẫy đuôi thực sự).
- **Sân Khấu Đối Kháng 3D WebGL 60fps (`web/src/components/game3d/ArenaBattle3DWebGL.tsx`, `KnightArenaStageWebGL.tsx`)**:
  - Dựng không gian Three.js PBR với sàn đấu phản chiếu, cột kiến trúc 3D 4 Ải, ánh sáng 3 điểm + `FogExp2`.
  - Bên Trái dùng trực tiếp `buildHeroRig3D(THREE, wardrobe)` (mặc đúng Mũ/Giáp/Váy/Cánh/Vũ khí học sinh đã mua) ↔ Bên Phải dùng `buildEnemyRig3D(THREE, stageNum, gradeNum)`.
  - Hoạt cảnh 60fps: lao tới phóng năng lượng 3D + 24 hạt 3D particles theo màu `vfxColor` vũ khí, camera zoom điện ảnh + sóng xung kích 3D khi `combo >= 3` / `ultimate`, cầu lửa phản công khi `enemyState === 'attack'`, dọn sạch RAM (`cancelAnimationFrame`, `ResizeObserver.disconnect()`, `dispose()`).
  - Tích hợp lazy-load `<Suspense>` + `React.lazy(() => import('./ArenaBattle3DWebGL'))` trong `KnightArenaStageWebGL.tsx`, giữ nguyên HUD đối kháng, số sát thương bay lên & `triggerConfettiCelebrate('victory')`.
- **Kiểm chứng, Ảnh QA & Deploy**:
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `5.97s` tách chunk `ArenaBattle3DWebGL` `11.59 kB`), `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`f7cd010d-0a7f-4261-ac42-bafce74c51ca`, `/api/health` HTTP 200) & chụp 2 ảnh QA `1366×768` (`qa_v117_wardrobe_3d.png`, `qa_v117_battle_3d_wide.png`) PASS.

## v116.0 — Plan 02: Mở Rộng Toàn Màn Hình Khi Vào Trận, Sân Khấu Cao `300–350px` & Trắc Nghiệm `2×2` Cỡ Lớn — 2026-12-28
- **Tự Động Thu Gọn Sidebar Khi Vào Trận (`App.tsx`, `GameView.tsx`, `GameStage3DCanvas.tsx`)**:
  - Truyền `onBattleModeChange={setSidebarCollapsed}` từ `App.tsx` xuống `GameView.tsx` để tự động thu gọn Left Sidebar khi học sinh bước vào Ải chiến đấu và khôi phục khi thoát trận.
  - Mở rộng khung sân khấu `GameStage3DCanvas.tsx` lên `h-[300px] sm:h-[350px] w-full`, giữ nguyên `data-testid="game-stage-3d-canvas"` & nút Âm thanh SFX.
- **Bố Cục Điện Ảnh Toàn Chiều Ngang & Trắc Nghiệm `2×2` Cỡ Lớn (`web/src/components/GameCampaignPlayer.tsx`)**:
  - Bỏ bố cục 2 cột chật chội cũ, chuyển sang `w-full space-y-5`: Tầng 1 `<GameStage3DCanvas />` rộng 100% phía trên; Tầng 2 thanh Kỹ năng chiến thuật; Tầng 3 khung đề rộng thoáng (`p-6 sm:p-7`, chữ lớn `text-lg sm:text-xl font-bold`, hình SVG ngay dưới câu hỏi) + 4 nút Trắc nghiệm `2×2` (`grid-cols-1 sm:grid-cols-2 gap-4`, huy hiệu tròn 4 màu A Lam / B Ngọc / C Vàng Cam / D Tím Hồng) + Bảng Nối cặp Ải 1 rộng rãi.
  - Bảo toàn 100% 4 ải, 3 tim, 3 cấp độ, 3 kỹ năng, kho `4.134+` câu, `350+` SVG, xếp hạng D1 & E2E selectors.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi; `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`).

## v115.0 — Plan 01: Nhân Vật 3D Three.js PBR Xoay 360° Đổi Ngoại Trang & Giá Kim Cương Mới (`150–4.500 💎`) — 2026-12-28
- **Thang Giá Kim Cương & Hiệu Ứng 3D (`wardrobeCatalog.mjs`, `wardrobeCatalog.d.mts`, `wardrobeCatalog.ts`)**:
  - Nâng cấp thang giá Kim Cương danh giá: Tân Thủ `150–350 💎`, Cao Thủ `600–1.400 💎`, Huyền Thoại `2.000–4.500 💎` (giữ `0 💎` cho đồ mặc định); bổ sung `specialEffect` & `vfxColor` cho trang bị Cao Thủ & Huyền Thoại.
- **Nhân Vật 3D Three.js PBR (`heroRig3D.ts`, `HeroAvatar3DWebGL.tsx`)**:
  - `buildHeroRig3D(THREE, config)`: dựng Nhân vật 3D PBR mượt bóng (`SphereGeometry`, `CapsuleGeometry`, `ConeGeometry`, `TorusGeometry`, `OctahedronGeometry`, `MeshStandardMaterial`) phân biệt rõ Nam/Nữ (tóc 3D, mắt long lanh, váy xòe xếp tầng + nơ lưng cho Nữ vs cầu vai kim loại + giáp ngực + áo choàng bay cho Nam), 12+ mũ 3D, 10 vũ khí 3D, 6 hào quang/đôi cánh 3D và `animate(t, action)`.
  - `HeroAvatar3DWebGL.tsx` (lazy-loaded chunk `HeroAvatar3DWebGL` `557.50 kB`): sân khấu bệ đá phát sáng 3D ánh sáng 3 điểm, kéo chuột/chạm xoay 360°, tung chiêu live và `dispose()` đầy đủ.
- **Phòng Thay Đồ 3D 360° (`WardrobeShopModal.tsx`)**:
  - Tích hợp `<Suspense>` + `React.lazy(() => import('./HeroAvatar3DWebGL'))` (`h-[280px] sm:h-[320px]`), nhãn hướng dẫn `🔄 Kéo để xoay Nhân vật 3D 360°`, nút `⚔️ Thử tung chiêu 3D` và huy hiệu `item.specialEffect`; giữ nguyên chọn giới tính 1 lần, mua bằng Kim Cương & pháo giấy.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi; `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`).

## v114.0 — Đẩy Đậm Sâu Hơn Nữa Sắc Độ Phân Vùng Cho Cả 4 Gói Màu — 2026-12-28
- **Gói mặc định `👑 Đỏ Hoàng Gia – Vàng Kim` (`web/src/index.css`)**:
  - Đẩy đậm sâu sắc độ không pastel: `--pack-band-a: #E8C584` (Vàng Hoàng Kim Đậm Ấm), `--pack-band-b: #E598A4` (Đỏ Nhung Hồng Đậm), `--pack-band-accent: linear-gradient(135deg, #E28D9B 0%, #E6BD74 100%)`, `--pack-card-border: #A86E24` (viền `2px solid`), `.royal-zone-basic` (`#E6C07B`, `2px solid #B07628`), `.royal-zone-advanced` (`#E2929F`, `2px solid #991B1B`).
- **3 Gói Màu Còn Lại & Thẻ `#FFFFFF` Bật Nổi (`web/src/index.css`)**:
  - Đẩy đậm sâu cho `emerald-gold` (`#9CE0D0` / `#E5CA8A` / `#0F766E`), `sapphire-coral` (`#A7C7EE` / `#F2B990` / `#1D4ED8`), `royal-violet` (`#C3AEF5` / `#E8C882` / `#6D28D9`).
  - `.teal-band-glass` viền trên/dưới `3px solid var(--pack-card-border)`, `.teal-glass-card` & `.candy-comic-card` `#FFFFFF` viền `2px` + bóng đậm, `.ribbon-filter-pill` `#FFF8EB` chữ `#24070D`. Giữ nguyên `.video-focus-smooth` & Dark Mode.
- **Kiểm chứng, Ảnh Chụp Thực Tế & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi; `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).
  - Đã chụp `qa_v114_ultra_bold.png` (`1366×768` trên `https://toan.thaytung.workers.dev/?v=114`, ranh giới Band 2 ↔ Band 3).

## v113.0 — Đẩy Đậm Sắc Độ Phân Vùng Rõ Rệt Cho Cả 4 Gói Màu — 2026-12-28
- **Gói mặc định `👑 Đỏ Hoàng Gia – Vàng Kim` (`web/src/index.css`)**:
  - Đẩy đậm sắc độ phân vùng rõ rệt: `--pack-band-a: #F6E6C5` (Vàng Kem Đậm Ấm), `--pack-band-b: #F7D4D8` (Đỏ Hồng Đậm Rõ), `--pack-band-accent: linear-gradient(135deg, #F5CDD2 0%, #F6E3BC 100%)`, `--pack-card-border: #C89B54` (Vàng Đồng Đậm), `.royal-zone-basic` (`#F4E2BE`, viền `1.5px solid #D4A559`), `.royal-zone-advanced` (`#F5CDD2`, viền `1.5px solid rgba(185, 28, 28, 0.45)`).
- **3 Gói Màu Còn Lại & Ranh Giới Light Mode (`web/src/index.css`)**:
  - Đẩy đậm sắc độ phân vùng cho `emerald-gold` (`#D6F3EC` / `#F3E8C8` / `#4FA895`), `sapphire-coral` (`#DCE8F8` / `#FCE2CE` / `#6F9CD6`), `royal-violet` (`#E6DDFB` / `#F7E5BC` / `#9778DF`).
  - Làm sắc nét ranh giới Light Mode: `.teal-band-glass` (`border-top/bottom: 2px solid var(--pack-card-border)`), `.teal-glass-card` & `.candy-comic-card` (`#FFFFFF`, `border: 1.5px solid var(--pack-card-border)` + bóng ấm), `.ribbon-filter-pill` (`#FFF9EE`, `#24070D`). Giữ nguyên `.video-focus-smooth` & Dark Mode.
- **Kiểm chứng, Ảnh Chụp Thực Tế & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi; `e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).
  - Đã chụp 2 ảnh thực tế `1366×768`: `qa_v113_bands_bold.png` (giao giữa Band 2 Đỏ Hồng Đậm & Band 3 Vàng Kem Đậm) và `qa_v113_student_bold.png` (Tab Học Sinh 2 vùng Cơ Bản/Nâng Cao).

## v112.0 — Plan 03: 4 KPI Đa Sắc Hoàng Gia & Phân Vùng Đỏ–Vàng Trên Toàn Hệ Thống — 2026-12-28
- **Bảng Điều Khiển Giáo Viên (`web/src/components/AdminDashboard.tsx`)**:
  - Nâng cấp 4 thẻ KPI đầu trang thành 4 thẻ phân vùng 4 màu rực rỡ (`border-t-4`): *Khối lớp* (Đỏ Hoàng Gia `border-t-red-700`), *Video xuất bản* (Vàng Kim `border-t-amber-500`), *Học sinh* (Ngọc Bích `border-t-teal-600`), *Hỏi đáp chờ* (Tím Hoàng Tộc `border-t-violet-600`); đồng bộ 3 Cụm Công Cụ dùng `.royal-zone-basic`. Bảo toàn 100% `Mở khóa giới tính`, đổi ảnh bìa lớp, nhắn tin 2 chiều & lịch sử xem/đăng nhập.
- **Phân Vùng Màu Hoàng Gia (`TheoryLabView.tsx`, `GameView.tsx`, `ForumView.tsx`)**:
  - `TheoryLabView.tsx`: bọc danh sách chương trong `.royal-zone-basic rounded-3xl p-4 sm:p-5`, dùng `ArcanumQuestBar tone="amber"` Vàng Kim, giữ nguyên `"Xem ngay bài giảng này"` & `"Hướng dẫn học tập"`.
  - `GameView.tsx`: bọc Chiến dịch 4 Chặng trong `.royal-zone-advanced rounded-3xl p-4 sm:p-5`, dùng `ArcanumQuestBar tone="amber"`, giữ nguyên Avatar 5 lớp, Shop 46 món, Đối kháng 2 bên 60fps & xếp hạng D1.
  - `ForumView.tsx`: bọc danh sách bài viết trong `.royal-zone-basic rounded-3xl p-4 sm:p-5`, giữ nguyên Ghim bài, Hashtag, Upload đa tệp 10 ngày, Lightbox & `forumUpgradeTested`.
- **Kiểm chứng, Ảnh Chụp Thực Tế & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).
  - Đã chụp 4 ảnh thực tế `1366×768` Gói màu mặc định **👑 Đỏ Hoàng Gia – Vàng Kim**: `qa_v112_home_bento.png`, `qa_v112_student_royal.png`, `qa_v112_theory_royal.png`, `qa_v112_game_royal.png`.

## v111.0 — Plan 02: Bento 3 Khối Hoàng Gia Đỏ–Vàng & Bảng Nhiệm Vụ 2 Cột + Tách 2 Vùng Cơ Bản / Nâng Cao — 2026-12-28
- **Trang Chủ Bento 3 Khối Hoàng Gia Đỏ–Vàng (`web/src/components/HomeLanding.tsx`)**:
  - Thay Hero 2 cột cũ bằng kiến trúc **Bento 3 Khối Hoàng Gia** (`grid-cols-1 lg:grid-cols-12 gap-5`, `ctaBottom <= 720px` tại `1366×768`): Khối trái (`lg:col-span-7`) thẻ Ivory–Gold với `<h1>` sắc nét, CTA Vàng Kim (`data-testid="hero-primary-cta"`) & Đỏ Hoàng Gia, dải 4 con số Kem Vàng; Khối phải (`lg:col-span-5`) gồm khung Đỏ Hoàng Gia bọc ảnh `/images/home-hero-editorial.jpg` + 2 ô truy cập nhanh (`⚔️ Đấu trường Đối kháng 3D`, `🧠 Chẩn đoán Lý thuyết`).
  - Giữ nguyên Band 2 KaTeX (`"Giải nhanh KaTeX"`, `aria-label="Chạm để lật thử thẻ lý thuyết"`) và thêm **Horizontal Milestone Timeline** (`Lớp 6 → Lớp 7 → Lớp 8 → Lớp 9 → Ôn thi 10`) ở Band 4; toàn bộ `<img>` dùng `loading="eager"`, 0 `localStorage`/`sessionStorage`.
- **Cổng Học Sinh 2 Cột Nhiệm Vụ & Tách 2 Vùng Màu (`web/src/components/StudentPortal.tsx`)**:
  - **Tầng 1**: Bảng Nhiệm Vụ 2 cột (`lg:col-span-7` `.toon-quest-hero` với Avatar 5 lớp + `ArcanumQuestBar` Vàng Kim + nút `.btn-amber-contrast` + `Đăng xuất`; `lg:col-span-5` với 3 thẻ chuyển nhanh lớn: `✨ Phòng Thay Đồ & Shop Kim Cương`, `💌 Tin nhắn từ Thầy & Hỏi đáp`, `⚔️ Đấu trường 3D & Bảng Xếp Hạng`).
  - **Tầng 2**: Khi xem `"Tất cả lớp của em"`, tách rõ 2 vùng màu phân biệt: `.royal-zone-basic` (`📚 Chương Trình Cơ Bản`) & `.royal-zone-advanced` (`👑 Chương Trình Nâng Cao & Ôn Thi Vào 10`), mỗi vùng hiển thị lưới 3 cột ảnh bìa 16:9 tràn viền; bảo toàn 100% `ClassroomVideoStage` 60fps & mọi bộ lọc lớp E2E.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).

## v110.0 — Plan 01: Hệ 4 Gói Màu Sắc Toàn Diện (Mặc Định 👑 Đỏ Hoàng Gia – Vàng Kim) — 2026-12-28
- **Hệ 4 Gói Màu CSS Variables (`web/src/index.css`)**:
  - Định nghĩa đủ 4 gói màu (`crimson-gold` mặc định, `emerald-gold`, `sapphire-coral`, `royal-violet`) với hệ biến `--pack-*` nối trực tiếp vào `.app-sidebar-shell`, `.toon-quest-hero`, `.teal-band-mist`, `.teal-band-glass`, `.teal-band-deep`, `.teal-glass-header`, `.teal-glass-card`, `.studio-topbar`, `.btn-amber-contrast`, `.ribbon-filter-pill-active` và Dark Mode tương thích (`#16060A` cho `crimson-gold`, `#0B1120` cho các gói khác).
  - Bổ sung `.royal-zone-basic` & `.royal-zone-advanced`; giữ nguyên `.video-focus-smooth`.
- **Popover Chọn 4 Gói Màu Trên Topbar (`web/src/App.tsx`)**:
  - Cập nhật `PaletteId` với mặc định `'crimson-gold'` (`👑 Đỏ Hoàng Gia – Vàng Kim`) lưu qua khóa `sml_palette_v110` (0 ghi `localStorage` khi khởi tạo).
  - Nâng cấp nút Bảng màu thành Popover `Chọn Gói Màu Sắc` hiển thị 4 gói kèm 2 chấm màu xem trước & dấu tích đang chọn.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).

## v109.0 — Plan 02: Dọn Sạch Nhiễu Chuẩn Brilliant.org & Notion/Linear Trên Toàn Bộ 6 Tab — 2026-12-28
- **Trang Chủ, Đấu Trường & Diễn Đàn (`HomeLanding.tsx`, `GameView.tsx`, `ForumView.tsx`)**:
  - Gỡ bỏ `ZdogMathEmblem`, `RoughHighlight`, `TypedMascotLine`, `TiltCartoonCard`, `CartoonSpringList`, `KawaiiMascot` gây nhiễu; giữ nguyên bố cục Hero 2 cột sạch (`heroAboveTheFoldOk: true`), Avatar 5 lớp `<CartoonHeroAvatar />`, Shop 46 món, Bản đồ 4 Đảo Pháo Đài 3D, 4 Ải Đối kháng 2 bên 60fps, `ArcanumQuestBar`, Ghim bài, Hashtag, Upload đa tệp 10 ngày & Lightbox.
- **Lý Thuyết, MathVerse & Giáo Viên (`TheoryLabView.tsx`, `MathVerseView.tsx`, `AdminDashboard.tsx`)**:
  - Gỡ bỏ `RoughSketchBox`, `TypedMascotLine`, `KawaiiMascot`, `RoughHighlight` thừa; phẳng hóa **3 Cụm Nhóm Công Cụ** (`📚 GIẢNG DẠY`, `👩‍🎓 HỌC SINH & TƯƠNG TÁC`, `⚙️ HỆ THỐNG`) trong `AdminDashboard.tsx` theo phong cách **Notion/Linear** (`bg-white border border-slate-200`), giữ nguyên 100% số đếm, `Mở khóa giới tính`, đổi ảnh bìa lớp, nhắn tin 2 chiều & lịch sử xem/đăng nhập.
- **Kiểm chứng, Ảnh Chụp Thực Tế & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).
  - Đã chụp 4 ảnh kiểm chứng thực tế trên `https://toan.thaytung.workers.dev/` (`1366×768`, Light Mode mặc định): `qa_v109_home.png`, `qa_v109_student_3col.png`, `qa_v109_theory.png`, `qa_v109_game.png`.

## v108.0 — Plan 01: Hệ Thiết Kế Brilliant.org / Coursera `1px` Siêu Sạch & Lưới 3 Cột Ảnh Bìa 16:9 Tràn Viền — 2026-12-28
- **Hệ Thiết Kế Brilliant.org / Coursera `1px` (`web/src/index.css`)**:
  - Light Mode mặc định mới: nền trang `#F1F5F9`, thẻ `#FFFFFF` viền mảnh `1px solid #E2E8F0` + đổ bóng siêu êm (`border-radius: 16px`, bỏ hoàn toàn viền dày/bóng cứng), `.ribbon-filter-pill` `#F8FAFC` viền `1px solid #CBD5E1` & `.ribbon-filter-pill-active` `#0D9488`, `.toon-quest-hero` Xanh Đêm `#0F172A → #1E293B`; Dark Mode `#0B1120` thẻ `#131C31`. Giữ nguyên `.video-focus-smooth`.
- **Khóa Theme Mặc Định Light & Topbar Sạch (`web/src/App.tsx`)**:
  - Đổi khóa `localStorage` sang `sml_theme_v108` mặc định `darkMode = false` (Light Mode `#F1F5F9` + Left Sidebar `#0F172A`), không ghi `localStorage` khi khởi tạo; Studio Topbar `#FFFFFF` viền `1px` và bỏ viền đáy dày trên nút taskbar.
- **Lưới 3 Cột Ảnh Bìa 16:9 Tràn Viền (`web/src/components/StudentPortal.tsx`)**:
  - Xóa hẳn cột phải thừa (`Bảng Điều Khiển Học Tập` + `Tiện ích nhanh cho em`) để mở rộng danh sách Khóa Học 100% chiều ngang thành lưới 3 cột (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6`) với ảnh bìa 16:9 tràn viền (`aspect-[16/9]`), badge gọn, thanh tiến độ 1 dòng và nút `Vào học ngay →` (`bg-teal-600`).
  - Bỏ sạch `TypedMascotLine`, `RoughHighlight`, `KawaiiMascot`, `TiltCartoonCard` khỏi `StudentPortal.tsx`, giữ 1 Banner `.toon-quest-hero` siêu gọn + `ClassroomVideoStage` 60fps & mọi bộ lọc lớp E2E.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).

## v107.0 — URGENT FIX: Khắc Phục Triệt Để Tương Phản Light Mode (`.toon-quest-hero` & Viền Mềm Sang Trọng) — 2026-12-28
- **Sửa bug chữ trắng trên nền trắng trong `.toon-quest-hero` (`web/src/index.css`)**:
  - Ép `.toon-quest-hero` luôn dùng nền gradient Xanh Đêm Sâu (`linear-gradient(135deg, #091B30 0%, #0E314D 55%, #0A2239 100%) !important`), chữ `#F8FAFC !important`, viền `1.5px solid rgba(56, 189, 248, 0.35) !important` và `.arcanum-progress-track` tối ở cả Light Mode lẫn Dark Mode.
- **Bỏ sạch viền đen dày & bóng đen thô (`web/src/index.css`)**:
  - Gỡ bỏ hoàn toàn `2.5px solid #1E293B` và bóng `4px 4px 0` / `5px 5px 0`; Light Mode dùng nền `#EBF2F8`, `.teal-glass-card` & `.candy-comic-card` viền `1.5px solid #C5D7E8` + đổ bóng mềm; `.unified-action-ribbon` & `.toon-tool-group` viền `1.5px solid #CBDCEB`; `.ribbon-filter-pill` `#F4F8FC` chữ `#0F172A`. Giữ nguyên `.video-focus-smooth`.
- **Tăng tương phản chữ & nút trong `StudentPortal.tsx` & `ArcanumQuestBar.tsx`**:
  - `ArcanumQuestBar.tsx`: thêm prop `onDark` (mặc định `true` cho `.toon-quest-hero` để giữ nhãn `text-white/95` & `text-sky-200`, truyền `onDark={false}` trong classroom).
  - `StudentPortal.tsx`: chuẩn hóa chữ `text-white`, nút `Phòng Thay Đồ & Shop 💎` (`bg-amber-400/20 text-amber-200`) và 5 nút phụ tương phản cao.
- **Kiểm chứng & Deploy**:
  - `npm run check` (`20/20` unit tests + `tsc --noEmit` + `vite build`), `e2e-cloudflare-fullstack.mjs` (`ok: true`), và Playwright Light Mode contrast audit (`sml_theme_v95 = 'light'`) + 5 viewports (`360/390/768/1024/1440px`) PASS.

## v106.0 — Plan 03: Tái Cấu Trúc 3 Cụm Quản Trị Giáo Viên, Trang Chủ Tilt 3D & Diễn Đàn `ToonStudioVN` — 2026-12-28
- **Bảng Điều Khiển Giáo Viên (`web/src/components/AdminDashboard.tsx`)**:
  - Tái cấu trúc thanh 9 mục quản trị thành **3 Cụm Nhóm Công Cụ `.toon-tool-group` nằm ngang** (`grid-cols-1 lg:grid-cols-12 gap-3`): Cụm 1 (`📚 GIẢNG DẠY` Cyan), Cụm 2 (`👩‍🎓 HỌC SINH & TƯƠNG TÁC` Violet), Cụm 3 (`⚙️ HỆ THỐNG` Amber); nâng cấp tiêu đề đầu trang sang `.toon-quest-hero`, bảo toàn 100% số đếm, nút `Mở khóa giới tính`, đổi ảnh bìa lớp, nhắn tin 2 chiều & lịch sử xem/đăng nhập.
- **Trang Chủ & Diễn Đàn (`HomeLanding.tsx`, `ForumView.tsx`)**:
  - `HomeLanding.tsx`: bọc 3 thẻ Không Gian Học Tập (Band 3) bằng `<TiltCartoonCard className="h-full">` và gắn `<TypedMascotLine />` ở đầu Band 2 (giữ nguyên `heroAboveTheFoldOk`, `loading="eager"`, `"Giải nhanh KaTeX"`, `aria-label="Chạm để lật thử thẻ lý thuyết"`).
  - `ForumView.tsx`: nâng cấp banner đầu Diễn đàn sang `.toon-quest-hero` gắn `<TypedMascotLine />` và gom bộ lọc chủ đề + hashtag trong `.toon-tool-group` thoáng mắt (giữ nguyên 100% Ghim bài, Hashtag, Upload đa tệp 10 ngày, Lightbox & `forumUpgradeTested`).
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` tràn ngang.

## v105.0 — Plan 02: Gọn Thẻ Nhiệm Vụ Học Sinh, Đấu Trường Tilt 3D, Lý Thuyết & Confetti Shop — 2026-12-28
- **Cổng Học Sinh (`web/src/components/StudentPortal.tsx`)**:
  - Gộp 2 banner chồng nhau đầu trang thành **1 Thẻ Nhiệm Vụ Hôm Nay** `.toon-quest-hero` gọn sạch: `<CartoonHeroAvatar size={64} />` + `<TypedMascotLine />` + 2 CTA chính (`Tiếp tục bài đang học`, `Phòng Thay Đồ & Shop 💎`), `<ArcanumQuestBar tone="cyan" />`, và 1 dải nút phụ thoáng sạch; bọc từng thẻ Khóa học bằng `<TiltCartoonCard>` (nghiêng 3D 5°).
- **Đấu Trường Trò Chơi (`web/src/components/GameView.tsx`)**:
  - Nâng cấp banner đầu Đấu trường sang `.toon-quest-hero` gắn `<TypedMascotLine />` + `<ArcanumQuestBar tone="amber" />`, gom thanh Chế độ & Khối lớp vào `.toon-tool-group`, và bọc 3 thẻ cấp độ (`Tân Binh`, `Cao Thủ`, `Huyền Thoại`) bằng `<TiltCartoonCard>`.
- **Phòng Lý Thuyết & Cửa Hàng Kim Cương (`TheoryLabView.tsx`, `WardrobeShopModal.tsx`)**:
  - `TheoryLabView.tsx`: nâng cấp banner đầu sang `.toon-quest-hero` gắn `<TypedMascotLine />` + `<ArcanumQuestBar tone="violet" />`, gom thanh chọn Khối lớp & Số câu vào `.toon-tool-group`, và gọi `triggerConfettiCelebrate('victory')` khi đạt chuẩn.
  - `WardrobeShopModal.tsx`: gọi `triggerConfettiCelebrate('shop')` khi mua đồ thành công bằng Kim Cương.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).

## v104.0 — Plan 01: Lõi Thư Viện `ToonStudioVN` & Hệ Bố Cục Sạch–Thoáng–Rõ — 2026-12-28
- **Bộ 4 Component Chuẩn `ToonStudioVN` (`web/src/components/cartoon/`)**:
  - Cài đặt `vanilla-tilt`, `canvas-confetti`, `typed.js` & `@types/canvas-confetti`.
  - Tạo `TiltCartoonCard.tsx` (3D tilt chỉ trên thiết bị có chuột `(hover: hover) and (pointer: fine)`, tôn trọng `prefers-reduced-motion` + `destroy()`), `ArcanumQuestBar.tsx` (thanh tiến độ phiêu lưu 4 tone có vạch mốc 25%/50%/75% & `role="progressbar"`), `TypedMascotLine.tsx` (`typed.js` gõ chữ mượt + `destroy()`), `ConfettiCelebrate.ts` (`triggerConfettiCelebrate` `victory` | `shop` | `levelup`).
- **Hệ Bố Cục Sạch–Thoáng–Rõ (`web/src/index.css`)**:
  - Bổ sung `.toon-quest-hero`, `.toon-tool-group`, `.toon-clean-surface`, `.arcanum-progress-track` & `.arcanum-progress-fill` trên cả Dark (`#0A1628`) lẫn Light (`#EDF5FF`); giữ nguyên `.video-focus-smooth`.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).

## v103.0 — Plan 03: Hoàn Thiện Hoạt Hình Trên Trò Chơi, Tủ Đồ, Diễn Đàn, MathVerse & Giáo Viên — 2026-12-28
- **Đấu Trường Trò Chơi, Tủ Đồ & Sân Khấu 3D (`GameView.tsx`, `WardrobeShopModal.tsx`, `KnightArenaStageWebGL.tsx`)**:
  - `GameView.tsx`: gắn `<ZdogMathEmblem variant="trophy" size={84} />` ở banner đầu Đấu Trường cạnh `<CartoonHeroAvatar />` và `.candy-comic-card`.
  - `WardrobeShopModal.tsx`: bắn `triggerCartoonBurst(null, 'candy')` khi chốt giới tính 1 lần, `triggerCartoonBurst(null, 'gold')` khi mua đồ bằng Kim Cương, và bọc lưới vật phẩm bằng `<CartoonSpringList key={activeCategory}>`.
  - `KnightArenaStageWebGL.tsx`: bắn `triggerCartoonBurst(null, 'victory')` khi kích hoạt **⚡ TUYỆT KỸ COMBO x3!** hoặc đánh bại Kẻ Địch.
- **Diễn Đàn, MathVerse & Giáo Viên (`ForumView.tsx`, `MathVerseView.tsx`, `AdminDashboard.tsx`)**:
  - `ForumView.tsx`: gắn `<KawaiiMascot character="SpeechBubble" mood="happy" size={44} />`, bắn `triggerCartoonBurst(null, 'candy')` khi đăng bài / thả tim, và đồng bộ `.candy-comic-card`.
  - `MathVerseView.tsx` & `AdminDashboard.tsx`: đồng bộ `.candy-comic-card` + `<RoughHighlight type="underline" color="#F59E0B">` ở tiêu đề quản trị, bảo toàn 100% nút quản trị & E2E.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` tràn ngang.

## v102.0 — Plan 02: Trải Nghiệm Hoạt Hình Sống Động Trên Trang Chủ, Học Sinh & Phòng Lý Thuyết — 2026-12-28
- **Trang Chủ (`web/src/components/HomeLanding.tsx`)**:
  - Gắn `<ZdogMathEmblem variant="planet" size={96} />` nổi xoay 3D tương tác ở góc trên phải khung Hero, `<RoughHighlight type="underline" color="#F59E0B">` cho `"Chinh phục mọi kỳ thi."`, `triggerCartoonBurst(e.currentTarget, 'gold')` khi chọn đúng đáp án Phòng Học Thử KaTeX, và `<CartoonSpringList>` bọc 3 thẻ Không Gian Học Tập; giữ nguyên `heroAboveTheFoldOk: true` tại `1366×768` và `loading="eager"` trên mọi ảnh.
- **Cổng Học Sinh (`web/src/components/StudentPortal.tsx`)**:
  - Bọc danh sách khóa học bằng `<CartoonSpringList>`, gắn `<RoughHighlight type="underline" color="#38BDF8">Mục tiêu hôm nay</RoughHighlight>`, và nâng cấp `<KawaiiMascot character="Backpack" />` đổi biểu cảm theo tiến độ (`blissful`, `excited`, `happy`); giữ nguyên `ClassroomVideoStage` 60fps & nút lọc lớp.
- **Phòng Lý Thuyết (`web/src/components/TheoryLabView.tsx`)**:
  - Bọc khung kết quả chẩn đoán bằng `<RoughSketchBox stroke="#38BDF8">`, nâng cấp `<KawaiiMascot character="Planet" />` đổi đủ 4 biểu cảm (`happy`, `excited`, `shocked`, `blissful`), và kích hoạt `triggerCartoonBurst(null, 'victory')` khi đạt kết quả tốt.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).

## v101.0 — Plan 01: Lõi Thư Viện Hoạt Hình Thật (`WebStudioVN_Fusion`) & Vũ Trụ Candy Comic `2.5px` — 2026-12-28
- **Bộ 5 Component Hoạt Hình Dùng Chung (`web/src/components/cartoon/`)**:
  - Cài đặt `zdog`, `rough-notation`, `roughjs`, `animejs` & `@types/animejs`.
  - Tạo `ZdogMathEmblem.tsx` (huy hiệu 3D `planet` / `trophy` xoay được bằng chuột/chạm + dọn `cancelAnimationFrame`), `RoughHighlight.tsx` (`rough-notation` `annotate` + `remove()`), `RoughSketchBox.tsx` (`roughjs` + `ResizeObserver`), `CartoonBurstFx.ts` (`triggerCartoonBurst` 14 hạt sao/kim cương 60fps tự dọn sau 650ms), `CartoonSpringList.tsx` (`animejs` stagger spring).
- **Hệ Màu Vũ Trụ Candy `#0A1628` / Bầu Trời Candy `#EDF5FF` & 48 Kawaii SVG (`index.css`, `CartoonIcon.tsx`, `web/public/icons/kawaii/`)**:
  - Nâng cấp `KawaiiMascot` hỗ trợ đủ 12 nhân vật × 4 biểu cảm (`happy`, `excited`, `blissful`, `shocked` — 48 SVG).
  - Nâng cấp `.dark` (`#0A1628`, `.teal-glass-card` viền `2.5px` + bóng cứng Comic `4px 4px 0`) và Light mode (`#EDF5FF`, viền `2.5px solid #1E293B` + bóng cứng `4px 4px 0 #0F172A`), bổ sung `.candy-comic-card`, `.candy-comic-badge`, `.candy-halftone-bg`; giữ nguyên `.video-focus-smooth`.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).

## v100.0 — Plan 03: Sân Khấu Đối Kháng 2 Bên 60fps Ở Cả 4 Ải — 2026-12-28
- **Kẻ Địch Riêng 4 Ải Không Khung Vuông (`web/src/components/game3d/CartoonEnemySprite.tsx`)**:
  - Dựng SVG hoạt hình trong suốt cho Ải 1 (*Vệ Binh Đá Cổ Ngữ*), Ải 2 (*Chiến Binh Sét Tốc Độ*), Ải 3 (*Thủ Hộ Tháp Hắc Ám*), và Trùm Cuối theo khối lớp (`boss-g6-dragon-3d.jpg`..`boss-g9-viete-3d.jpg`) hòa nền `radial-gradient` ở Ải 4; hỗ trợ `idle | hurt | attack | defeated` và `getStageEnemyMeta`.
- **Sân Khấu Đối Kháng 2 Bên 60fps (`web/src/components/game3d/KnightArenaStageWebGL.tsx`)**:
  - Nền 4 màn chơi 3D HD (`stage1-bridge-3d.jpg`..`stage4-boss-arena-3d.jpg`); bên trái `<CartoonHeroAvatar />` mặc đúng bộ đồ học sinh (`wardrobe`) đối đầu trực diện `<CartoonEnemySprite />` bên phải (0 khung vuông che nhân vật).
  - HUD đối kháng với Thanh Tim Đỏ học sinh ↔ `VS` + `🔥 COMBO xN` ↔ Thanh Máu Địch (`enemyHp%`); hoạt cảnh `correct` bắn tia năng lượng + số sát thương bay lên (`-18 HP` / `CRIT -35 HP!`), `combo >= 3` kích hoạt **⚡ TUYỆT KỸ COMBO x3!**, `wrong` địch phản công cầu lửa + rung chấn đỏ + `-1 ❤️`.
- **Truyền Trạng Thái & Chiều Cao Chuẩn (`GameView.tsx`, `GameCampaignPlayer.tsx`, `GameStage3DCanvas.tsx`)**:
  - Truyền `wardrobe`, `hearts`, `maxHearts`, `gradeNum`, `studentName` qua toàn bộ luồng chơi; khung sân khấu gọn `h-[220px] sm:h-[260px]` giữ nguyên nút Âm thanh SFX, kỹ năng, `4.134+` câu hỏi, `350+` SVG, xếp hạng D1 & E2E selectors.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` tràn ngang.

## v99.0 — Plan 02: Nhân Vật Hoạt Hình Nam/Nữ, Cửa Hàng Thời Trang Kim Cương & Khóa Giới Tính D1 — 2026-12-28
- **Catalog Thời Trang Nam/Nữ & D1 Migration 0056 (`web/src/lib/wardrobeCatalog.ts`, `web/worker/wardrobeCatalog.mjs`, `web/migrations/0056_student_wardrobe.sql`)**:
  - Danh mục 46 món đồ chia rõ Thời trang Nam & Thời trang Nữ (8 trang phục Nam, 8 trang phục Nữ, 6 mũ Nam, 6 mũ Nữ + `hat_none`, 10 vũ khí unisex, 6 hào quang + `aura_none`) với 3 bậc giá Kim Cương (`Starter`, `Pro`, `Legend`).
  - Tạo bảng `student_wardrobe` (`0056_student_wardrobe.sql`, đã áp dụng đồng bộ trên local & remote D1 `smart-math-learning-dev`).
- **5 API Tủ Đồ & Khóa Giới Tính 1 Lần (`web/worker/index.mjs`, `web/src/lib/api.ts`)**:
  - `GET /api/student/wardrobe`, `POST /api/student/wardrobe/choose-gender` (chỉ cho chọn 1 lần duy nhất, đã khóa trả `403`), `POST /api/student/wardrobe/buy` (trừ Kim Cương nguyên tử + kiểm giá trên server + kiểm `genderScope`), `POST /api/student/wardrobe/equip`, và `POST /api/admin/students/:id/unlock-gender` (chỉ Admin/Giáo viên mở khóa).
- **Nhân Vật Hoạt Hình SVG 5 Lớp & Phòng Thay Đồ (`CartoonHeroAvatar.tsx`, `WardrobeShopModal.tsx`)**:
  - `CartoonHeroAvatar.tsx` vẽ SVG trong suốt 5 lớp phân biệt rõ Nam/Nữ (hào quang, trang phục, mắt chớp & biểu cảm theo `action`, mũ, vũ khí cầm tay).
  - `WardrobeShopModal.tsx` tích hợp 1 chạm vào `App.tsx` (Sidebar & Topbar), `StudentPortal.tsx`, `GameView.tsx`, kèm nút `Mở khóa giới tính` trong `AdminDashboard.tsx`.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `20/20` unit tests PASS (thêm test bảo mật & khóa giới tính `wardrobe`), `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`).

## v98.0 — Plan 01: Cartoon Studio 3D (`WebStudioVN_Fusion`) & Sửa Dứt Điểm Nút Lọc Bị Dẹt — 2026-12-28
- **Component & Tài sản Cartoon 3D (`web/src/components/ui/CartoonIcon.tsx`, `web/public/icons/cartoon/`, `web/public/icons/kawaii/`)**:
  - Tạo `CartoonIcon` (80 icon Fluent Emoji 3D `/icons/cartoon/*.svg`) và `KawaiiMascot` (24 linh vật Kawaii `/icons/kawaii/*.svg`).
- **Nâng cấp CSS Cartoon Studio 3D (`web/src/index.css`)**:
  - Sửa triệt để nút lọc bị dẹt/chồng chữ: `.ribbon-filter-pill` & `.ribbon-filter-pill-active` đặt `min-height: 38px`, `padding: 0.48rem 0.95rem !important`, `border-bottom-width: 4px`, `active:translateY(2px)`, cùng `.cartoon-btn-3d` và `.cartoon-card-3d`. Giữ nguyên `.video-focus-smooth`.
- **Left Sidebar, Studio Topbar & 4 Tab Chức Năng (`App.tsx`, `StudentPortal.tsx`, `TheoryLabView.tsx`, `GameView.tsx`, `AdminDashboard.tsx`)**:
  - Thay icon điều hướng & taskbar bằng `<CartoonIcon />`, thêm nút `Thu gọn / Mở rộng thanh bên` ở cả góc trên Sidebar lẫn góc trái Studio Topbar (`hidden lg:inline-flex`).
  - Gắn `<CartoonIcon />` lên các thanh lọc `.unified-action-ribbon` (`flex flex-wrap items-center gap-2`) và `<KawaiiMascot size={48} />` (`Backpack-excited`, `Planet-happy`, `Astronaut-excited`) trên các banner Học sinh, Lý thuyết, Trò chơi.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `19/19` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` tràn ngang.

## v97.0 — Plan C: Động Cơ 3D Game Studio 60fps & Bộ 12 Tài Sản 3D HD — 2026-12-28
- **Loại bỏ hình hộp Three.js & Nút 2D Fallback**:
  - Xóa `web/src/components/game3d/heroModels3D.ts`; gỡ bỏ hoàn toàn chế độ 2D fallback và nút chuyển `3D WebGL ↔ 2D` tại `GameSagaMap3D.tsx` & `GameStage3DCanvas.tsx` để chạy đồng nhất 3D Game Studio 60fps trên cả máy tính và điện thoại.
- **Động cơ 3D Game Studio 60fps (`KnightFortressMapWebGL.tsx`, `KnightArenaStageWebGL.tsx`)**:
  - Tích hợp đủ 12 tài sản 3D HD tại `web/public/images/game3d/`: Bản đồ 3 Pháo Đài → Ải 4 Đấu Boss (`map-fortress-archipelago-3d.jpg`) với 4 điểm nóng tương tác; 4 bối cảnh Ải (`stage1-bridge-3d.jpg`..`stage4-boss-arena-3d.jpg`), 3 nhân vật 3D (`hero-knight-3d.jpg`, `hero-mage-3d.jpg`, `hero-ranger-3d.jpg`) với parallax 3D, hạt ánh sáng 60fps, đòn đánh xuyên màn hình và đối đầu 1v1 Trùm Cuối theo khối lớp (`boss-g6-dragon-3d.jpg`..`boss-g9-viete-3d.jpg`).
- **Thẻ Chọn Nhân Vật 3D (`web/src/components/GameView.tsx`)**:
  - Nâng cấp 3 thẻ Chọn Nhân Vật hiển thị chân dung 3D siêu nét (`loading="eager"`), giữ nguyên 100% kho `4.134+` câu hỏi, `350+` SVG, 3 cấp độ, 3 tim, 3 kỹ năng, xếp hạng D1 & E2E selectors.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `19/19` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi (`KnightFortressMapWebGL` `5.12 kB`, `KnightArenaStageWebGL` `8.26 kB`).
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `forumUpgradeTested: true`).

## v95.0 — Plan A: App Studio Left Sidebar (`#06131A`), 7 Tab Màu Riêng & Xóa Sạch Nền Be — 2026-12-28
- **Xóa sạch nền be cũ & Nâng cấp Obsidian-Teal (`web/src/index.css`)**:
  - Loại bỏ 100% `#EAE4D8` / `#FFFDF8`; Dark Obsidian-Teal (`.dark` mặc định) dùng `--background: #0B1E28`, `.teal-band-mist` (`#0B1E28`), `.teal-band-glass` (`#102A37`), `.teal-band-deep` (`#06131A`), `.teal-glass-card` (`rgba(18, 44, 58, 0.94)`). Light Mode Xám-Băng (`#E6EFF4`, `#D7E7F0`, `#FFFFFF`).
  - Bổ sung `.app-sidebar-shell` (`#06131A` cố định cả Dark & Light), `.studio-topbar`, `.taskbar-pill-cyan`, `.taskbar-pill-violet`, `.taskbar-pill-amber` và `[data-active-tab]` accent tokens cho 7 tab. Giữ nguyên `.video-focus-smooth`.
- **App Studio Left Sidebar & Studio Topbar (`web/src/App.tsx`)**:
  - Cắt đứt cache nền be cũ bằng khóa `sml_theme_v95` (mặc định `darkMode = true`, không tự ghi `localStorage` khi khởi tạo).
  - Tái cấu trúc khung ứng dụng sang Left Sidebar cố định (`w-[220px]` ↔ thu gọn `w-[72px]`, 7 tab màu riêng biệt trong `TAB_STUDIO_THEME`) + Mobile Slide-in Drawer (`< lg`) + Studio Topbar với cụm Taskbar Icon rực rỡ (`Cài App`, `Bảng màu`, `Sáng/Tối`, `Vào học`/`Tài khoản`) và `data-active-tab`.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `19/19` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - Cập nhật selector Left Sidebar + Mobile Drawer trong `web/tests/e2e-cloudflare-fullstack.mjs` -> E2E PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).
  - Kiểm tra 5 viewports (`360/390/768/1024/1440px`) trên production `0px` tràn ngang.

## v94.0 — Plan 05: 3 Nhân Vật 3D Khác Biệt & 4 Sân Khấu Game 3D WebGL — 2026-12-28
- **3 Mô hình Nhân vật 3D & Boss (`web/src/components/game3d/heroModels3D.ts`)**:
  - `createHeroMesh3D(THREE, heroClass)`: dựng 3 mô hình 3D khác biệt rõ rệt cho `knight` (giáp bạc-xanh lam + Đại Kiếm Năng Lượng + Khiên Lục Giác), `mage` (áo choàng tím-hồng + mũ chóp vàng + Trượng Pha Lê + 2 vòng ma trận xoay), `ranger` (áo choàng Ngọc Lục Bảo-Hoàng Kim + Cung Tia Chớp + vệt gió vàng).
  - `createBossMesh3D(THREE)` và `createHeroProjectile3D(THREE, heroClass)` cho đòn đánh 3D riêng biệt theo lớp nhân vật.
- **4 Sân khấu Game 3D WebGL (`web/src/components/game3d/KnightArenaStageWebGL.tsx`)**:
  - Cảnh Three.js 3D WebGL lazy-loaded riêng biệt theo `stageNum === 1..4`: Ải 1 Cầu Pha Lê & Ấn Cổ Ngữ, Ải 2 Hành Lang Xung Phong, Ải 3 Tháp 10 Tầng Xoắn Ốc nâng camera theo tiến độ, Ải 4 Ngai Vàng Đấu Trùm Cuối Ruby–Hoàng Kim (`bossHp`). Dọn RAM đầy đủ (`cancelAnimationFrame`, `resizeObserver.disconnect`, `geometry.dispose()`, `material.dispose()`, `renderer.dispose()`).
- **Tích hợp & Chuyển đổi tức thì (`web/src/components/GameStage3DCanvas.tsx`)**:
  - Tích hợp `useGraphicsMode()` (0 `localStorage`/`sessionStorage`), chiều cao cân đối `h-[170px] sm:h-[235px]`, `Suspense` + `React.lazy`, nút gạt **`3D WebGL ↔ 2D`** ở góc trên HUD, giữ nguyên 100% âm thanh SFX, kỹ năng, câu hỏi KaTeX/SVG và E2E selectors.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `19/19` unit tests PASS, `tsc --noEmit` & `vite build` tách chunk lazy (`KnightArenaStageWebGL-CKnkCYNg.js` `14.02 kB`, `KnightFortressMapWebGL-DfBqHg32.js` `8.71 kB`, `three.module-DZiQ6emQ.js` `547.40 kB`).
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`).

## v93.0 — Plan 04: Bản Đồ 3D WebGL Hiệp Sĩ Đấu Boss (Three.js Lazy Chunk + 3D/2D Auto Switch) — 2026-12-28
- **Lõi Three.js WebGL & Nhận diện thiết bị (`web/src/components/game3d/useGraphicsMode.ts`)**:
  - Cài đặt `three` & `@types/three`, bổ sung `detectWebGLSupport()` (`try/catch` an toàn) và hook `useGraphicsMode()`: mặc định `'3d'` trên máy tính (`innerWidth >= 768 && webglSupported`) và `'2d'` trên điện thoại (`< 768px`) hoặc khi không có WebGL. Dùng 100% React state (0 `localStorage`/`sessionStorage`).
- **Bản đồ 3D 3 Pháo Đài → Ải 4 Đấu Trùm (`web/src/components/game3d/KnightFortressMapWebGL.tsx`)**:
  - Render cảnh 3D WebGL lazy-loaded (`KnightFortressMapWebGL` tách chunk riêng) gồm 3 đảo Pháo Đài Deep Teal/Ngọc Bích nối nhau bằng cầu năng lượng 3D + Đảo 4 Ngai Vàng Đấu Trùm Cuối Ruby/Hoàng Kim với pha lê xoay lơ lửng, Raycaster chọn ải trực tiếp, parallax theo chuột và `dispose()` đầy đủ (`cancelAnimationFrame`, listeners, geometry, material, renderer) khi unmount.
- **Tích hợp Bản Đồ Chiến Dịch (`web/src/components/GameSagaMap3D.tsx`, `web/src/components/GameView.tsx`)**:
  - Thêm thanh công cụ đầu Bản đồ Chiến dịch với nút gạt **`3D WebGL ↔ 2D`** và trạng thái rõ (`Đang chạy: 3D WebGL` / `Đang chạy: 2D Mượt`), thanh thoại 1 dòng không chặn nút bấm của Hiệp Sĩ / Trùm, giữ nguyên 100% logic & selector E2E (3 cấp độ, 3 tim, 3 anh hùng, 4 ải, kho 4.134+ câu & xếp hạng).
- **Kiểm chứng & Deploy**:
  - `npm run check`: `19/19` unit tests PASS, `tsc --noEmit` & `vite build` tách riêng chunk `KnightFortressMapWebGL-C8vdSjqT.js` (`549.85 kB`).
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `forumUpgradeTested: true`).

## v92.0 — Plan 03: Command Bar & Unified Toolbars (Micro-Studio) — 2026-12-28
- **Design Tokens & CSS (`web/src/index.css`)**:
  - Bổ sung bộ class Micro-Studio cho thanh điều hướng và thanh công cụ thống nhất: `.command-bar-shell`, `.command-nav-rail`, `.command-nav-item`, `.command-nav-item-active`, `.taskbar-icon-dock`, `.unified-action-ribbon`, `.ribbon-filter-pill`, `.ribbon-filter-pill-active` với chuẩn chiều cao compact (`h-8`, `h-9`, `h-12`), hairline `1px` và responsive scroll/flex an toàn không tràn ngang.
  - Gỡ bỏ hoàn toàn các quy tắc phụ thuộc `font-editorial-serif` còn sót lại.
- **Command Bar & Shell (`web/src/App.tsx`)**:
  - Thay thế header điều hướng cồng kềnh bằng `.command-bar-shell` gọn một hàng: Brand chip + `.command-nav-rail` + `.taskbar-icon-dock` (thông báo, chủ đề, tài khoản).
  - Loại bỏ 100% `font-editorial-serif`, kiểm soát không cắt chữ trên desktop `1280px` và không tràn ngang trên mobile.
- **Unified Toolbars cho 6 màn hình chức năng**:
  - `StudentPortal.tsx`, `TheoryLabView.tsx`, `GameView.tsx`, `ForumView.tsx`, `MathVerseView.tsx`, `AdminDashboard.tsx`: chuẩn hóa các thanh lọc, bộ đếm, công cụ hành động sang `.unified-action-ribbon` và `.ribbon-filter-pill` / `.ribbon-filter-pill-active`, loại bỏ hoàn toàn `font-editorial-serif`.
- **Kiểm chứng & Deploy**:
  - `npm run check`: `19/19` unit tests PASS, `tsc --noEmit` & `vite build` sạch lỗi.
  - `node tests/e2e-cloudflare-fullstack.mjs`: PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).
  - Kiểm tra responsive 5 viewport (`360/390/768/1024/1440px`) và `navClipAudit` tại `1280px` trên production PASS (`0px` overflow / `0px` clip).

## v91.0 — Plan 02: Trang Chủ Above-the-Fold `1366×768` Gọn Thoáng, Bỏ Serif Nặng & Phòng Học Thử KaTeX 2 Cột — 2026-12-28
- **Trang Chủ Above-the-Fold Chuẩn `1366×768` (`web/src/components/HomeLanding.tsx`)**:
  - Loại bỏ hoàn toàn `font-editorial-serif` và tiêu đề 2 màu: tiêu đề `<h1>` dùng `font-display font-extrabold tracking-tight text-foreground dark:text-white` sắc nét 1 màu; không ghi `localStorage`/`sessionStorage`.
  - **Band 1 — Hero 2 cột thoáng (`teal-band-mist`)**: Cột trái đặt nút CTA chính `data-testid="hero-primary-cta"` (`.btn-amber-contrast`) & nút phụ ngay dưới mô tả 2 dòng (trên dải 4 số liệu ngang) đảm bảo `ctaBottom <= 720px` tại `1366×768` (`heroAboveTheFoldOk: true`); cột phải hiển thị khung ảnh `/images/home-hero-editorial.jpg` (`loading="eager"`) kèm 1 thẻ nổi nhỏ góc dưới (`4.134+ câu chuẩn SGK • 100% Miễn phí`).
  - **Band 2 — Phòng Học Thử KaTeX & Thẻ Lật 3D 2 cột (`teal-band-glass`)**: Trái (`.teal-glass-card`) gồm bộ chọn `Toán 6/7/8/9`, 3 tab `Giải nhanh KaTeX`, `Infographic`, `Thẻ lật 3D` + 4 đáp án A/B/C/D; phải (`.teal-glass-panel`) luôn giữ Thẻ Lật 3D độc lập với `aria-label="Chạm để lật thử thẻ lý thuyết"`.
  - **Band 3–5**: 3 Không gian Học tập (`.teal-glass-card`, tất cả `<img>` `loading="eager"`, `.btn-amber-contrast` cho Đấu trường Game 3D), Lộ trình 5 Mốc (`Toán 6–9` & `Ôn thi vào 10`), và CTA cuối trang `.teal-band-deep` + `.btn-amber-contrast`.
- **Kiểm thử & Triển khai**: Bổ sung kiểm tra `heroAboveTheFoldOk` (`ctaBottom <= 720px` tại `1366×768`) trong `web/tests/e2e-cloudflare-fullstack.mjs` — `npm run check` PASS (**19/19** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v90.0 — Plan 01: Mặc Định Deep Teal-Slate Đậm (`#0B1F26`), Cam Hoàng Kim Tương Phản (`.btn-amber-contrast`), Chế Độ Đa Sắc & Bỏ Font Serif Nặng — 2026-12-28
- **Bảng Màu Deep Teal-Slate Đậm & Cát Ấm (`web/src/index.css`)**:
  - Loại bỏ `Newsreader` serif béo nặng: ánh xạ `.font-editorial-serif` và `.font-display` sang `'Plus Jakarta Sans', 'Be Vietnam Pro', system-ui, sans-serif` sắc nét, hiện đại.
  - Mặc định `.dark` sử dụng nền **Deep Teal-Slate Đậm** (`.teal-band-mist` `#0B1F26`, `.teal-band-glass` `#112D38`, `.teal-band-deep` `#07151B`, `.teal-glass-header` `rgba(7, 21, 27, 0.90)`, `.teal-glass-card` `rgba(16, 40, 50, 0.88)`, `.teal-glass-panel` `rgba(12, 33, 42, 0.90)` viền ánh vàng đồng); chế độ Sáng dùng Cát Ấm `#EAE4D8` & Ngọc Khói `#DCE9E8` dịu mắt (không nền trắng tinh).
  - Bổ sung `.btn-amber-contrast` (gradient Cam Hoàng Kim `#EA580C → #F59E0B` chữ trắng) và chế độ **Đa Sắc Tương Phản (`[data-palette='multicolor']`)** luân phiên viền Teal `#2DD4BF` / Cam Hoàng Kim `#FBBF24` / Tím Ngọc `#A78BFA` + `.teal-band-glass` ánh tím-ngọc sâu, giữ nguyên `.video-focus-smooth` 60fps.
- **Sticky Header Gọn Sắc & Mặc Định Deep Teal-Slate (`web/src/App.tsx`)**:
  - Đặt `darkMode` mặc định `true` (chỉ chuyển sang sáng khi `localStorage.getItem('sml_theme') === 'light'`).
  - Cập nhật `PaletteId = 'ocean' | 'multicolor' | 'emerald'` (`Deep Teal – Hoàng Kim (Mặc định)`, `Đa Sắc Tương Phản (Dễ nhìn)`, `Lục Bảo – San Hô`), logo `font-display` gọn sắc, tab active dùng `.btn-amber-contrast` khi chọn `multicolor`, giữ 0px cắt chữ `1280px` & 0 tràn ngang `390px`.
- **Kiểm thử & Triển khai**: Cập nhật kiểm tra tương phản `h1` trong `web/tests/e2e-cloudflare-fullstack.mjs` (`isDark ? lum > 180 : lum < 80`) — `npm run check` PASS (**19/19** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v89.0 — Plan 04: Teal Glassmorphism Cho Diễn Đàn, MathVerse & Quản Trị Giáo Viên + Bộ Chọn/Upload Ảnh Bìa Lớp Học — Hoàn Tất v86.0–v89.0 — 2026-12-28
- **Diễn đàn Cộng đồng (`web/src/components/ForumView.tsx`)**:
  - Banner `.teal-band-deep` bọc trong `TealReveal` (giữ `/images/home-classroom-editorial.jpg` `hidden md:block`), Sidebar `.teal-glass-panel`, Form & bài viết `.teal-glass-card`, bộ lọc & Hashtag active dải Teal, chip Hashtag tông Teal-Slate dịu mắt, bài Ghim viền trái Teal Ngọc Bích + huy hiệu Vàng Đồng, nút `.btn-teal-primary`, bảo toàn 100% `FileAttachmentStager`, `AttachmentList` (10 ngày TTL), Ghim, Hashtag, ảnh lớn & Lightbox (`forumUpgradeTested`).
- **Vũ trụ MathVerse 3D (`web/src/components/MathVerseView.tsx`)**:
  - Banner & CTA cuối `.teal-band-deep` bọc trong `TealReveal` với nút `.btn-teal-primary` tới `https://dttung210.github.io/tungmathverse/`, Carousel 3 ảnh bọc trong `.teal-glass-panel` (dot & thumbnail active `#0D9488`), 4 thẻ điểm nổi bật & 3 bước dùng `TealGlassCard` / `.teal-glass-card`.
- **Quản trị Giáo viên & Đổi Ảnh Bìa Lớp (`web/src/components/AdminDashboard.tsx`)**:
  - Nâng cấp toàn bộ Console Header (`.teal-band-deep` + `TealReveal`), 4 KPI, thanh tab ngang `.teal-glass-panel` (tab active dải Teal) và các bảng/panel `.teal-glass-card` (giữ `overflow-x-auto`, Tab `Nhắn tin riêng` + `FileAttachmentStager`, thẻ Video chuẩn Ảnh 2 `hqdefault.jpg`, `AdminVideoWatchersCard`, `AdminLoginHistoryCard`).
  - Bổ sung nút **`Đổi ảnh bìa lớp`** trong tab `Học liệu & Video` mở Modal **`Đổi Ảnh Bìa Khóa Học`**: xem trước ảnh bìa (`resolveCourseCoverImage`), lưới **8 mẫu có sẵn (`COURSE_COVER_PRESETS`)**, **Tải ảnh riêng từ máy tính** (`fileToCompressedDataUrl`) và **Khôi phục ảnh tự động theo khối** (`POST /api/admin/courses/:id/cover`).
- **Tổng kiểm thử & Hoàn tất Teal Glassmorphism & Motion Studio + Quản lý Ảnh Bìa Lớp (v86.0–v89.0)**: `npm run check` PASS (**19/19** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360px`, `390px`, `768px`, `1024px`, `1440px`) 0 tràn ngang & toàn bộ ảnh `naturalWidth > 0`, deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v88.0 — Plan 03: Teal Glassmorphism & Motion Studio Cho Cổng Học Sinh, Phòng Lý Thuyết & Đấu Trường Trò Chơi — 2026-12-28
- **Cổng Học sinh (`web/src/components/StudentPortal.tsx`)**:
  - Banner chào & Mục tiêu ngày `.teal-band-deep` bọc trong `TealReveal` với CTA `.btn-teal-primary` (giữ nguyên không lặp tiêu đề khóa học trong subtitle).
  - Thanh lọc, thẻ Khóa học, bảng Điều khiển sticky & 2 Card Classroom chuyển sang `.teal-glass-card`, nút lọc active dải Teal `from-[#0F766E] via-[#0D9488] to-[#0891B2]`, giữ nguyên `resolveCourseCoverImage` + `onError` fallback `DEFAULT_COURSE_COVER`, `<ClassroomVideoStage />` 60fps & `.video-focus-smooth` (tự tắt blur khi xem video), `Tin nhắn riêng từ Thầy Tùng`, Infographic 200% & Thẻ lật 3D.
- **Phòng Chẩn đoán Lý thuyết (`web/src/components/TheoryLabView.tsx`)**:
  - Banner đầu trang `.teal-band-deep` bọc trong `TealReveal` (giữ khung ảnh minh họa theo khối `hidden md:block` & nút Hướng dẫn 4 bước `.btn-teal-primary`); bộ chọn 5 khối (`Toán 6–9` + `Ôn thi vào 10`) & số câu bọc trong `.teal-glass-panel` với nút active dải Teal.
  - Lưới 2 cột thẻ Chương, Focus Quiz Studio & Phiếu Chẩn đoán 3 màu chuyển sang `.teal-glass-card` (giữ nguyên dải nhấn 3 màu trạng thái `Đạt ≥ 80%`, `Cần ôn 50–79%`, `Hổng < 50%`, cơ chế tự đánh dấu video `savedSession` + `sessionWatchedVideoIds`, Thẻ lật 3D & phím tắt).
- **Đấu trường Trò chơi 3D RPG (`web/src/components/GameView.tsx`)**:
  - Top Command HUD `.teal-band-deep` bọc trong `TealReveal` (giữ `/images/home-arena-editorial.jpg` `hidden md:block`); thanh 3 Tab phụ & bộ chọn Khối lớp (`Toán 6–9`) bọc trong `.teal-glass-panel` với nút active dải Teal; cột Chương, Điểm danh 7 ngày, Nhiệm vụ, Thử thách nhanh (`.btn-teal-primary`/`.btn-teal-glass`), BXH 4+ & Kho Báu chuyển sang `.teal-glass-card`, giữ nguyên 100% Chiến trường 4 Ải 3D, 3 Mạng, 3 Cấp độ & `vioEduGameTested`.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**19/19** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v87.0 — Plan 02: Sticky Header Kính Mờ Teal & Trang Chủ Teal Glassmorphism 5 Mốc Lộ Trình (Toán 6–9 & Ôn Thi Vào 10) — 2026-12-28
- **Sticky Header Kính Mờ Teal & Shell (`.teal-band-mist`, `web/src/App.tsx`)**:
  - Chuyển nền shell gốc sang `.teal-band-mist` (`#F0FDFA` / dark `#061418`), `<header>` dùng `.teal-glass-header` (kính mờ 18px) kèm dải viền đáy `from-teal-700 via-teal-500 to-cyan-400` và thương hiệu Deep Teal.
  - Đồng bộ 100% nút Tab đang chọn trên cả desktop nav lẫn mobile dock bằng dải Teal Ngọc Bích chủ đạo (`from-[#0F766E] via-[#0D9488] to-[#0891B2] text-white`), giữ 0px cắt chữ `1280px` & 0 tràn ngang `390px`.
- **Trang Chủ Teal Glassmorphism & Motion Studio (`web/src/components/HomeLanding.tsx`)**:
  - **Dải 1 (`.teal-band-mist`)**: Dùng `TealReveal` (`260ms`, `useReducedMotion()`), giữ `<h1>` `text-foreground dark:text-white`, cột trái (40%) `.teal-glass-card` + CTA `.btn-teal-primary` + 4 thẻ chỉ số thật; cột phải (60%) `.teal-glass-panel` với 2 tab **`Giải nhanh KaTeX`** (mặc định, `/images/home-hero-editorial.jpg`) và **`Thẻ Lật 3D & Học Viện`**.
  - **Dải 2 (`.teal-band-glass`)**: 3 thẻ `TealGlassCard` nâng mượt chứa ảnh `home-*-editorial.jpg` (`loading="eager"`), chú thích `Hình 01–03` và nút `.btn-teal-primary`.
  - **Dải 3 (`.teal-band-mist`)**: Infographic & Thẻ lật 3D kính mờ `.teal-glass-card` (giữ `aria-label="Chạm để lật thử thẻ lý thuyết"`).
  - **Dải 4 (`.teal-band-glass`)**: Mở rộng từ 4 mốc lên **5 mốc lộ trình** (`Toán 6 | Toán 7 | Toán 8 | Toán 9 | Ôn thi vào 10` kèm ảnh `/images/grade-10-editorial.jpg` và nút active dải Teal Ngọc Bích).
  - **Dải 5 (`.teal-band-deep`)**: Nền Deep Teal-Navy sang trọng với CTA `.btn-teal-primary` & 3 bước học kính mờ.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**19/19** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v86.0 — Plan 01: Fix Ảnh Bìa Khóa Học Ôn Thi Vào 10 / Lớp Mới, Migration `cover_image` & Hệ Nền Tảng Teal Glassmorphism (`TealGlassPrimitives.tsx`) — 2026-12-28
- **Sửa Dứt Điểm Ảnh Bìa "Ôn thi vào 10" & Tùy Chỉnh Ảnh Bìa D1 (`0055_course_cover_image_v86.sql`, `web/worker/index.mjs`)**:
  - Áp dụng migration `0055_course_cover_image_v86.sql` (`ALTER TABLE courses ADD COLUMN cover_image TEXT`) đồng bộ lên cả D1 `--local` và `--remote`.
  - Cập nhật `GET /api/student/catalog` (kèm `try/catch` fallback `no such column` an toàn) và `GET /api/admin/dashboard` để trả `cover_image`; thêm endpoint `POST /api/admin/courses/:id/cover` (bảo vệ Admin session + CSRF, hỗ trợ `null` để xóa, `/images/...` kiểm tra regex an toàn, hoặc `data:image/...` qua `validateQaImage`, ghi `audit`).
  - Bổ sung 2 ảnh minh họa mới `web/public/images/grade-10-editorial.jpg` (Ôn thi vào 10) và `web/public/images/grade-default-editorial.jpg` (dự phòng cho mọi lớp mới tạo).
- **Hệ Teal Glassmorphism & Motion Studio (`web/src/index.css`, `web/src/components/ui/TealGlassPrimitives.tsx`)**:
  - Bổ sung hệ dải phân vùng & kính mờ Teal hỗ trợ Light/Dark (`.teal-band-mist`, `.teal-band-glass`, `.teal-band-deep`, `.teal-glass-header`, `.teal-glass-card`, `.teal-glass-panel`, `.btn-teal-primary`, `.btn-teal-glass`), tắt `backdrop-filter` trong `.video-focus-smooth` để giữ vững Video 60fps và bảo toàn 100% class cũ.
  - Tạo `TealGlassPrimitives.tsx` export `DEFAULT_COURSE_COVER`, `COURSE_COVER_PRESETS`, `resolveCourseCoverImage` (ưu tiên `cover_image` -> nhận diện `6/7/8/9/10` gồm `"Ôn thi vào 10"` -> fallback `DEFAULT_COURSE_COVER`), `TealReveal` (`useReducedMotion()`, `260ms`), `TealGlassCard`, `TealSectionHeader`.
- **Cập nhật Cổng Học Sinh (`web/src/components/StudentPortal.tsx`)**:
  - Tích hợp `resolveCourseCoverImage` + `onError` fallback về `DEFAULT_COURSE_COVER` trên thẻ khóa học, khắc phục 100% lỗi ảnh vỡ `"Ôn thi vào 10"` và các khóa học mới.
- **Kiểm thử & Triển khai**: Bổ sung unit test cho `POST /api/admin/courses/:id/cover` — `npm run check` PASS (**19/19** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v85.0 — Plan 03: Ảnh Minh Họa `Editorial Book` Cho Banner Diễn Đàn, Phòng Lý Thuyết & Đấu Trường Game — Hoàn Tất Bộ 8 Ảnh v83.0–v85.0 — 2026-12-28
- **Phòng Chẩn đoán Lý thuyết (`web/src/components/TheoryLabView.tsx`)**:
  - Bổ sung khung ảnh minh họa `Editorial Book` bên phải Banner `.band-ink-navy` (`hidden md:block w-52 lg:w-60`), tự động chọn ảnh theo khối lớp đang chọn (`/images/grade-6-editorial.jpg` → `grade-9-editorial.jpg`, fallback `/images/home-theory-editorial.jpg`), tự ẩn trên mobile `< 768px`.
- **Diễn đàn Cộng đồng (`web/src/components/ForumView.tsx`)**:
  - Bổ sung khung ảnh minh họa `/images/home-classroom-editorial.jpg` bên phải Banner `.band-ink-navy` (`hidden md:block w-52 lg:w-60`), tự ẩn trên mobile `< 768px`; bảo toàn 100% `forumUpgradeTested`, Upload đa tệp TTL 10 ngày, Ghim bài, Hashtag & Lightbox.
- **Đấu trường Trò chơi (`web/src/components/GameView.tsx`)**:
  - Bổ sung khung ảnh minh họa `/images/home-arena-editorial.jpg` ở góc phải Top Command HUD (`hidden md:block w-48 lg:w-56`), tự ẩn trên mobile `< 768px`; bảo toàn 100% `vioEduGameTested`, Chiến trường 4 Ải 3D, 3 Mạng & 3 Cấp độ.
- **Tổng kiểm thử & Hoàn tất Bộ 8 Ảnh `Editorial Book` (v83.0–v85.0)**: `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360px`, `390px`, `768px`, `1024px`, `1440px`) 0 tràn ngang & toàn bộ ảnh `naturalWidth > 0`, deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v84.0 — Plan 02: Bộ 4 Ảnh Minh Họa Khối Lớp Toán 6–9 (`grade-{6,7,8,9}-editorial.jpg`) Trên Lộ Trình Trang Chủ & Thẻ Khóa Học — 2026-12-28
- **Bộ 4 Ảnh Minh Họa Khối Lớp (`web/public/images/`)**:
  - Bổ sung 4 ảnh `Editorial Book Illustration` chuyên biệt cho từng khối lớp: `grade-6-editorial.jpg`, `grade-7-editorial.jpg`, `grade-8-editorial.jpg`, `grade-9-editorial.jpg`.
- **Lộ Trình 4 Khối Toán 6–9 Trang Chủ (`web/src/components/HomeLanding.tsx`)**:
  - Bổ sung khung trưng bày ảnh minh họa tương ứng theo khối đang chọn (`/images/grade-${currentTrack.id}-editorial.jpg`, `width={1200} height={675} loading="eager" decoding="async"`, tỷ lệ `aspect-video`) đóng khung giấy ngà kèm chú thích `Minh họa trọng tâm Toán {id} • KNTT` ngay trong thẻ chi tiết lộ trình.
- **Thẻ Khóa Học Cổng Học Sinh (`web/src/components/StudentPortal.tsx`)**:
  - Nâng cấp ảnh bìa đầu mỗi thẻ khóa học sang hiển thị ảnh minh họa khối lớp `/images/grade-${grade}-editorial.jpg` (`aspect-video`, `width={1200} height={675} loading="lazy" decoding="async"`) kèm thẻ nhãn công thức KaTeX nền giấy ngà nổi ở góc dưới ảnh (`bg-[#FAF8F5]/95 dark:bg-stone-900/95`) và giữ nguyên badge số lượng video / Cơ bản / Nâng cao ở góc trên; bảo toàn 100% `<ClassroomVideoStage />` 60fps, `Tin nhắn riêng từ Thầy`, Infographic 200% & Thẻ lật 3D.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v83.0 — Bộ 4 Ảnh Minh Họa `Editorial Book Illustration` (1200×675) & Khung Sách In Chú Thích Biên Tập Trên Trang Chủ — 2026-12-28
- **Bộ 4 Ảnh Minh Họa `Editorial Book Illustration` (`web/public/images/`)**:
  - Bổ sung 4 ảnh mới tối ưu dung lượng (92–135 KB, `1200×675`): `home-hero-editorial.jpg`, `home-classroom-editorial.jpg`, `home-arena-editorial.jpg`, `home-theory-editorial.jpg`.
- **Trang Chủ `Editorial Book V3` (`web/src/components/HomeLanding.tsx`)**:
  - Thay toàn bộ 4 đường dẫn ảnh cũ bằng 4 ảnh `Editorial Book` mới với `width={1200} height={675} decoding="async"`, `loading="eager"` cho ảnh Hero trong `.book-double-frame` và `loading="lazy"` cho 3 ảnh Showcase.
  - Ở 3 thẻ **Không Gian Học Tập Trực Quan** (Dải 2): đặt ảnh trong khung viền sách in tỷ lệ `aspect-video` có khoảng lề giấy (`p-2.5 bg-[#FAF8F5] dark:bg-stone-900 border-b`) kèm thanh chú thích biên tập ở chân ảnh (`Hình 01 • Phòng Học Video 60fps`, `Hình 02 • Đấu Trường 4 Game`, `Hình 03 • Chẩn Đoán 3 Màu`).
  - Bảo toàn `Giải nhanh KaTeX`, `h1` `text-foreground dark:text-white` và `aria-label="Chạm để lật thử thẻ lý thuyết"`.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v82.0 — WebStudioVN Plan 04: Đồng Bộ `Editorial Book V3` Cho Diễn Đàn, MathVerse & Quản Trị Giáo Viên — Hoàn Tất Siêu Big Update WebStudioVN v79.0–v82.0 — 2026-12-28
- **Diễn đàn Cộng đồng (`web/src/components/ForumView.tsx`)**:
  - Tiêu đề `.band-ink-navy` với `Newsreader` (`font-editorial-serif`) & nút `Đăng câu hỏi mới` `.btn-book-crimson`; Sidebar, Form & Thẻ bài viết chuyển sang `.book-frame` nền trắng ngà, bộ lọc khối & Hashtag active `bg-[#9F1239] text-white`, chip Hashtag tông giấy ngà–mực trầm (`#F2EDE4`).
  - Bài Ghim nhấn viền trái Đỏ Son (`border-l-4 border-l-[#9F1239]`), bài Giáo viên nhấn viền trái Navy, nút gửi bài & bình luận `.btn-book-crimson`; bảo toàn 100% `FileAttachmentStager`, `AttachmentList` (đa tệp TTL 10 ngày), Ghim bài, Hashtag, ảnh lớn & Lightbox (`forumUpgradeTested`).
- **Vũ trụ MathVerse 3D (`web/src/components/MathVerseView.tsx`)**:
  - Tiêu đề & khối CTA cuối `.band-ink-navy` với `font-editorial-serif` và liên kết `https://dttung210.github.io/tungmathverse/` dùng `.btn-book-crimson`; Carousel 3 ảnh minh họa (`3800ms`) đặt trong `.book-double-frame` (dot & thumbnail active `#9F1239`); 4 thẻ điểm nổi bật & 3 bước trải nghiệm `.book-frame` đánh số biên tập `01–04`.
- **Quản trị Giáo viên (`web/src/components/AdminDashboard.tsx`)**:
  - Console Header `.band-ink-navy` (`font-editorial-serif`), 4 thẻ KPI `.book-frame` (`tabular-nums`), thanh tab quản trị ngang `.book-frame` đồng bộ sắc độ Đỏ Son `bg-[#9F1239] text-white` khi active, bảng dữ liệu & panel quản trị `.book-frame` với `overflow-x-auto` riêng cho bảng rộng.
  - Bảo toàn 100% Tab `Nhắn tin riêng` (Chat 1-1 & Gửi hàng loạt đa tệp `FileAttachmentStager`), thẻ Video chuẩn Ảnh 2 (`hqdefault.jpg`), `AdminVideoWatchersCard` & `AdminLoginHistoryCard`.
- **Tổng kiểm thử & Hoàn tất Siêu Big Update WebStudioVN (v79.0–v82.0)**: `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 kích thước màn hình (`360px`, `390px`, `768px`, `1024px`, `1440px`) 0 tràn ngang, deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v81.0 — WebStudioVN Plan 03: Đồng Bộ `Editorial Book V3` Cho Cổng Học Sinh, Phòng Lý Thuyết & Trò Chơi — 2026-12-28
- **Cổng Học sinh (`web/src/components/StudentPortal.tsx`)**:
  - Nâng cấp Khung chào & Mục tiêu ngày sang `.band-ink-navy` (`Newsreader` `font-editorial-serif`), nút CTA `.btn-book-crimson`, giữ nguyên không lặp tiêu đề khóa học trong subtitle.
  - Thanh lọc dùng `.book-frame` với nút active `bg-[#9F1239] text-white`; 4 thẻ Khóa học Toán 6–9 dùng `.book-frame` với dải nhận diện khối mảnh `h-1.5`, khung công thức KaTeX nền giấy ngà `#FAF8F5`, tiêu đề `font-editorial-serif` và nút `Vào học ngay` `.btn-book-crimson`.
  - Đồng bộ vỏ Classroom & Modal sang `.book-frame`, bảo toàn 100% `<ClassroomVideoStage />` (60fps), `smoothVideoMode`, `Tin nhắn riêng từ Thầy` (`dmUnreadCount` + modal 2 chiều + `FileAttachmentStager`), Infographic 200%, Thẻ lật 3D & nút Quay lại Phòng Lý thuyết.
- **Phòng Chẩn đoán Lý thuyết (`web/src/components/TheoryLabView.tsx`)**:
  - Tiêu đề Phòng Lý thuyết `.band-ink-navy` (`Newsreader` `font-editorial-serif`) kèm nút & modal Hướng dẫn học tập 4 bước `.btn-book-crimson`; bộ chọn 5 khối lớp (`Toán 6–9` + `Ôn thi vào 10`) & số câu dùng `.book-frame` với nút active `bg-[#9F1239] text-white`.
  - Lưới 2 cột thẻ Chương dùng `.book-frame` với dải nhấn mảnh `h-1.5`, số thứ tự `01, 02...` & tên chương `font-editorial-serif`, nút `.btn-book-crimson` / `.btn-book-ink`; bảo toàn 100% Phiếu Chẩn đoán 3 màu, đề xuất Video tự động đánh dấu (`savedSession` + `sessionWatchedVideoIds`), Thẻ lật 3D & Focus Quiz Studio.
- **Đấu trường Trò chơi 3D RPG (`web/src/components/GameView.tsx`)**:
  - Đồng bộ vỏ ngoài sang `Editorial Book` (`.book-frame` & `font-editorial-serif` cho 3 tab phụ, bộ chọn Khối lớp 6–9 với nút active `bg-[#9F1239] text-white`, cột chọn Chương, Điểm danh 7 ngày, Nhiệm vụ hôm nay, Thử thách nhanh `.btn-book-crimson`/`.btn-book-ink`, BXH 4+ & Kho Báu Avatar/Huy hiệu) trong khi giữ nguyên 100% Chiến trường Chương 4 Ải, Top HUD & Podium Top 1–2–3 Navy đậm (`vioEduGameTested`).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v80.0 — WebStudioVN Plan 02: Trang Sách Biên Tập (`Editorial Book V3`) Cho Trang Chủ, Sticky Header Giấy Ngà & Bộ Font Sách In Tiếng Việt — 2026-12-28
- **Bộ Font Sách In Tiếng Việt & Lớp Bề Mặt `Editorial Book` (`web/index.html`, `web/src/index.css`)**:
  - Nạp Google Fonts đầy đủ dấu tiếng Việt `Newsreader` (600, 700, 800, italic 600) và `Be Vietnam Pro` (400–800) cùng `Plus Jakarta Sans` (giữ nguyên các thẻ `preconnect`/`dns-prefetch` YouTube), đặt nền mặc định Giấy Ngà `#FAF8F5` (dark `#141210`).
  - Bảo toàn 100% các lớp dùng cho tab bên trong app; bổ sung `.font-editorial-serif`, `.band-paper`, `.band-paper-warm`, `.band-ink-navy`, `.book-frame`, `.book-double-frame`, `.btn-book-crimson` (`#9F1239`) và `.btn-book-ink` (`#0F172A` / dark `#F8F5EE`).
- **Sticky Header Giấy Ngà & Bảng Màu Học Thuật Trầm (`web/src/App.tsx`)**:
  - Chuyển nền shell & Sticky Header sang Giấy Ngà `#FAF8F5` (dark `#141210`), thương hiệu `TOÁN THẦY TÙNG` dùng `font-editorial-serif` (`Newsreader`), dải đáy header thanh mảnh Đỏ Son – Navy – Ngọc Lam, tab Trang chủ Đỏ Son `#9F1239` và các tab chức năng giữ sắc độ trầm học thuật hài hòa, 0px cắt chữ `1280px` & 0 tràn ngang `390px`.
- **Trang Chủ `Editorial Book V3` 40% / 60% (`web/src/components/HomeLanding.tsx`)**:
  - **Dải 1 (`.band-paper`)**: Masthead `<h1>` dùng `font-editorial-serif text-foreground dark:text-white`; cột trái (40%) gồm Hồ sơ sư phạm Thầy Tùng, mục lục 4 chỉ số thật và CTA `Đăng nhập Học sinh` (`.btn-book-crimson`); cột phải (60%) là Khung viền đôi sách in (`.book-double-frame`) với 2 tab **`Giải nhanh KaTeX`** (mặc định: câu hỏi Toán 9 + chấm ngay A/B/C/D + ảnh `/images/home-hero-academy-3d.jpg`) và **`Thẻ Lật 3D & Học Viện`**.
  - **Dải 2–5 xen kẽ rõ rệt**: `.band-paper-warm` (3 Không gian Học tập Trực quan `.book-frame` đánh số biên tập `01/02/03`) → `.band-paper` (Infographic + Thẻ lật 3D `aria-label="Chạm để lật thử thẻ lý thuyết"`) → `.band-paper-warm` (Lộ trình 4 Khối Toán 6–9 KNTT kiểu mục lục sách giáo khoa) → `.band-ink-navy` (Lời kết Sư phạm & CTA cuối trang).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v78.0 — Plan 03: Tối Ưu Hóa Phát Video Siêu Mượt 60fps & Cô Lập Re-render Classroom — Hoàn Tất Dự Án v76.0–v78.0 — 2026-12-27
- **Preconnect & DNS Prefetch YouTube (`web/index.html`)**:
  - Bổ sung `<link rel="preconnect">` và `<link rel="dns-prefetch">` trong `<head>` cho `https://www.youtube-nocookie.com`, `https://www.youtube.com`, `https://i.ytimg.com`, `https://s.ytimg.com` giúp mở video bài giảng tức thì.
- **Cô Lập `YT.Player` & Triệt Tiêu Re-render (`web/src/components/ui/ClassroomVideoStage.tsx`, `web/src/components/StudentPortal.tsx`)**:
  - Tạo `ClassroomVideoStage` (bọc `React.memo`) quản lý nội bộ `watchPct`, `ytPlayerRef`, `ytHostRef` và `loadYouTubeIframeApi`; khi phát video, polling 1 giây chỉ cập nhật thanh tiến độ nhỏ bên trong `ClassroomVideoStage` và gọi `onAutoComplete(videoId)` đúng 1 lần khi đạt `>= 90%` hoặc `ENDED` — triệt tiêu hoàn toàn re-render `StudentPortal` mỗi giây.
  - Bổ sung `VideoWatchProgressPill` (`data-testid="video-auto-status-pill"`) & giữ nguyên `data-testid="youtube-player-host"`, `autoCompleteBanner`, Tin nhắn riêng từ Thầy, Infographic 200%, Thẻ lật 3D & Quay lại Phòng Lý thuyết.
- **Chế Độ Siêu Mượt 60fps & Tối Ưu Danh Sách Chương (`web/src/index.css`, `web/src/components/StudentPortal.tsx`)**:
  - Thêm `.video-focus-smooth` (vô hiệu hóa `backdrop-filter` & animation nền nặng xung quanh khung phát video khi bật), `.video-stage-isolated` (`contain: layout paint`), và `.chapter-list-cv` (`content-visibility: auto; contain-intrinsic-size: 0 72px`) cho sidebar danh mục bài giảng.
  - Mặc định bật `smoothVideoMode = true` trong phòng học kèm nút chuyển nhanh **`⚡ Siêu mượt 60fps: Bật / Tắt`** dưới khung video.
- **Tổng kiểm thử & Hoàn tất Dự án v76.0–v78.0**: `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v77.0 — Plan 02: Giao Diện Nhắn Tin Riêng 2 Chiều (Giáo Viên ↔ Học Sinh) & Upload Đa Tệp Trên Diễn Đàn (Khay Chờ Xác Nhận, Tự Xóa 10 Ngày) — 2026-12-27
- **Thành phần Khay chọn tệp & Danh sách tệp dùng chung (`web/src/components/ui/FileAttachmentStager.tsx`)**:
  - Tạo `FileAttachmentStager` (`scope: 'dm' | 'forum'`, tối đa 3 tệp/lần, tối đa `1.5 MB`/tệp, chặn đuôi nguy hiểm, hỗ trợ kéo-thả & tự động gợi ý `+ Link Google Drive` khi vượt 1.5 MB) với **Khay chờ xác nhận trước khi bấm Gửi** (icon phân loại màu PDF/Word/Excel/PPT/ZIP/Ảnh, dung lượng, nhãn `Chờ xác nhận gửi`, nút `×` xóa).
  - Tạo `uploadStagedAttachments` (`POST /api/attachments/upload`) và `AttachmentList` tải trực tiếp qua `/api/attachments/:id` hoặc mở `drive_url` kèm nhãn lưu `10 ngày`.
- **Tab `Nhắn tin riêng` cho Giáo viên (`web/src/components/AdminDashboard.tsx`)**:
  - Thêm tab `Nhắn tin riêng` (`dm`, gradient `from-indigo-600 to-violet-600` + badge đếm tổng `unread_count`) với công tắc 2 chế độ: **`Chat 1-1 từng học sinh`** và **`Chọn nhiều HS / Gửi cả lớp`** (tìm theo tên/mã HS, lọc lớp, `Chọn tất cả lớp đang lọc` / `Bỏ chọn`).
  - Khung chat 2 chiều (`GET /api/admin/dm/messages`), xóa tin (`POST /api/admin/dm/delete`), `AttachmentList`, ghi chú lưu 10 ngày, tích hợp `FileAttachmentStager` + nút `Xác nhận & Gửi` (`POST /api/admin/dm/send`).
- **Tin nhắn riêng từ Thầy phía Học sinh (`web/src/components/StudentPortal.tsx`)**:
  - Bổ sung nút nổi bật **`Tin nhắn riêng từ Thầy`** kèm badge số tin chưa đọc (`GET /api/student/dm/messages?summary=1`) ở thanh công cụ đầu trang & cột `Tiện ích nhanh cho em`.
  - Modal hội thoại 2 chiều (`GET /api/student/dm/messages`, tự động đánh dấu đã đọc), `AttachmentList` tải tệp Thầy gửi, ghi chú lưu 10 ngày và khung trả lời tích hợp `FileAttachmentStager` + nút `Xác nhận & Gửi` (`POST /api/student/dm/send`), bảo toàn 100% `YT.Player`, Infographic 200% & Thẻ lật 3D.
- **Diễn đàn hỗ trợ Upload Đa Tệp (`web/src/components/ForumView.tsx`)**:
  - Tích hợp `FileAttachmentStager` (`scope: 'forum'`) vào cả **Form đăng bài mới** (`POST /api/forum/posts`) và **Khung bình luận từng bài viết** (`POST /api/forum/posts/:id/comments`) cho cả Học sinh & Giáo viên; hiển thị `AttachmentList` cho bài viết & bình luận kèm ghi chú lưu 10 ngày, bảo toàn 100% ảnh lớn, Lightbox, Ghim bài & Hashtag (`forumUpgradeTested`).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v76.0 — Plan 01: Backend D1 Nhắn Tin Riêng 2 Chiều (Giáo Viên ↔ Học Sinh) & Hệ Thống Tệp Đính Kèm Đa Định Dạng (Tự Xóa Sau 10 Ngày) — 2026-12-27
- **Migration D1 `0054_direct_messages_and_attachments_v76.sql` (`--local` & `--remote`)**:
  - Tạo bảng `file_attachments` (`scope` `forum`/`dm`, `student_id`, `owner_role`/`owner_id`, `file_name`, `mime_type`, `file_size`, `data_base64`, `drive_url`, `expires_at`) & bảng `direct_messages` (nhắn tin riêng 2 chiều kèm `attachment_ids_json`, `read_by_student`, `read_by_admin`, `expires_at`) cùng các chỉ mục truy vấn tối ưu.
  - Bổ sung cột `attachment_ids_json` cho `forum_posts` và `forum_comments` (tương thích ngược 100%).
- **API Tệp Đính Kèm Bảo Mật & Tự Động Dọn Sau 10 Ngày (`web/worker/index.mjs`)**:
  - `validateAttachmentInput` & `purgeExpiredAttachmentsAndDms(db)` (tích hợp cả `scheduled` cron): cho phép PDF, Word, Excel, PowerPoint, Ảnh, Văn bản, Nén (tối đa `1.5 MB` / `1,572,864 bytes` decoded base64) hoặc liên kết Google Drive hợp lệ (`https://drive.google.com/` / `https://docs.google.com/`); chặn tuyệt đối đuôi & MIME nguy hiểm (`.exe`, `.html`, `.svg`, `.js`, `.bat`, `.ps1`, v.v.).
  - `POST /api/attachments/upload` (yêu cầu đăng nhập `requireForumActor` + kiểm tra CSRF, TTL `+10 days`) và `GET /api/attachments/:id` (cô lập quyền truy cập `dm` trả `403` cho học sinh khác, hỗ trợ tệp gửi hàng loạt, trả nhị phân kèm `Content-Disposition: attachment` + `X-Content-Type-Options: nosniff` + `Cache-Control: private, no-store` hoặc `302` redirect với `drive_url`).
- **API Nhắn Tin Riêng 2 Chiều & Đa Tệp Diễn Đàn (`web/worker/index.mjs`)**:
  - Admin: `GET /api/admin/dm/threads`, `GET /api/admin/dm/messages?studentId=...`, `POST /api/admin/dm/send` (hỗ trợ cả 1-1 `studentId` và gửi hàng loạt `studentIds` tối đa 100 HS/lần, tối đa 3 tệp), `POST /api/admin/dm/delete`.
  - Học sinh: `GET /api/student/dm/messages` (hỗ trợ `?summary=1`), `POST /api/student/dm/send` (kèm kiểm tra quyền sở hữu tệp DM).
  - Diễn đàn: mở rộng `GET /api/forum/posts`, `POST /api/forum/posts` & `POST /api/forum/posts/:id/comments` hỗ trợ tối đa 3 `attachmentIds` & hydrate `attachments`.
- **Kiểm thử & Triển khai**: Bổ sung 3 unit test bảo mật mới trong `web/tests/worker.test.mjs` — `npm run check` PASS (**18/18** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v75.0 — Vibrant Gradient Studio (Plan 03): Đồng Bộ Màu Chuyển Sắc Rực Rỡ Cho Trò Chơi, MathVerse, Diễn Đàn & Quản Trị Giáo Viên — Hoàn Tất v73.0–v75.0 — 2026-12-25
- **Tab Trò chơi 3D RPG (`web/src/components/GameView.tsx`)**:
  - 3 Tab phụ sáng 3 màu gradient riêng biệt (`Chiến dịch 4 Chặng` Amber→Orange, `Bảng Xếp Hạng` Yellow→Amber, `Đổi Khung Avatar` Violet→Pink); bộ chọn Khối lớp (`Toán 6–9`) đồng bộ 4 màu chuyển sắc khớp 100% Trang chủ & Tab Học sinh.
  - Cửa hàng RPG, Nhiệm vụ, Điểm danh 7 ngày, Thử thách nhanh & BXH nâng cấp viền màu đậm, dải nhấn `h-1.5` theo độ hiếm RPG & nút `.btn-vibrant-*` trên thân thẻ `.editorial-card` trắng đặc, giữ nguyên Navy Arena 4 Ải & Top HUD (`vioEduGameTested`).
- **Tab MathVerse 3D (`web/src/components/MathVerseView.tsx`)**:
  - Banner đầu trang & CTA cuối trang chuyển sang Gradient Vũ trụ Cyan–Indigo–Violet sâu rực rỡ với nút `.btn-vibrant-cosmic` / `.btn-vibrant-amber` tới `https://dttung210.github.io/tungmathverse/`.
  - Carousel ảnh minh họa (3 ảnh tự chuyển `3800ms`) có viền cyan & dot active gradient; 4 thẻ điểm nổi bật & 3 bước trải nghiệm tô 4 bộ màu gradient riêng (Cyan, Violet, Amber, Emerald).
- **Tab Diễn đàn Cộng đồng (`web/src/components/ForumView.tsx`)**:
  - Banner đầu trang Gradient Hồng San Hô – Cam Đào rực rỡ; Sidebar lọc Khối lớp dùng đúng màu định danh Toán 6–9; chip Hashtag luân phiên 5 bảng màu tươi sáng; bài Ghim nổi bật viền Hổ phách + huy hiệu Vàng Kim, nút gửi bài & bình luận `.btn-vibrant-rose`; bảo toàn 100% Forum Pro & Lightbox (`forumUpgradeTested`).
- **Tab Quản trị Giáo viên (`web/src/components/AdminDashboard.tsx`)**:
  - Banner Console Header Gradient Lục Bảo – Xanh Hoàng Gia; 4 thẻ KPI 4 màu rực rỡ (Sky, Emerald, Violet, Amber) với dải nhấn `h-1.5` & icon badge gradient; thanh tab quản trị nằm ngang mỗi tab sáng 1 màu gradient riêng biệt khi active; giữ nguyên thẻ Video chuẩn Ảnh 2 (`hqdefault.jpg`), `AdminVideoWatchersCard` & `AdminLoginHistoryCard`.
- **Tổng kiểm thử & Hoàn tất Vibrant Gradient Studio (v73.0–v75.0)**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v74.0 — Vibrant Gradient Studio (Plan 02): Cổng Học Sinh Ngọc Lam–Xanh Biển 4 Màu Khối & Phòng Lý Thuyết Tím–Hồng Ngọc — 2026-12-25
- **Cổng Học sinh rực rỡ (`web/src/components/StudentPortal.tsx`)**:
  - **Banner đầu trang & Mục tiêu ngày**: Nâng cấp sang Gradient Ngọc Lam – Xanh Biển sâu (`from-cyan-700 via-teal-700 to-sky-800 dark:from-cyan-950 dark:via-teal-950 dark:to-sky-950`) với badge rực rỡ cho Mục tiêu ngày, XP & Kim cương và nút Đấu trường `.btn-vibrant-amber`.
  - **Thanh lọc & 4 Thẻ Khóa học Toán 6–9 đồng bộ màu Trang chủ**: Thanh lọc viền cyan với nút active gradient Ngọc Lam–Lục Bảo; 4 khối lớp đồng bộ cả ảnh bìa KaTeX, viền thẻ, thanh tiến độ và nút `Vào học ngay` theo 4 dải màu (Lớp 6 Sky–Blue `.btn-vibrant-sky`, Lớp 7 Emerald–Teal `.btn-vibrant-emerald`, Lớp 8 Amber–Orange `.btn-vibrant-amber`, Lớp 9 Violet–Pink `.btn-vibrant-violet`), khóa Nâng cao gắn huy hiệu Vàng Kim.
  - **Classroom 4-Tab Sidebar**: 4 tab chế độ học sáng 4 gradient riêng (`Danh mục` Sky→Blue, `Infographic` Violet→Pink, `Thẻ lật 3D` Amber→Orange, `Tóm tắt` Emerald→Teal), bảo toàn 100% `YT.Player` auto-complete, Infographic 200% & Thẻ lật 3D.
- **Phòng Lý thuyết rực rỡ (`web/src/components/TheoryLabView.tsx`)**:
  - **Banner Tím Chàm – Hồng Ngọc & Hướng dẫn 4 bước**: Chuyển tiêu đề sang gradient `from-violet-700 via-purple-700 to-fuchsia-700` kèm nút **Hướng dẫn học tập 4 bước** `.btn-vibrant-amber` và modal 4 bước đa sắc.
  - **Bộ chọn 5 Khối lớp & Lưới 2 cột Thẻ Chương**: 5 khối sáng 5 màu gradient định danh (`Toán 6` Sky, `Toán 7` Emerald, `Toán 8` Amber, `Toán 9` Violet, `Ôn thi vào 10` Rose); từng thẻ chương trắng đặc `.editorial-card` có dải nhấn gradient `h-1.5` trên cùng + viền màu đậm + badge & nút CTA gradient theo trạng thái (`Đạt ≥ 80%` Emerald, `Cần ôn 50–79%` Amber, `Hổng < 50%` Rose, `Chưa kiểm tra` khớp đúng màu khối đang chọn).
  - **Làm bài & Báo cáo 3 màu**: Đồng bộ nút chuyển câu `.btn-vibrant-violet`, nộp bài `.btn-vibrant-emerald`, xem lại Video bài hổng/cần ôn `.btn-vibrant-rose`/`.btn-vibrant-amber` và Video đề xuất `.btn-vibrant-sky`.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v73.0 — Vibrant Gradient Studio (Plan 01): Hệ Thống 5 Dải Màu Chuyển Sắc, 6 Nút Gradient, Header Đa Sắc Theo Tab & Trang Chủ 5 Vùng Rực Rỡ — 2026-12-25
- **Hệ thống Dải Nền & Nút Chuyển Sắc Rực Rỡ (`web/src/index.css`)**:
  - Bổ sung 5 dải nền full-bleed hỗ trợ đầy đủ Light & Dark Mode: `.band-hero-vibrant`, `.band-sky-indigo`, `.band-mint-emerald`, `.band-amber-rose`, `.band-cosmic-cta` (bảo toàn 100% các lớp `.band-white`/`.band-slate`/`.band-navy`/`.editorial-card`).
  - Bổ sung 6 nút bấm chuyển sắc chữ trắng đổ bóng màu mượt mà kèm hỗ trợ `prefers-reduced-motion`: `.btn-vibrant-sky`, `.btn-vibrant-emerald`, `.btn-vibrant-violet`, `.btn-vibrant-amber`, `.btn-vibrant-rose`, `.btn-vibrant-cosmic`, cùng dải viền đa sắc `2px` `.header-rainbow-bar`.
- **Header Đa Sắc Theo Từng Tab (`web/src/App.tsx`)**:
  - Mỗi tab khi active phát sáng đúng màu gradient đặc trưng trên cả desktop nav lẫn mobile dock (`Trang chủ` sky→indigo, `Học sinh` cyan→emerald, `Lý thuyết` violet→pink, `Trò chơi` amber→orange, `Diễn đàn` rose→orange, `Khám phá/MathVerse` cyan→indigo, `Giáo viên` emerald→blue) cùng dải viền đa sắc `2px` chạy dưới đáy Sticky Header, giữ 0px cắt chữ ở `1280px` & 0 tràn ngang `390px`.
- **Trang Chủ 5 Vùng Chuyển Sắc Rực Rỡ (`web/src/components/HomeLanding.tsx`)**:
  - **Vùng 1 (`.band-hero-vibrant`)**: Giữ `<h1>` (`text-foreground dark:text-white`), nút CTA `.btn-vibrant-sky`, 4 thẻ chỉ số định danh 4 màu (Sky / Emerald / Amber / Violet).
  - **Vùng 2 (`.band-sky-indigo`)**: 3 thẻ `.editorial-card` viền màu đậm + dải nhấn gradient trên đầu + 3 nút CTA gradient riêng từng phòng (`.btn-vibrant-sky`, `.btn-vibrant-amber`, `.btn-vibrant-violet`).
  - **Vùng 3 (`.band-mint-emerald`)**: Bộ chọn `Toán 6–9` sáng 4 màu gradient định danh (`text-white font-extrabold`), 2 thẻ KaTeX & Thẻ lật 3D viền teal/violet có header tint chuyển sắc (giữ mặc định Toán 9 KaTeX & `aria-label="Chạm để lật thử thẻ lý thuyết"`).
  - **Vùng 4 (`.band-amber-rose`)**: 4 nút chọn khối lớp sáng 4 gradient riêng, thẻ chi tiết lộ trình khớp màu viền & nút CTA theo đúng khối đang chọn.
  - **Vùng 5 (`.band-cosmic-cta`)**: Nền Vũ trụ chuyển sắc, nút CTA `.btn-vibrant-amber` nổi bật & 3 thẻ bước 3 icon badge màu.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v72.0 — Plan 04: Đồng Bộ Editorial Contrast Studio Cho Tab Trò Chơi, MathVerse, Diễn Đàn & Quản Trị Giáo Viên — Hoàn Tất Big Update v69.0–v72.0 — 2026-12-25
- **Tab Trò chơi 3D RPG (`web/src/components/GameView.tsx`)**:
  - Giữ nguyên khí chất Navy Arena đậm sắc nét cho Top Command HUD, Chiến trường Chương 4 Ải Liên Hoàn (3 Cấp độ, 3 Hệ Anh Hùng RPG, Bản đồ 3D, 3 Mạng, Xếp hạng 1 lần/cấp) & Bục Vinh Quang Top 1–2–3.
  - Đồng bộ toàn bộ vỏ phân vùng bên ngoài sang `.editorial-card` trắng đặc sắc nét: thanh điều hướng tab phụ & bộ chọn Khối lớp (`Toán 6–9`) dùng nút active tương phản tuyệt đối (`bg-slate-900 text-white dark:bg-primary dark:text-slate-950 font-bold shadow-sm`), cột chọn Chương, Điểm danh 7 ngày & Nhiệm vụ, thanh Thử thách nhanh theo chương, bảng BXH Hạng 4+ và Cửa hàng đổi thưởng / Huy hiệu dùng `.editorial-card` với CTA đồng bộ `editorial-btn-primary`.
- **Tab MathVerse 3D (`web/src/components/MathVerseView.tsx`)**:
  - Nâng cấp khối mở đầu sang Header Navy đậm sắc nét, giữ nguyên liên kết `https://dttung210.github.io/tungmathverse/` nổi bật với `editorial-btn-primary`.
  - Đóng khung Carousel ảnh minh họa tự chuyển động (3 ảnh + auto-play + pause on hover + thumbnails), lưới 4 thẻ điểm nổi bật (dải nhấn mảnh `h-1.5` trên cùng) và Hướng dẫn 3 bước trong `.editorial-card` trắng đặc, kết thúc bằng khối CTA Navy đậm.
- **Tab Diễn đàn Cộng đồng (`web/src/components/ForumView.tsx`)**:
  - Chuyển đầu trang sang Header Navy đậm kèm nút `Đăng câu hỏi mới` (`editorial-btn-primary`), bỏ hoàn toàn nền pastel loang lổ; chuyển Sidebar lọc lớp & Hashtag, Form đăng bài, bài ghim (`📌 Đã ghim bởi Thầy Tùng`), từng thẻ bài viết & bình luận sang `.editorial-card` trắng đặc với nút lọc active tương phản cao (`bg-slate-900 text-white dark:bg-primary dark:text-slate-950`). Giữ nguyên 100% Ghim bài, Hashtag, ảnh lớn & Lightbox Zoom/Pan/Download.
- **Tab Quản trị Giáo viên (`web/src/components/AdminDashboard.tsx`)**:
  - Nâng cấp theo phong cách Stripe Dashboard Editorial: Header Navy đậm + 4 thẻ KPI `.editorial-card`, thay thanh tab dọc bằng thanh tab quản trị nằm ngang trong `.editorial-card` (`p-2`, nút active `bg-slate-900 text-white dark:bg-primary dark:text-slate-950`) mở rộng 100% chiều ngang cho nội dung bên dưới.
  - Chuẩn hóa toàn bộ khu vực Quản lý Khóa học/Video (giữ nguyên thẻ Video chuẩn Ảnh 2), Hộp thư, Quản lý Học sinh (giữ nguyên `AdminVideoWatchersCard` & `AdminLoginHistoryCard`), Sao lưu D1 & Hệ thống sang `.editorial-card` trắng đặc và nút CTA `editorial-btn-primary`.
- **Tổng kiểm thử & Hoàn tất Big Update Editorial Contrast Studio (v69.0–v72.0)**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`, giảm CSS từ 525 kB xuống 338 kB), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v71.0 — Plan 03: Tái Thiết Kế Cổng Học Sinh & Phòng Chẩn Đoán Lý Thuyết Chuẩn Editorial Contrast Studio — 2026-12-25
- **Cổng Học sinh (`web/src/components/StudentPortal.tsx`)**:
  - **Khối chào & Mục tiêu ngày**: Đặt trên bề mặt Navy đậm sắc nét (`bg-slate-900 dark:bg-slate-950 text-white border border-slate-700/80 rounded-2xl shadow-md`), tách biệt rõ với thanh Sticky Header và không lặp tiêu đề khóa học trong subtitle.
  - **Thanh lọc & tìm kiếm**: Bọc trong `.editorial-card` trắng đặc (`p-3 sm:p-4`) với nút lọc đang chọn tương phản cao (`bg-slate-900 text-white dark:bg-primary dark:text-slate-950 font-bold shadow-sm`).
  - **Lưới thẻ Khóa học & Chi tiết bài giảng**: Toàn bộ thẻ dùng `.editorial-card` trắng đặc (`overflow-hidden`), giữ 4 tông màu học thuật trầm dịu phân biệt Lớp 6–9 ở riêng ảnh bìa công thức KaTeX và đồng bộ toàn bộ nút `Vào học ngay` về 1 màu nhấn chính `editorial-btn-primary`. Màn hình Video Player + Sidebar + 4 tab chế độ học (`Danh mục bài giảng`, `Infographic`, `Thẻ lật 3D`, `Tóm tắt`) bỏ hoàn toàn nền pastel, giữ nguyên 100% logic `YT.Player` tự động ghi nhận học xong, Infographic 200% & Thẻ lật 3D.
- **Phòng Chẩn đoán Lý thuyết (`web/src/components/TheoryLabView.tsx`)**:
  - **Tiêu đề & Hướng dẫn học tập 4 bước**: Chuyển khối tiêu đề sang Navy đậm sắc nét (`bg-slate-900 dark:bg-slate-950 text-white`), giữ nút & modal Hướng dẫn học tập 4 bước nổi bật chuẩn Editorial Contrast Studio.
  - **Bộ chọn khối lớp & Lưới thẻ Chương 2 cột 3 tầng**: Bộ chọn khối (`Toán 6–9 / Ôn thi vào 10`) và số câu đặt trong `.editorial-card` với nút active `bg-slate-900 text-white dark:bg-primary dark:text-slate-950`. Loại bỏ hoàn toàn nền tím pastel; dùng lưới 2 cột `grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5`, mỗi thẻ là `.editorial-card` trắng đặc 3 tầng (số thứ tự + badge trạng thái + số câu/video → tiêu đề + thanh tiến độ 3 màu → nút CTA đồng bộ `editorial-btn-primary`, 0 đè chữ/nút).
  - **Màn hình Làm bài & Báo cáo 3 màu**: Focus Quiz Studio KaTeX, bảng câu hỏi sticky, báo cáo lỗ hổng 3 màu (`Đạt ≥ 80%` / `Cần ôn 50–79%` / `Hổng < 50%` + nút mở Video đúng bài học), đề xuất Video & Thẻ lật 3D nâng cấp đồng bộ sang `.editorial-card` trắng đặc sắc nét.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v70.0 — Plan 02: Trang Chủ Editorial 5 Dải Nền Xen Kẽ (.band-white / .band-slate / .band-navy), Try-It Lab Tương Phản Cao & Lộ Trình 4 Khối — 2026-12-25
- **Trang chủ 5 Vùng Full-Bleed Xen Kẽ (`web/src/components/HomeLanding.tsx`)**:
  - **Vùng 1 — Hero Banner (`.band-white`)**: Bố cục 2 cột thoáng rộng với `<h1>` tương phản chuẩn (`text-foreground dark:text-white`), nút CTA chính `editorial-btn-primary`, lưới 4 chỉ số nổi khối `.editorial-card` và khung ảnh 3D Học viện 16:9 sắc nét.
  - **Vùng 2 — 3 Không gian Học tập 3D (`.band-slate`)**: 3 thẻ trắng đặc `.editorial-card` (`overflow-hidden`) nổi bật trên nền Xám-Xanh, mỗi thẻ có dải viền nhấn mảnh `h-1.5` trên cùng (`sky-600` / `amber-500` / `violet-600`) nhưng đồng bộ cả 3 nút CTA về 1 màu nhấn chính `editorial-btn-primary`.
  - **Vùng 3 — Góc Học thử 1 chạm Try-It Lab (`.band-white`)**: Khắc phục triệt để lỗi mất chữ trắng-trên-trắng ở bộ chọn `Toán 6–9` & tab chế độ bằng nút active `bg-slate-900 text-white dark:bg-primary dark:text-slate-950 font-extrabold`; loại bỏ nền pastel mờ, chuyển cả 2 thẻ Trắc nghiệm KaTeX & Thẻ lật 3D sang `.editorial-card` trắng đặc có thanh tiêu đề đầu thẻ `bg-slate-50 dark:bg-slate-800/70 border-b` sắc nét (giữ mặc định Toán 9 KaTeX & `aria-label="Chạm để lật thử thẻ lý thuyết"`).
  - **Vùng 4 — Lộ trình 4 Khối Toán 6–9 KNTT (`.band-slate`)**: Bộ chọn 4 khối lớp tương phản cao (`bg-slate-900 text-white dark:bg-primary dark:text-slate-950`) kết hợp thẻ chi tiết `.editorial-card` trắng đặc có header bar & CTA `editorial-btn-primary`.
  - **Vùng 5 — Khối CTA cuối trang (`.band-navy`)**: Dải nền Navy đậm full-bleed tạo điểm chốt sang trọng với chữ trắng sắc nét, nút CTA tương phản cao & 3 thẻ bước tham gia lớp học.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v69.0 — Plan 01: Editorial Contrast Studio 3-Layer Design System, Full-width Sticky Header & 3 Disciplined Palettes — 2026-12-25
- **Hệ thống Thiết kế 3 Tầng Editorial Contrast Studio (`web/src/index.css`, `web/src/components/ui/nexus-primitives.tsx`)**:
  - Thiết lập 3 gói màu kỷ luật chuẩn 60–30–10 với tương phản cao cho cả Sáng & Tối: `ocean` (mặc định: Navy `#0F172A` + Sky-Cyan `#0284C7`, kèm bí danh `teal`), `royal` (`#1D4ED8`, kèm bí danh `blue`) và `emerald` (`#0F766E`), đảm bảo 0 lỗi nút trắng-trên-trắng.
  - Bổ sung bộ token 3 tầng nền `--band-white` / `--band-slate` / `--band-navy` cùng các lớp dùng lại `.band-white`, `.band-slate`, `.band-navy`, `.editorial-card`, `.editorial-btn-primary`, `.editorial-header`; nâng cấp `.nexus-glass`/`.zone-*` và các thành phần `MagicGlassCard`, `VisionTabBanner`, `GlowPillButton` sang bề mặt rắn sắc nét (`border-[1.5px] border-slate-300/90 bg-white dark:border-slate-700 dark:bg-[#162032]`) kèm viền nhấn trên cùng kỷ luật, bảo toàn `w-full` và `@media (prefers-reduced-motion: reduce)` + KaTeX.
- **Header Dính Toàn Chiều Rộng & 3 Gói Màu Kỷ Luật (`web/src/App.tsx`)**:
  - Thay thế thanh pill nổi bằng Full-width Sticky Header (`sticky top-0 z-40 w-full border-b-[1.5px] bg-white/95 dark:bg-[#0B1120]/95`, nội dung `h-16 max-w-[1320px]`), không còn che nội dung; thống nhất 1 màu nhấn `bg-primary text-primary-foreground` cho toàn bộ tab đang hoạt động và menu `Khám phá`.
  - Chuẩn hóa `PaletteId = 'ocean' | 'royal' | 'emerald'` với `normalizePalette()` ánh xạ mượt giá trị cũ (`blue -> royal`, `emerald -> emerald`, còn lại -> `ocean`), giữ gọn các nút `Cài App`, `Gói màu`, `Sáng/Tối`, mobile dock 0 tràn ngang (`390×844`) và `<main>` toàn chiều rộng cho Trang chủ.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v68.0 — Đồng Bộ Thẻ Video Chuẩn Ảnh 2 Cho Toán Nâng Cao & Toàn Hệ Thống + Chế Độ 3 Mạng Cho Cả 4 Ải Game — 2026-12-25
- **Đồng bộ thẻ Video chuẩn Ảnh 2 (không cắt nút) trên Toán nâng cao & Toàn bộ trang Quản trị (`web/src/components/AdminCourseTracksPanel.tsx`, `web/src/components/AdminDashboard.tsx`)**:
  - Chuẩn hóa mọi thẻ video trong `AdminCourseTracksPanel.tsx` (Toán nâng cao / Lộ trình theo chuyên đề) và `renderVideoRow` trong `AdminDashboard.tsx` sang bố cục 2 phần `flex-col gap-3 sm:flex-row sm:items-start` với `overflow-hidden`: ảnh thu nhỏ 16:9 YouTube `hqdefault.jpg` (`w-36 sm:w-40 aspect-video shrink-0 rounded-xl`, hoặc khung Google Drive kèm nút Play khi rê chuột) ở bên trái và khối 3 dòng bên phải (`min-w-0 flex-1 space-y-2`).
  - Dòng 1: tiêu đề đậm `break-words` + huy hiệu `YouTube`/`Drive` + trạng thái `Xuất bản`/`Đang ẩn` (kèm lượt thích & bình luận trên bảng quản trị tổng); Dòng 2: đường dẫn breadcrumb màu teal/cyan rõ ràng; Dòng 3: `flex-wrap` gồm link rút gọn + đầy đủ nút thao tác (`Mở link`, `Chép`, `Xem thử`, `Đổi link` / `Sửa / Đổi link`, `Ẩn`/`Hiện`/`Xuất bản`, `Xóa`) đảm bảo 0 nút bị cắt xén trên mọi kích thước màn hình.
  - Gia cố các hàng tiêu đề chương & chủ đề với `flex-wrap`, `min-w-0`, `break-words` và `overflow-hidden`.
- **Chế độ 3 mạng (3-Lives Mode) xuyên suốt cả 4 Ải Game (`web/src/components/GameCampaignPlayer.tsx`)**:
  - Hiển thị nổi bật thanh Tim `campaign-hearts-hud` (`❤️`/`🖤` + `hearts/maxHearts`, nhấp nháy đỏ cảnh báo khi còn `<= 1` tim) ngay trên Top HUD ở cả 4 Ải (`stageNum` 1–4; Hiệp Sĩ có nội tại 4 tim, mặc định 3 tim), đồng bộ với `<GameStage3DCanvas />`.
  - **Ải 1 (Nối cặp)**: sai khi không còn Khiên sẽ trừ `-10 điểm`, reset Combo và mất 1 tim (`-1 ❤️`); nếu có Khiên (`shieldCharges > 0`) sẽ đỡ lỗi và bảo vệ tim; hết tim (`nextHearts === 0`) lập tức kích hoạt sự kiện `defeat` (`Hết 3 mạng!`) và kết thúc ải với `passed: false`.
  - **Cả 4 Ải (Câu hỏi trắc nghiệm / Đúng-Sai)**: trả lời sai sẽ tiêu hao 1 Khiên nếu có (`🛡️ Khiên Bảo Vệ đã đỡ đòn giúp em!`), ngược lại mất 1 tim và không cho chọn lại câu sai; khi `nextHearts === 0` kết thúc ngay ải (`shouldFinishNow = true`) và `finishStage` luôn ép `passed = false` nếu `finalHearts <= 0` (kể cả khi `timeUp`).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v67.0 — Plan Nhỏ 4: Tái Cấu Trúc Mạnh Mẽ Tab Game 2 Cột Thông Minh — Hoàn Tất Master Plan v64–v67 — 2026-12-25
- **Tái cấu trúc Tab Game Thành Đấu Trường Chỉ Huy 2 Cột Thông Minh (`web/src/components/GameView.tsx`)**:
  - **Top Command HUD 1 dòng gọn sắc nét**: Avatar lấp lánh (`avatar_frame`) + Tên + huy hiệu `LV. X` + thanh tiến độ XP bên trái; 3 pill chỉ số phát sáng neon (`🏆 Điểm BXH`, `⚡ XP`, `💎 Kim cương`), thanh chuyển 3 tab (`🗺️ Chiến dịch 4 Chặng`, `🏆 Bảng Xếp Hạng`, `💎 Đổi Khung Avatar`) và nút tiện ích bên phải.
  - **Đấu trường Chiến dịch 2 Cột (`lg:grid-cols-12`)**:
    - **Cột trái cố định (`lg:sticky lg:top-24 lg:col-span-4 xl:col-span-3`)**: Thanh chọn Chương gọn đẹp kèm bộ chọn khối `Toán 6–9`, thanh tiến độ `X/4`, huy hiệu/vương miện, ngăn kéo thu gọn **`🎁 Điểm danh 7 ngày & Nhiệm vụ hôm nay`** (mặc định thu gọn, có chấm sáng báo phần thưởng chưa nhận) và thẻ Giải đấu Tuần `x1.5 💎`.
    - **Cột phải trung tâm (`lg:col-span-8 xl:col-span-9`)**: Đầu trang Chương + **3 Thẻ Cấp Độ Neon** (`Tân Binh x1`, `Cao Thủ x1.5`, `Huyền Thoại x2.5 + 👑`), **dải chọn 3 Hệ Anh Hùng RPG 1 dòng** đặt ngay trên **Bản đồ 3D `<GameSagaMap3D />`** (đổi Anh Hùng cập nhật 3D ngay lập tức), **lưới 2×2 4 Thẻ Ải RPG thống nhất** (`🌉 Cầu Pha Lê Tri Thức`, `⚡ Hành Lang Chớp Nhoáng`, `🗼 Tháp Ánh Sáng Thử Thách`, `⚔️ Đấu Trường Trùm Cuối`) kèm trạng thái lượt BXH, huy hiệu Anh Hùng & nút 3D `Vào Ải`, và thanh **Thử thách nhanh Chương** (`Chinh phục ngay • Tính XP` / `Chơi lại luyện tập`).
  - Bảo toàn trọn vẹn tab BXH Podium Top 1–2–3, Kho Báu `Đổi Khung Avatar`, mọi modal & 0 tràn ngang mobile (`overflow-x-clip`).
- **Tổng kiểm thử & Hoàn tất Master Plan v64–v67**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v66.0 — Plan Nhỏ 3: Đổi Tên Đồng Bộ 4 Game Gắn Anh Hùng Xuyên Suốt & Nâng Cấp Chặng 2 Hành Lang Chớp Nhoáng Nhân Vật 3D Lướt Năng Lượng — 2026-12-25
- **Đổi tên đồng bộ 4 Game theo hành trình Anh Hùng RPG (`web/worker/index.mjs`, `web/src/components/game3d/rpgHero.ts`, `GameView.tsx`, `GameSagaMap3D.tsx`, `GameStage3DCanvas.tsx`, `GameCampaignPlayer.tsx`)**:
  - Chuẩn hóa xuyên suốt toàn hệ thống (API Worker, hội thoại RPG, thẻ 4 Ải, Bản đồ 3D `GameSagaMap3D`, huy hiệu Canvas 3D `{hero.icon} {hero.shortName} • {stageMeta.name}`, thanh tiến độ 4 chặng liền mạch):
    - Ải 1: **`🌉 Cầu Pha Lê Tri Thức`**
    - Ải 2: **`⚡ Hành Lang Chớp Nhoáng`**
    - Ải 3: **`🗼 Tháp Ánh Sáng Thử Thách`**
    - Ải 4: **`⚔️ Đấu Trường Trùm Cuối`**
  - Bổ sung `CAMPAIGN_STAGE_TITLES` (`stageTitle`) và cập nhật thông báo mở khóa tuần tự trong `/api/game/campaign/stage` mà vẫn bảo toàn 100% cấu trúc API & 15/15 unit test.
  - Bổ sung huy hiệu Anh Hùng đang tham chiến trên 4 thẻ Ải trong `GameView.tsx`, giữ trọn vẹn mọi nút `Vào Ải` & E2E selector.
- **Nâng cấp Chặng 2 `⚡ Hành Lang Chớp Nhoáng` — Nhân vật 3D Lướt Năng Lượng (`web/src/components/game3d/stage2Race3D.ts`)**:
  - Thay thế xe đua thông thường bằng `drawHeroEnergySurfer` hiển thị trực tiếp **Anh Hùng 3D RPG đã chọn** (`drawRpgHeroAvatar3D`) cưỡi phương tiện năng lượng riêng từng hệ kèm hạt tia năng lượng có giới hạn bộ nhớ:
    - **`⚔️ Hiệp Sĩ`** (`knight`): lướt **Ván Khiên Năng Lượng Vàng-Cyan** (`drawKnightShieldHoverboard`) với động cơ phản lực đôi.
    - **`🧙 Pháp Sư`** (`mage`): bay trên **Vòng Ma Pháp Tím-Cyan** (`drawMageArcaneCircleMount`) xoay kèm ký tự cổ ngữ phát sáng.
    - **`🏹 Thần Tốc`** (`ranger`): trượt trên **Cánh Gió / Ván Lướt Năng Lượng Lục Bảo** (`drawRangerWindSkisMount`) cùng dải khí động học neon.
  - Khi trả lời đúng (`correct`): Anh Hùng nhảy parabol mượt mà vượt chướng ngại laser 3D với bóng đổ động (`drawDynamicShadow`) thu phóng theo độ cao + vệt Nitro theo màu hệ; khi sai (`wrong`): hiệu ứng va chạm laser đỏ + tia lửa; giữ nguyên cổng chiến thắng `drawVictoryPortal3D` và đầy đủ bộ lọc an toàn `Number.isFinite` / kích thước > 0.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `vioEduGameTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v65.0 — Plan Nhỏ 2: Bộ 4 Ảnh Minh Họa 3D Mới & Xây Dựng Lại Trang Chủ Visual Showcase 4 Tầng — 2026-12-25
- **Bộ 4 Ảnh Minh Họa 3D Mới (`web/public/images/`)**:
  - Bổ sung 4 ảnh minh họa 3D chất lượng cao: `home-hero-academy-3d.jpg`, `home-classroom-3d.jpg`, `home-rpg-arena-3d.jpg`, và `home-theory-lab-3d.jpg`.
- **Xây dựng lại Trang chủ Visual Showcase 4 Tầng (`web/src/components/HomeLanding.tsx`)**:
  - **Tầng 1 — Hero Banner 2 cột**: Cột trái gồm tiêu đề `h1` sắc nét (`text-foreground dark:text-white`), mô tả giá trị cốt lõi, Cyber HUD 4 chỉ số (`4.134+ Câu hỏi SGK`, `350+ Hình SVG`, `4 Game 3D RPG`, `Xếp hạng 3 Cấp`) và 2 nút CTA 3D xúc giác (`Đăng nhập Học sinh`, `Khám phá ngay`); cột phải trình diễn ảnh 3D 16:9 `/images/home-hero-academy-3d.jpg` trong khung neon phát sáng cùng các pill thống kê nổi.
  - **Tầng 2 — Bộ sưu tập 3 Thẻ Visual Showcase 3D (`grid-cols-1 md:grid-cols-3 gap-5`)**: 3 thẻ ảnh 16:9 có hiệu ứng phóng to khi di chuột & viền neon giới thiệu **01 Phòng học Video & Infographic 3D** (`/images/home-classroom-3d.jpg`), **02 Đấu trường 4 Game 3D RPG** (`/images/home-rpg-arena-3d.jpg`), và **03 Phòng Chẩn đoán Lý thuyết** (`/images/home-theory-lab-3d.jpg`).
  - **Tầng 3 — Interactive Try-It Lab**: Giữ trọn vẹn phòng thử nghiệm Trắc nghiệm KaTeX + Infographic + Thẻ lật 3D (`aria-label="Chạm để lật thử thẻ lý thuyết"`), bảo toàn 100% E2E `homeVisualAuditOk`.
  - **Tầng 4 — Lộ trình 4 Khối lớp KNTT (Toán 6–9) & Final CTA**: Thoáng đẹp, tương phản cao Sáng/Tối, 0 tràn ngang (`overflow-x-clip`).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v64.0 — Plan Nhỏ 1: Tự Động Nhận Diện Học Xong Video YouTube + Nút & Modal Hướng Dẫn Học Tập Phòng Lý Thuyết — 2026-12-25
- **Tự động nhận diện học xong Video YouTube (`web/src/components/StudentPortal.tsx`)**:
  - Bổ sung bộ nạp singleton `loadYouTubeIframeApi()` (`https://www.youtube.com/iframe_api`) với timeout 6 giây + fallback mượt sang `<iframe>` chuẩn (`ytFallback`) khi tải API lỗi hoặc bị chặn mạng.
  - Gắn `window.YT.Player` cho video YouTube (`enablejsapi: 1`, `origin: window.location.origin`), theo dõi tiến độ mỗi 2 giây (`watchPct`), tự động gọi `markVideoAutoCompleted(videoId)` khi video kết thúc (`ENDED`, state `0`) hoặc đạt `>= 90%` thời lượng; chống gọi lặp bằng `Set` ref + `watchedIdsRef`, gửi `POST /api/student/progress` (`{ videoId, watched: true }`), hiển thị banner/toast chúc mừng 5 giây (`🎉 Chúc mừng! Hệ thống đã tự động ghi nhận em học xong video (+10 XP • +5 💎)`) và dọn sạch `destroy()` + `clearInterval` khi chuyển bài hoặc rời trang.
  - Hiển thị huy hiệu trạng thái (`✓ Đã hoàn thành (Tự động ghi nhận)` / `🔄 Tự động đánh dấu khi xem hết ({watchPct}%)`) ngay dưới khung video, đồng thời giữ nguyên nút đánh dấu thủ công cho video Drive và bảo toàn mọi E2E selector.
- **Nút & Modal Hướng dẫn học tập Phòng Lý thuyết (`web/src/components/TheoryLabView.tsx`)**:
  - Bổ sung nút nổi bật **`📖 Hướng dẫn học tập`** ngay tiêu đề Phòng Lý thuyết (`VisionTabBanner` `rightSlot`, tương thích desktop/mobile, sắc nét cả Light & Dark Mode).
  - Xây dựng **Modal Hướng dẫn học tập 4 Bước** phong cách **Gaming Arena Neon** (`role="dialog"`, `aria-modal="true"`, đóng bằng nút `×`, bấm nền ngoài, phím `Escape` hoặc nút CTA `Đã hiểu, bắt đầu học ngay!`, đồng thời tạm khóa phím tắt làm bài khi mở modal): Bước 1 (Chọn Lớp & Chương 20/25/30 câu), Bước 2 (Đề KaTeX + `🔍 Phóng to hình` + phím tắt `1–4`/`A–D`), Bước 3 (Bản đồ 3 màu 🟢 ≥80% / 🟡 50–79% / 🔴 <50%), Bước 4 (`▶ Xem ngay Video bài này` + Thẻ lật 3D + `+15 XP tiến bộ`).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v63.0 — Plan Nhỏ 4: MathVerse Cyber-Neon Portal, Tab Giáo Viên Command Center Neon & AppHeader + Nút 3D Neon Toàn Web — Hoàn Tất Master Plan v60–v63 — 2026-12-25
- **MathVerse Cyber-Neon Portal (`web/src/components/MathVerseView.tsx`)**:
  - Nâng cấp cổng không gian 3D sang phong cách **Cyber-Neon Portal** ngọc lục bảo (`dark:bg-[#070b14]/90`, `border-2 border-emerald-400/50`, `dark:shadow-[0_0_28px_rgba(16,185,129,0.22)]`), thẻ đánh giá Bento phát sáng emerald-cyan, 3 bước hướng dẫn & nút khởi chạy 3D xúc giác; bảo toàn 100% 3 ảnh minh họa, auto-carousel và đường dẫn `https://dttung210.github.io/tungmathverse/`.
- **Tab Giáo viên Command Center Neon (`web/src/components/AdminDashboard.tsx`, `web/src/components/AdminStudentTracking.tsx`)**:
  - Nâng cấp đầu trang Command Console, 4 thẻ KPI, thanh điều hướng trái, `AdminVideoWatchersCard`, `AdminLoginHistoryCard` và `AdminStudentActivityDialog` sang ngôn ngữ **Command Center Neon** (`dark:bg-[#070b14]/90`, viền phát sáng cyan/teal/emerald/amber/indigo) với tương phản Sáng/Tối sắc nét và `overflow-x-auto` chống tràn ngang trên mọi bảng.
- **AppHeader Gaming Arena Neon & Hệ thống Tiện ích 3D Neon Toàn Web (`web/src/App.tsx`, `web/src/index.css`)**:
  - Nâng cấp thanh điều hướng pill nổi & mobile bottom dock với viền neon cyan (`dark:bg-[#070b14]/90 dark:border-cyan-400/35 dark:shadow-[0_0_24px_rgba(34,211,238,0.16)]`), huy hiệu tab đang chọn phát sáng, 0px che chữ ở `1280px` (`navClipAudit`) và 0 tràn ngang trên mobile (`390×844`).
  - Bổ sung bộ lớp tái sử dụng `.neon-card-glow`, `.neon-btn-3d` cùng ánh sáng nền tỏa mềm `html.dark body` trong `index.css`, tôn trọng tuyệt đối `@media (prefers-reduced-motion: reduce)` và giữ nền Light Mode sáng rõ.
- **Tổng kiểm thử & Hoàn tất Master Plan v60–v63**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v62.0 — Plan Nhỏ 3: Xây Dựng Lại Tab Lý Thuyết Dạng Lộ Trình Chinh Phục Neon & Tab Diễn Đàn Cộng Đồng Cyber-Arena Neon — 2026-12-25
- **Tab Lý thuyết Lộ trình Chinh phục Neon (`web/src/components/TheoryLabView.tsx`)**:
  - Nâng cấp **Bảng Chỉ huy Tổng quan Thành thạo Cyber-Violet** (`dark:bg-[#070b14]/90 border-2 border-violet-500/60 shadow-[0_0_24px_rgba(139,92,246,0.2)]`), thanh năng lượng gradient phát sáng và bộ chọn khóa học/số câu đồng bộ Sáng/Tối.
  - Tái thiết kế danh sách Chương thành **Lộ trình Chinh phục Neon** với huy hiệu mốc số phát sáng (`01, 02...`), viền màu theo trạng thái thành thạo (emerald/amber/rose/violet), nút 3D xúc giác `Kiểm tra Lý thuyết ngay →` (`shadow-[0_3px_0_...] active:translate-y-[1px]`) và giữ nguyên khung flex chống dính chữ bên trong `MagicGlassCard`.
  - Nâng cấp **Phòng Chẩn đoán Tập trung 4 Tầng** (thẻ câu hỏi, lưới đáp án 2×2, bảng điều hướng 1–30, thẻ kết quả 3 mức độ & đề xuất Video/Thẻ lật 3D) theo ngôn ngữ Gaming Arena Neon trong khi giữ hình vẽ SVG trên nền giấy trắng tinh (`bg-white dark:bg-slate-50`).
- **Tab Diễn đàn Cộng đồng Cyber-Arena Neon (`web/src/components/ForumView.tsx`)**:
  - Nâng cấp đầu trang, thanh bên lọc chủ đề và trình soạn bài theo phong cách **Cyber-Arena Neon** (`dark:bg-[#070b14]/90`, `border-2 border-cyan-400/50`), chip Hashtag cyan-teal phát sáng và nút đăng bài/ghim bài/làm mới 3D xúc giác.
  - Nâng cấp bài ghim (`📌 Đã ghim bởi Thầy Tùng`) & bình luận ghim với viền vàng hổ phách phát sáng (`border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.22)]`), phản hồi của Giáo viên nổi bật với viền neon cyan-gold + huy hiệu phát sáng, giữ nguyên ảnh bài viết `max-h-[520px]`, Modal Zoom/Pan/Download Pro và `overflow-x-clip`.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `forumUpgradeTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v61.0 — Plan Nhỏ 2: Xây Dựng Lại Trang Chủ & Tab Học Sinh Phong Cách Gaming Arena Neon + Bảng Mục Tiêu Ngày & Chuỗi Streak Bùng Cháy — 2026-12-25
- **Trang chủ Gaming Arena Neon (`web/src/components/HomeLanding.tsx`)**:
  - Nâng cấp khung Hero Cyber-Grid với dải sáng neon đỉnh, góc cắt `CyberCorners`, huy hiệu Hero phát sáng, nút CTA 3D nổi xúc giác (`shadow-[0_4px_0_...] active:translate-y-[2px]`) và thanh Cyber HUD 4 chỉ số (`4.134+ Câu hỏi SGK`, `350+ Hình SVG`, `4 Game 3D RPG`, `Xếp hạng 3 Cấp độ`).
  - Tái thiết kế 4 Vùng Tính Năng Arena Neon (**01 Lớp học Cyber** `cyan-400`, **02 Phòng Lý thuyết Chẩn đoán** `violet-500`, **03 Đấu trường 4 Game 3D RPG** `amber-400`, **04 Vũ trụ MathVerse 3D** `emerald-400`) với viền neon phát sáng, góc `CyberCorners` và khung trưng bày obsidian tối sắc nét trong Dark Mode cùng độ tương phản WCAG cao trong Light Mode.
- **Tab Học sinh Gaming Arena Neon + Bảng Mục tiêu ngày & Chuỗi Streak (`web/src/components/StudentPortal.tsx`)**:
  - Bổ sung **Bảng Mục tiêu ngày & Chuỗi Streak bùng cháy** ngay đầu sảnh Lớp học (`bg-gradient-to-br from-slate-950 via-[#0b1224] to-slate-900`, viền neon cyan) gồm lời chào cá nhân hóa, thanh tiến độ tổng hợp (`Đã chinh phục X/Y bài • Z%`), huy hiệu `🔥 Mục tiêu hôm nay: Xem 1 Video + Vượt 1 Ải 3D` và 2 nút hành động 3D xúc giác **`▶ Tiếp tục bài đang học`** & **`⚔️ Vào Đấu trường 3D RPG`**.
  - Nâng cấp thẻ Lớp học với viền phát sáng neon khi di chuột (`hover:shadow-[0_0_24px_rgba(...)] hover:-translate-y-1`), thanh tiến độ neon, nút 3D `Vào học ngay →`, cùng khung phòng học Video 16:9 & thanh bên học tập đậm chất Gaming Arena Neon.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v60.0 — Plan Nhỏ 1: Tính Điểm Xếp Hạng 1 Lần Duy Nhất Cho Từng Ải × Cấp Độ (Tân Binh / Cao Thủ / Huyền Thoại) + 3 Thẻ Cấp Độ Gaming Arena Neon & BXH Podium Top 1–2–3 — 2026-12-25
- **D1 Migration & API Tính điểm Xếp hạng độc lập 3 Cấp độ (`web/migrations/0053_game_ranked_attempts_v60.sql`, `web/worker/index.mjs`, `web/tests/worker.test.mjs`)**:
  - Áp dụng đồng bộ `0053_game_ranked_attempts_v60.sql` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): tạo bảng `game_ranked_attempts` (`PRIMARY KEY (user_id, chapter_id, stage_num, tier)`), chỉ mục `idx_game_ranked_attempts_user` và thêm cột `ranked_score INTEGER NOT NULL DEFAULT 0` cho `game_student_wallet`.
  - Xuất hàm tính điểm `computeRankedStagePoints({ correctCount, totalCount, timeMs, maxCombo, tier })` (hệ số `x1.0` Tân Binh / `x1.5` Cao Thủ / `x2.5` Huyền Thoại, trần thưởng tốc độ `30` & combo `20`, `0` điểm khi `correctCount <= 0`).
  - Thực thi mở khóa tuần tự theo từng cấp độ (`Ải 1 → 2 → 3 → 4`) qua bitmask `(Number(prog?.[prevCol] || 0) & tierBit) !== 0` trên cả 3 cấp độ trong `GET /api/game/campaign/stage` & `POST /api/game/campaign/complete`.
  - Ghi nhận điểm Xếp hạng **1 lần duy nhất** cho mỗi tổ hợp `(user_id, chapter_id, stage_num, tier)` ở lần thi đầu (`rankedPointsEarned`, `isFirstRankedAttempt`, `totalRankedScore`); thi lại trả `rankedPointsEarned: 0, isFirstRankedAttempt: false` (chế độ Ôn tập); đồng bộ trả `wallet.ranked_score`, `rankedAttempts` và sắp xếp BXH ưu tiên `COALESCE(w.ranked_score, 0) DESC, w.total_xp DESC` trên `GET /api/game/hub` & `GET /api/admin/game/overview`; dọn sạch `game_ranked_attempts` khi reset/xóa học sinh.
  - Bổ sung 2 unit test cho `computeRankedStagePoints` và mở khóa tuần tự bitmask Tier 2/3 (**15/15** tests PASS).
- **Giao diện Gaming Arena Neon 3 Thẻ Cấp Độ, Huy hiệu BXH từng Ải, HUD & BXH Podium Top 1–2–3 (`web/src/components/GameView.tsx`, `web/src/components/GameCampaignPlayer.tsx`)**:
  - Thiết kế lại 3 Thẻ Cấp Độ (`Tân Binh` emerald-cyan, `Cao Thủ` amber-orange, `Huyền Thoại` fuchsia-violet) phong cách **Gaming Arena Neon** tương phản cao (kể cả thẻ đang khóa), hiển thị thanh tiến độ `{doneCount}/4 Ải`, hệ số điểm BXH (`x1` / `x1.5` / `x2.5 + 👑`) và trạng thái lượt thi tính điểm (`🎯 Còn X/4 lượt BXH` / `🏆 Đã chốt BXH • +Y đ`).
  - Gắn huy hiệu từng Ải (`🎯 Còn 1 lượt tính điểm BXH` hoặc `✓ Đã chốt +pts điểm BXH • Ôn tập`), đưa **`🏆 Điểm BXH`** lên Game HUD, mặc định tab BXH theo **Điểm BXH** với **Podium Top 1–2–3 Gaming Arena Neon** (Top 2 trái bạc-cyan, Top 1 giữa cao nhất vương miện vàng, Top 3 phải đồng-hổ phách kèm khung avatar lấp lánh) và bảng Hạng 4+ sắc nét.
  - Bổ sung **Banner Điểm Xếp Hạng Neon** trên màn hình Kết quả (`🏆 +pts Điểm Xếp Hạng (Lượt thi chính thức duy nhất)` + `Tổng BXH`, hoặc `📘 Chế độ Ôn tập — Đã chốt điểm BXH ở lần thi đầu (+10 XP)`) và **Banner Chúc Mừng Mở Khóa Cấp Độ** khi hạ Boss Ải 4 ở Cấp 1/2 (`⚡ ĐÃ MỞ KHÓA CẤP ĐỘ CAO THỦ / HUYỀN THOẠI!`).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**15/15** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v59.0 — Plan Nhỏ 4: Tái Cấu Trúc Khoảng Cách Thoáng Đẹp 7 Tab + Hiệu Ứng Chuyển Động Mượt Motion — Hoàn Tất Master Plan v56–v59 — 2026-12-25
- **Hiệu ứng chuyển Tab Spring-Fade & Tactile Micro-interactions (`web/src/App.tsx`, `web/src/index.css`)**:
  - Bọc toàn ứng dụng trong `<MotionConfig reducedMotion="user">` (`motion/react`) kèm `overflow-x-clip` chống tràn ngang tuyệt đối trên mobile (`390×844`).
  - Bọc vùng nội dung chính trong `<AnimatePresence mode="wait" initial={false}>` với chuyển cảnh Spring-Fade 200ms mượt mà không chớp giật khi đổi giữa 7 tab; nâng cấp thanh điều hướng `AppHeader` (`layoutId="appNavPill"`, `aria-current="page"`, 0px che chữ ở `1280px`) và hiệu ứng popover 140ms cho menu `Khám phá` & `Gói màu`.
  - Bổ sung phản hồi nhấn nút mềm (`button:not(:disabled):active`), vòng `focus-visible` rõ nét và quy tắc `@media (prefers-reduced-motion: reduce)` toàn cục trong `index.css`.
- **Tái cấu trúc khoảng cách thoáng đẹp & chống dính chữ trên các Tab lõi (`GameView.tsx`, `TheoryLabView.tsx`, `StudentPortal.tsx`, `ForumView.tsx`, `MathVerseView.tsx`)**:
  - Chuẩn hóa nhịp dọc (`space-y-6`), lưới thẻ (`gap-4 sm:gap-5`), đệm thẻ (`p-5 sm:p-6`), và phân tách rõ ràng `min-w-0 flex-1` + `shrink-0 whitespace-nowrap` giữa tiêu đề và nút hành động trên toàn bộ sảnh Game 3D RPG (bao gồm lưới điểm danh `grid-cols-4 sm:grid-cols-7` chống tràn 390px), Phòng Lý thuyết, Cổng Học sinh, Diễn đàn Pro và MathVerse 3D.
- **Tổng kiểm thử & Hoàn tất Master Plan v56–v59**: `npm run check` PASS (**13/13** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v58.0 — Plan Nhỏ 3: 4 Game 3D Nhập Vai RPG — 3 Hệ Anh Hùng (`⚔️ Hiệp Sĩ` / `🧙 Pháp Sư` / `🏹 Thần Tốc`), Nội Tại Thực Chiến, Hội Thoại Cốt Truyện & Tạo Hình/Đòn Đánh 3D Riêng — 2026-12-25
- **Hệ thống 3 Hệ Anh Hùng RPG, Nội tại thực chiến & Hội thoại cốt truyện (`web/src/components/game3d/rpgHero.ts`, `types.ts`, `GameView.tsx`, `GameCampaignPlayer.tsx`)**:
  - Tạo `rpgHero.ts` định nghĩa 3 lớp Anh Hùng lưu bền vững qua `localStorage` (`sml_rpg_hero_class`):
    1. **`⚔️ Hiệp Sĩ Đại Số` (`knight`)**: khởi đầu **2 Khiên** & **4 Tim** (Ải 3–4, trần hồi máu `maxHearts = 4`), chỉ số `{ Phòng thủ 95, Phép thuật 60, Tốc độ 65 }`.
    2. **`🧙 Pháp Sư Hình Học` (`mage`)**: tự động nạp kỹ năng chiến thuật mỗi **Combo x2** (thay vì x3) & **+20% sát thương Boss** Ải 4, chỉ số `{ Phòng thủ 65, Phép thuật 98, Tốc độ 75 }`.
    3. **`🏹 Thần Tốc Toán Học` (`ranger`)**: **+20 giây** thời gian khởi đầu mỗi ải, **×1.5 điểm Combo** Ải 1 khi `liveCombo >= 1` & thưởng **+8s** mỗi 3-combo Ải 2, chỉ số `{ Phòng thủ 65, Phép thuật 72, Tốc độ 98 }`.
  - Bổ sung bộ chọn **3 Hệ Anh Hùng RPG** ngay phía trên `<GameSagaMap3D />` trong sảnh chương (`GameView.tsx`) và thanh **Hội thoại cốt truyện RPG** nhỏ gọn, không chặn thao tác (có nút `×` đóng) cho cả 4 Ải trong `GameCampaignPlayer.tsx`.
- **Tạo hình Anh Hùng 3D & Đòn đánh Boss riêng theo hệ (`fx3dHelpers.ts`, `GameSagaMap3D.tsx`, `stage1Bridge3D.ts`, `stage2Race3D.ts`, `stage3Tower3D.ts`, `stage4Boss3D.ts`)**:
  - Xây dựng `drawRpgHeroAvatar3D` (`knight`: mũ giáp xanh-vàng + khiên năng lượng + kiếm vàng vung chém khi trả lời đúng; `mage`: mũ phù thủy tím hoàng gia + gậy pha lê + cổ ngữ xoay quanh; `ranger`: áo choàng ngọc lục bảo + cung năng lượng neon + dải gió lướt) và `drawRpgAttackBeam3D` (`knight`: sóng trăng lưỡi liềm vàng-cyan; `mage`: tia sét phép thuật xoắn ốc + vòng tròn ma pháp; `ranger`: bộ 3 mũi tên năng lượng xanh-vàng), kèm bảo vệ chống `NaN`/tràn khung.
  - Tích hợp tạo hình 3D theo hệ lên bản đồ `GameSagaMap3D`, Ải 1 (Cầu Pha Lê), Ải 2 (đồng bộ màu neon/Nitro/biểu tượng xe đua theo hệ), Ải 3 (Tháp Ánh Sáng) và Ải 4 (Đấu Boss + chùm đòn đánh riêng theo hệ).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**13/13** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v57.0 — Plan Nhỏ 2: Diễn Đàn Pro — Ghim Bài, Hashtag Lọc Nhanh, Ảnh Bài Viết Lớn Sắc Nét, Modal Zoom +/- & Download Ảnh — 2026-12-25
- **D1 Migration & API Ghim bài + Hashtag (`web/migrations/0052_forum_pin_hashtags_v57.sql`, `web/worker/index.mjs`, `web/tests/worker.test.mjs`)**:
  - Áp dụng đồng bộ `0052_forum_pin_hashtags_v57.sql` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): thêm `is_pinned INTEGER NOT NULL DEFAULT 0`, `hashtags TEXT NOT NULL DEFAULT ''` và chỉ mục `idx_forum_posts_pinned_created` cho bảng `forum_posts`.
  - Bổ sung helper chuẩn hóa `extractAndNormalizeHashtags` (hỗ trợ tiếng Việt có dấu, loại trùng, giới hạn 8 tag), nâng cấp `GET /api/forum/posts` (hỗ trợ `?tag=`, ưu tiên bài ghim `COALESCE(is_pinned, 0) DESC`, trả `is_pinned`, `hashtags[]`, `popularTags`), nâng cấp `POST /api/forum/posts` (tự hợp nhất `hashtags` + `#tag` trong tiêu đề/nội dung), và bổ sung `POST /api/forum/questions/:id/pin` (+ alias `/api/forum/posts/:id/pin`) bảo vệ bằng `requireAdminSession` + CSRF.
  - Bổ sung 2 unit test mới kiểm tra bảo vệ `401/403` cho endpoint ghim bài và chuẩn hóa `extractAndNormalizeHashtags` (`13/13` PASS).
- **Giao diện Diễn đàn Pro (`web/src/components/ForumView.tsx`)**:
  - **Ghim bài & Hashtag**: 8 chip hashtag gợi ý 1 chạm (`#toan6`..`#meohoc`) + ô nhập `#hashtag` tùy chọn khi đăng bài; thanh lọc **Chủ đề Hashtag** trong sidebar + chip `Đang lọc: #tag ×`; khung vàng nổi bật + huy hiệu `📌 Đã ghim bởi Thầy Tùng` và nút `📌 Ghim bài` / `Bỏ ghim` cho Giáo viên.
  - **Ảnh bài viết lớn sắc nét & Modal Zoom Pro**: hiển thị ảnh đính kèm full-width `max-h-[520px] w-full object-contain` trong khung `border-2` không cắt xén kèm thanh thao tác `🔍 Phóng to` & `⬇ Tải ảnh`; nâng cấp modal **Xem ảnh chi tiết** với Zoom `50%–300%` (bước `25%`), cuộn chuột phóng to/thu nhỏ, kéo ảnh (Drag-to-Pan), nhấp đúp `100% ↔ 200%`, phím tắt `+`/`-`/`0`/`Esc` và nút **`⬇ Tải ảnh về`** an toàn cho cả `data:image` & URL.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**13/13** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `forumUpgradeTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v56.0 — Plan Nhỏ 1: Sửa Triệt Để HTTP 500 Video Watchers + Sửa Dính Layout `MagicGlassCard` Ảnh 2 + Bảng Lịch Sử Đăng Nhập HS Theo Tên/Mã/Lớp — 2026-12-25
- **Sửa triệt để HTTP 500 trên API theo dõi học sinh (`web/worker/index.mjs`, `web/tests/worker.test.mjs`)**:
  - Xác định nguyên nhân gốc gây HTTP 500 trên `GET /api/admin/analytics/video-watchers` và `GET /api/admin/students/:userId/activity`: gọi hàm chưa định nghĩa `requireAdmin(c)` (`ReferenceError`). Thay bằng `requireAdminSession(c)` (`if (admin.errorRes) return admin.errorRes;`) kèm `try/catch` và truy vấn SQL dự phòng an toàn.
  - Bổ sung API mới `GET /api/admin/analytics/login-history` (bảo vệ bằng `requireAdminSession(c)`) trả về danh sách toàn bộ học sinh (`role = 'student' AND status <> 'deleted'`), các lớp đang theo học (`course_ids`, `course_titles`), thời gian đăng nhập/truy cập gần nhất, số lượt đăng nhập 10 ngày (`logins_10d`), thiết bị gần nhất (`last_device`) và tổng hợp KPI (`totalStudents`, `loggedInCount`, `neverLoggedInCount`, `logins10dTotal`).
  - Bổ sung unit test xác nhận cả `/api/admin/analytics/video-watchers` và `/api/admin/analytics/login-history` từ chối truy cập chưa đăng nhập bằng HTTP `401` (`11/11` tests PASS).
- **Sửa dính/chồng layout `MagicGlassCard` Ảnh 2 toàn hệ thống (`nexus-primitives.tsx`, `TheoryLabView.tsx`, `HomeLanding.tsx`, `MathToolsView.tsx`)**:
  - Bổ sung `w-full` cho khung bao trong của `MagicGlassCard` (`relative z-10 h-full w-full`) và chuyển toàn bộ lớp `flex`/`flex-col`/`justify-between`/`space-y-*` từ thẻ `<MagicGlassCard>` ngoài vào khung `<div>` con trực tiếp trong `TheoryLabView.tsx` (thẻ Chương & Focus Quiz 4 tầng), `HomeLanding.tsx` (thẻ Lật 3D) và `MathToolsView.tsx` (3 thẻ Công cụ Toán) — 0 lỗi chồng lấn chữ/nút.
- **Nâng cấp `AdminVideoWatchersCard` & Bổ sung `AdminLoginHistoryCard` (`web/src/components/AdminStudentTracking.tsx`, `web/src/components/AdminDashboard.tsx`)**:
  - `AdminVideoWatchersCard`: giữ bố cục 2 cột `Đã xem` (emerald) / `Chưa xem` (amber), thêm thanh tìm nhanh không dấu theo Tên/Mã HS và cho phép bấm trực tiếp tên học sinh để mở nhật ký hoạt động 10 ngày (`AdminStudentActivityDialog`).
  - `AdminLoginHistoryCard`: gắn ngay bên dưới `AdminVideoWatchersCard` trong tab Học sinh với 3 thẻ KPI (`Tổng HS`, `Đã đăng nhập`, `Chưa từng ĐN`), bộ lọc 3-trong-1 (Tìm theo Tên/Mã HS không dấu, Lọc theo Lớp, Lọc theo Trạng thái) và bảng EdTech Studio 3D `border-2` trong vùng `overflow-x-auto` kèm nút **`Xem 10 ngày`**.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**11/11** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v55.0 — Plan Nhỏ 4: Nâng Cấp EdTech Studio 3D Cho Tab Diễn Đàn, MathVerse & Giáo Viên — Hoàn Tất Master Plan v52–v55 — 2026-12-25
- **Tab Diễn đàn EdTech Studio 3D (`web/src/components/ForumView.tsx`)**:
  - Nâng cấp nhận diện vùng cyan/sky-teal (`VisionTabBanner tone="cyan"`), khung thẻ `border-2` sắc nét Sáng/Tối cho thanh bên, trình soạn câu hỏi, bảng tin câu hỏi và luồng bình luận.
  - Phân biệt rõ ràng phản hồi của **Giáo viên** (nền nổi bật + huy hiệu gradient + ghim lời giải chuẩn) so với **Học sinh**, nâng cấp khung xem trước ảnh đính kèm sắc nét và bảo đảm 0 tràn ngang trên mobile (`390×844`).
- **Tab MathVerse 3D (`web/src/components/MathVerseView.tsx`)**:
  - Nâng cấp nhận diện vùng emerald-cosmic với khung `border-2` sắc nét Sáng/Tối cho khu vực Hero, lưới đánh giá Bento 2×2, 3 bước hướng dẫn và nút khởi chạy 3D nổi bật (`hover:-translate-y-1`); giữ nguyên toàn bộ 3 ảnh minh họa, auto-carousel và đường dẫn `https://dttung210.github.io/tungmathverse/`.
- **Tab Giáo viên / Quản trị EdTech Studio 3D (`AdminDashboard.tsx`, `AdminStudentTracking.tsx`, `AdminCourseTracksPanel.tsx`, `AdminFlashcardsTab.tsx`, `AdminGameTab.tsx`)**:
  - Nâng cấp thẻ đăng nhập Admin, thanh điều hướng studio, 4 thẻ KPI mã màu, các bảng quản lý Khóa học, Học sinh, Theo dõi 10 ngày & Kho Game với khung `border-2` sắc nét Sáng/Tối, nút thao tác phân màu rõ ràng và toàn bộ bảng/danh sách nằm trong vùng `overflow-x-auto` chống tràn ngang tuyệt đối.
- **Tổng kiểm thử & Hoàn tất Master Plan v52–v55**: `npm run check` PASS (**10/10** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v54.0 — Plan Nhỏ 3: Nâng Cấp Giao Diện EdTech Studio 3D Cho Trang Chủ, Tab Học Sinh & Tab Lý Thuyết Đồng Bộ Khung Câu Hỏi 4 Tầng — 2026-12-25
- **Trang chủ EdTech Studio 3D (`web/src/components/HomeLanding.tsx`)**:
  - Cập nhật số liệu & nội dung nổi bật theo cột mốc thực tế: **4.134+ Câu hỏi chuẩn SGK KNTT**, **350+ Hình vẽ SVG sắc nét**, **4 Game 3D 60fps liên hoàn** (Bản đồ 3D & 3 Kỹ năng Combo) cùng **35 Kỳ Quan MathVerse 3D**.
  - Phân tách rõ 4 vùng chức năng theo mã màu đặc trưng (**01 Lớp học** sky/cyan, **02 Phòng Lý thuyết** violet/indigo, **03 Đấu trường Game 3D** amber/emerald, **04 MathVerse 3D** teal/emerald), viền sắc nét Sáng/Tối, hiệu ứng nâng thẻ mượt (`hover:-translate-y-0.5 hover:shadow-lg`) và kiểm soát chống tràn ngang tuyệt đối trên mobile (`390×844`).
- **Tab Học sinh EdTech Studio 3D (`web/src/components/StudentPortal.tsx`)**:
  - Nâng cấp danh mục khóa học & tiêu đề lớp học với thanh tiến độ gradient sống động (`Đã học X/Y bài • Z%`) và huy hiệu hoàn thành rõ ràng.
  - Phân khung rõ ràng theo khu vực cho **Video 16:9**, **Thanh chuyển nhanh** (**Luyện Lý thuyết**, **Đấu trường Game 3D**, **Thẻ lật 3D**) ngay trong phòng học và bộ 4 tab bên phải (`Danh mục bài giảng`, `Infographic`, `Thẻ lật 3D`, `Tóm tắt`) sắc nét ở cả chế độ Sáng/Tối.
- **Tab Phòng Lý thuyết đồng bộ Khung Câu hỏi 4 Tầng (`web/src/components/TheoryLabView.tsx`)**:
  - Nâng cấp nhận diện vùng violet/indigo cho bộ chọn lớp, số câu `20/25/30` và bản đồ chương.
  - Đồng bộ **Thẻ Câu Hỏi 4 Tầng** trong Focus Quiz: Tầng 1 (số câu + tên bài + thanh tiến độ), Tầng 2 (đề bài KaTeX cỡ lớn tương phản cao), Tầng 3 (hình SVG căn giữa ngay **dưới đề bài và trên đáp án** trên nền giấy trắng kèm nút `🔍 Phóng to hình` nối Lightbox Modal), Tầng 4 (lưới đáp án 2×2 có phím tắt bàn phím `1–4` / `A–D` & `←`/`→`).
  - Nâng cấp thẻ kết quả chẩn đoán 3 mức màu (`≥ 80%` xanh ngọc, `50–79%` vàng hổ phách, `< 50%` đỏ san hô) kèm nút 1 chạm **`Xem ngay Video bài này`**.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**10/10** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v53.0 — Plan Nhỏ 2: Chiến Dịch 4 Chặng Liên Hoàn — Bản Đồ 3D `GameSagaMap3D` + Chuyển Ải Liền Mạch + 3 Kỹ Năng Chiến Thuật Combo Kết Nối 3D — 2026-12-25
- **Bản đồ Chiến dịch 3D tương tác 60fps (`web/src/components/GameSagaMap3D.tsx`)**:
  - Xây dựng Canvas HTML5 60fps responsive (`ResizeObserver`, `dpr <= 2`, dọn RAF/observer sạch khi unmount) hiển thị 4 hòn đảo pha lê nổi 3D (Ải 1 Cầu Pha Lê → Ải 2 Cổng Outrun → Ải 3 Tháp Ánh Sáng → Ải 4 Thành Trì Boss + vương miện nổi) nối bằng 3 cầu năng lượng 3D phát sáng theo tiến độ mở khóa.
  - Hỗ trợ parallax theo chuột, kiểm tra va chạm chuột/chạm (`hitTestStage`), phóng sáng đảo khi hover (`cursor: pointer`), bấm trực tiếp để vào ải cùng thanh nút pill truy cập nhanh (`Ải 1`, `Ải 2`, `Ải 3`, `Ải 4 Boss`) đồng bộ trạng thái hover/keyboard.
- **Tích hợp Bản đồ 3D & Chuyển ải liền mạch (`web/src/components/GameView.tsx`, `web/src/components/GameCampaignPlayer.tsx`)**:
  - Gắn `<GameSagaMap3D />` ngay phía trên 4 thẻ Ải trong trang chi tiết chương (giữ nguyên toàn bộ 4 thẻ Ải & nút `Vào Ải` tương thích E2E).
  - Bổ sung thanh tiến trình **Chiến dịch 4 chặng liên hoàn** ngay trên màn hình Chiến thắng/Kết quả và nút CTA nổi bật **`🚀 Tiếp tục sang Ải {stageNum + 1} ngay →`** (`onNextStage`) giúp chuyển thẳng sang Ải tiếp theo không cần quay về sảnh.
- **Hệ thống 3 Kỹ năng Chiến thuật Combo kết nối hiệu ứng 3D (`web/src/components/GameCampaignPlayer.tsx`)**:
  - Khởi đầu mỗi Ải có sẵn 1 lượt `🛡️ Khiên Bảo Vệ`; mỗi chuỗi **Combo x3** (ở cả Ghép cặp Ải 1 và trả lời câu hỏi) tự động nạp luân phiên `+1 ❄️ Đóng băng 15s` → `+1 ⚡ x2 Điểm/Sát thương` → `+1 🛡️ Khiên Bảo Vệ` kèm thông báo toast 2.5s.
  - Kích hoạt đồng bộ trên cả 4 Ải: `🛡️ Khiên` đỡ phạt `-10 điểm`/giữ Combo (Ải 1–2) hoặc đỡ `-1 ❤️` (Ải 3–4); `❄️ Đóng băng 15s` tạm dừng đồng hồ đếm ngược 15 giây; `⚡ x2` nhân đôi điểm nối bảng (Ải 1), thưởng `+5s` (Ải 1–3) và nhân đôi sát thương Boss (Ải 4).
  - Nối trực tiếp `shieldActive`, `freezeActive`, `doubleActive` vào `<GameStage3DCanvas />` để bật sáng hiệu ứng 3D thực tế (`drawSkillOverlays3D`) cùng thanh Kỹ năng Chiến thuật gọn đẹp trên cả 4 Ải.
- **Kiểm thử & Triển khai**: `npm run check` PASS (**10/10** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v52.0 — Plan Nhỏ 1: Giao Diện Câu Hỏi 4 Tầng (Đề → Hình → Đáp Án 2×2) + Đồ Họa 4 Sân Khấu 3D Có Chiều Sâu — 2026-12-24
- **Thiết kế lại Thẻ Câu Hỏi 4 Tầng & Bố cục 60%/40% (`web/src/components/GameCampaignPlayer.tsx`)**:
  - Chuyển lưới gameplay desktop sang tỷ lệ vàng **60%/40%** (`lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start`) với sân khấu 3D ghim nổi (`order-first lg:order-last lg:sticky lg:top-24`).
  - Chuẩn hóa **Thẻ Câu Hỏi 4 Tầng** cho cả Trắc nghiệm & Đúng/Sai:
    1. **Tầng 1 (Trạng thái)**: số câu `Câu x/y`, huy hiệu độ khó (`Dễ` emerald / `Trung bình` amber / `Khó` rose-violet), huy hiệu `Combo xN` và thanh tiến độ mượt.
    2. **Tầng 2 (Đề bài)**: cỡ chữ lớn rõ nét (`text-lg sm:text-xl leading-relaxed font-semibold`) hỗ trợ KaTeX trên nền tương phản cao Sáng/Tối.
    3. **Tầng 3 (Hình vẽ SVG căn giữa)**: đặt cố định ngay **dưới đề bài và trên cụm đáp án** khi có `image_url`, khung giấy trắng (`bg-white dark:bg-slate-50`), ảnh căn giữa (`max-h-[220px] sm:max-h-[240px]`) kèm nút `🔍 Phóng to hình` nối Lightbox Modal.
    4. **Tầng 4 (Lưới đáp án 2×2 & Phím tắt)**: thẻ A–D / ĐÚNG–SAI với gợi ý phím tắt desktop (`1`–`4`/`a`–`d`, `1/T`, `2/F`), phản hồi màu tức thì (`✓` xanh ngọc / `✗` đỏ san hô) và thẻ **Giải thích** KaTeX mượt mà (`AnimatePresence`) ngay dưới lưới đáp án.
- **Engine Camera/Parallax 3D & Thư viện Hiệu ứng Chiều Sâu (`web/src/components/game3d/types.ts`, `fx3dHelpers.ts`, `GameStage3DCanvas.tsx`)**:
  - Bổ sung `shieldActive?`, `freezeActive?`, `doubleActive?` vào `Stage3DProps` và `cameraZoom?`, `parallaxX?`, `parallaxY?` vào `SceneRenderState`.
  - Tạo `fx3dHelpers.ts` với 4 hàm Canvas 60fps: `drawDynamicShadow` (bóng đổ 3D mềm), `drawComboEvolutionAura` (vòng năng lượng xoay kép ở `combo >= 3`, cánh năng lượng rực lửa vàng-lục ở `combo >= 5`), `drawVictoryPortal3D` (cổng xoáy chiến thắng 3D), và `drawSkillOverlays3D` (khiên lục giác cyan, viền băng tuyết rơi, tia sét vàng x2).
  - Nâng cấp `GameStage3DCanvas.tsx` với `cameraZoom` mượt (`1.045` đúng / `1.06` chiến thắng → `1.0`), parallax theo chuột desktop + nhịp thở hữu cơ 3D, và lớp phủ kỹ năng tự động cho cả 4 sân khấu.
- **Nâng cấp Chiều Sâu 3D cho cả 4 Sân Khấu (`stage1Bridge3D.ts`, `stage2Race3D.ts`, `stage3Tower3D.ts`, `stage4Boss3D.ts`)**:
  - Tích hợp parallax đa tầng, ánh sáng khối/phản chiếu/viền sáng (`drawVolumetricLightShafts`, phản chiếu đường ướt neon, viền sáng tháp lục giác, ánh kim octahedron Boss), bóng đổ động `drawDynamicShadow`, hào quang tiến hóa `drawComboEvolutionAura`, và cổng chiến thắng `drawVictoryPortal3D` (0 NaN, giới hạn pool hạt chặt chẽ).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**10/10** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`), deploy Cloudflare Workers Production & `/api/health` HTTP 200.

## v51.0 — Plan Nhỏ 4: 350 Hình Vẽ SVG Chuẩn SGK KNTT (Hoàn Tất Master Plan v48–v51: 4.134 Câu Xuất Bản, 39/39 Chương Đạt Sàn, 350 SVG) — 2026-12-24
- **150 Hình vẽ SVG bắt buộc theo đề bài (`web/migrations/0050_qbank_svg_required_v51.sql`)**:
  - Sinh và gắn **150 sơ đồ SVG chuẩn SGK KNTT** (`data:image/svg+xml;utf8,...`) cho **100%** câu hỏi Lớp 6–9 có đề cập trực tiếp tới *"hình vẽ / hình bên / biểu đồ / hình dưới / như hình / trên hình"* (149 biểu đồ quạt tròn, cột, cột kép, đoạn thẳng, tranh + 1 hình khối ghép 3D; G6: 18, G7: 79, G8: 39, G9: 14), đưa số câu thiếu hình bắt buộc về **0**.
- **200 Hình vẽ SVG Hình học, Đường tròn & Hình khối 3D (`web/migrations/0051_qbank_svg_geometry_v51.sql`)**:
  - Sinh và gắn **200 sơ đồ SVG chuẩn SGK KNTT** khớp chính xác tên đỉnh, số đo, góc, bán kính, đường nét đứt 3D cho 4 khối lớp (**50** Toán 6 + **50** Toán 7 + **50** Toán 8 + **50** Toán 9), 0 trùng lặp với `0050`.
- **Kiểm duyệt XML/Bảo mật, D1 & Tổng kiểm thử Master Plan v48–v51**:
  - Xác thực `xml.etree.ElementTree.fromstring` đạt **350/350** (0 lỗi XML, 0 thẻ/thuộc tính không an toàn `<script>`/`<foreignObject>`/`on*=`/`javascript:`).
  - Áp dụng sạch `0050` & `0051` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): tổng **350 câu có hình SVG** (Toán 6: 68, Toán 7: 129, Toán 8: 89, Toán 9: 64), `visual_missing = 0`, **39/39 chương Lớp 6–9** đạt sàn `≥ 35E/35M/30H`, tổng kho **4.134 câu** (`4.134/4.134` `pattern_key` duy nhất).
  - Kiểm thử toàn diện `npm run check` (**10/10** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`ok: true`) và Production `/api/health` (`HTTP 200`, `mode: production-ready`) đều đạt **PASS 100%**.

## v50.0 — Plan Nhỏ 3: Cân Bằng Dễ/TB/Khó Đa Bối Cảnh Toán 8 (+100) & Toán 9 (+132) = +232 Câu (39/39 Chương Lớp 6–9 Đạt Sàn ≥ 35E/35M/30H, Tổng Kho 4.134 Câu) — 2026-12-24
- **Ngân hàng câu hỏi Toán 8 KNTT cân bằng 3 mức (`web/migrations/0048_qbank_g8_balance_v50.sql`)**:
  - Bổ sung **+100 câu hỏi** (`status='published'`, `38 Dễ / 44 Trung bình / 18 Khó`, cân bằng `25A/25B/25C/25D`, 100 `pattern_key` duy nhất, đa dạng bối cảnh thực tiễn, kiểm duyệt không vượt chương/vượt lớp) cho đủ 10 chương Toán 8.
  - Toàn bộ **10/10 chương Toán 8** đạt chuẩn `≥ 35 Dễ / ≥ 35 Trung bình / ≥ 30 Khó` (`≥ 101` câu/chương), nâng Toán 8 lên **1.047 câu xuất bản** (`358E/359M/330H`, `1.047/1.047` `pattern_key` duy nhất).
- **Ngân hàng câu hỏi Toán 9 KNTT cân bằng 3 mức (`web/migrations/0049_qbank_g9_balance_v50.sql`)**:
  - Bổ sung **+132 câu hỏi** (`status='published'`, `52 Dễ / 48 Trung bình / 32 Khó`, cân bằng `33A/33B/33C/33D`, 132 `pattern_key` duy nhất, bám sát cấu trúc ôn thi vào lớp 10, kiểm duyệt không vượt chương/vượt lớp) cho đủ 10 chương Toán 9.
  - Toàn bộ **10/10 chương Toán 9** đạt chuẩn `≥ 35 Dễ / ≥ 35 Trung bình / ≥ 30 Khó` (`≥ 100` câu/chương), nâng Toán 9 lên **1.058 câu xuất bản** (`368E/375M/315H`, `1.058/1.058` `pattern_key` duy nhất).
- **Hoàn tất cân bằng 39/39 chương Lớp 6–9 & Kiểm thử**: Áp dụng sạch `0048` & `0049` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): **0 chương dưới sàn** (`39/39` chương đạt `≥ 35E/35M/30H`), tổng kho toàn hệ thống đạt **4.134 câu xuất bản** (`4.134/4.134` `pattern_key` duy nhất); `npm run check` PASS (**10/10** unit tests + `tsc --noEmit` + `vite build`).

## v49.0 — Plan Nhỏ 2: Cân Bằng Dễ/TB/Khó Đa Bối Cảnh Toán 6 (+130) & Toán 7 (+112) = +242 Câu (Tổng Kho 3.902 Câu) — 2026-12-24
- **Ngân hàng câu hỏi Toán 6 KNTT cân bằng 3 mức (`web/migrations/0046_qbank_g6_balance_v49.sql`)**:
  - Bổ sung **+130 câu hỏi** (`status='published'`, `42 Dễ / 45 Trung bình / 43 Khó`, cân bằng `33A/33B/32C/32D`, 130 `pattern_key` duy nhất, đa dạng bối cảnh thực tiễn, kiểm duyệt không vượt chương/vượt lớp) cho đủ 9 chương Toán 6.
  - Toàn bộ **9/9 chương Toán 6** đạt chuẩn `≥ 35 Dễ / ≥ 35 Trung bình / ≥ 30 Khó` (`≥ 100` câu/chương), nâng Toán 6 lên **924 câu xuất bản** (`324E/329M/271H`, `924/924` `pattern_key` duy nhất).
- **Ngân hàng câu hỏi Toán 7 KNTT cân bằng 3 mức (`web/migrations/0047_qbank_g7_balance_v49.sql`)**:
  - Bổ sung **+112 câu hỏi** (`status='published'`, `36 Dễ / 52 Trung bình / 24 Khó`, cân bằng `28A/28B/28C/28D`, 112 `pattern_key` duy nhất, đa dạng bối cảnh thực tiễn, kiểm duyệt không vượt chương/vượt lớp) cho đủ 10 chương Toán 7.
  - Toàn bộ **10/10 chương Toán 7** đạt chuẩn `≥ 35 Dễ / ≥ 35 Trung bình / ≥ 30 Khó` (`≥ 102` câu/chương), nâng Toán 7 lên **1.055 câu xuất bản** (`366E/367M/322H`, `1.055/1.055` `pattern_key` duy nhất).
- **Áp dụng D1 & Kiểm thử**: Áp dụng sạch `0046` & `0047` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`), nâng tổng kho toàn hệ thống lên **3.902 câu xuất bản**; `npm run check` PASS (**10/10** unit tests + `tsc --noEmit` + `vite build`).

## v48.0 — Plan Nhỏ 1: Engine Bốc Đề Đa Bối Cảnh 2 Tầng + Khung SVG Phóng To + Rà Soát Chuẩn Hóa 3.610 Câu — 2026-12-24
- **Engine bốc đề đa bối cảnh 2 tầng & chuẩn hóa phân tầng 3 cấp (`web/worker/index.mjs`, `web/src/components/GameView.tsx`, `web/tests/worker.test.mjs`)**:
  - Bổ sung `normalizePatternFamily(patternKey)` (gom nhóm mẫu chị-em) và `inferContextTag(stem)` (16 nhóm bối cảnh thực tế/hình học: chuyển động, mua bán %, bể nước/năng suất, xác suất, biểu đồ, hình khối, Thalès, Pythagore, lượng giác, hình thang, hình thoi, đường tròn, tam giác, Viète/parabol, hệ PT, căn thức).
  - Nâng cấp `GET /api/game/campaign/stage` nhận thêm `excludePatterns` (tối đa 60) kết hợp `excludeIds`, xếp hạng 5 tầng (Tier A–E) khử trùng lặp cả họ dạng toán (`usedFamilies`) và bối cảnh (`usedContexts`) trong từng Ải và giữa các lượt chơi, đồng thời giữ tỷ lệ 3 cấp (`80E/20M`, `75M/25H`, `80H/20M`) và bảo toàn `image_url`, `pattern_key` trên mọi câu MCQ & Đúng/Sai ở cả 4 Ải.
  - Lưu lịch sử dạng toán gần đây theo từng chương trong `localStorage` (`sml_recent_p_${chapterId}`, tối đa 40, tự xoay vòng) và gửi `&excludePatterns=...` từ `GameView.tsx`.
- **Khung hiển thị hình SVG độ tương phản cao & Lightbox phóng to (`web/src/components/GameCampaignPlayer.tsx`)**:
  - Bổ sung khung Diagram Box nền trắng tương phản cao (`bg-white dark:bg-slate-50`) bên dưới đề bài khi câu hỏi có `image_url`, kèm nút `🔍 Phóng to hình` và bấm trực tiếp vào ảnh để mở Zoom Lightbox Modal (hỗ trợ nút `Đóng`, bấm nền ngoài, phím `Escape` và tự đóng khi chuyển câu/pha/kết quả).
- **Rà soát & Chuẩn hóa toàn bộ 3.610 câu Toán 6–9 (`web/migrations/0045_qbank_audit_reclassify_v48.sql`)**:
  - Áp dụng sạch **996 câu lệnh `UPDATE`** lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): chuẩn hóa **784** `pattern_key` giải quyết **100%** trùng lặp (`3.610 / 3.610` `pattern_key` duy nhất), phân loại lại **170** câu lệch độ khó (`104 hard→easy`, `66 hard→medium`), viết lại bối cảnh & số liệu **66** câu trùng/gần trùng đề bài (0 lỗi vượt lớp, 0 lỗi KaTeX `$`).
- **Kiểm thử & Triển khai**: `npm run check` PASS (**10/10** unit tests + `tsc --noEmit` + `vite build`), Playwright E2E full-stack PASS (`ok: true`), deploy Cloudflare Workers & `/api/health` HTTP 200.

## v47.0 — Plan Nhỏ 4: Mở Rộng +200 Câu Hỏi SGK Toán 9 KNTT (Hoàn Tất Master Plan +780 Câu Mới → Tổng Kho 3.660 Câu, 1.291 Câu Khó) — 2026-12-24
- **Ngân hàng câu hỏi Toán 9 KNTT HK1 (`web/migrations/0043_qbank_g9_hk1_v47.sql`)**:
  - Bổ sung **+100 câu hỏi** (`status='published'`, ID `g9_v47_c01_01..c05_20`) trải đều 5 chương HK1 (`CHP_KNTT_9_01` → `CHP_KNTT_9_05`: Hệ phương trình bậc nhất hai ẩn, Phương trình & bất phương trình bậc nhất một ẩn, Căn bậc hai & căn bậc ba, Hệ thức lượng tam giác vuông, Đường tròn), mỗi chương đúng **2 Dễ + 6 Trung bình + 12 Khó** (60 câu Khó), cân bằng `correct_opt` (25A/25B/25C/25D).
- **Ngân hàng câu hỏi Toán 9 KNTT HK2 (`web/migrations/0044_qbank_g9_hk2_v47.sql`)**:
  - Bổ sung **+100 câu hỏi** (`status='published'`, ID `g9_v47_c07_01..c11_20`) trải đều 5 chương HK2 (`CHP_KNTT_9_07` → `CHP_KNTT_9_11`: Hàm số $y=ax^2$ & PT bậc hai/Viète, Tần số & tần số tương đối, Xác suất mô hình đơn giản, Đường tròn ngoại tiếp/nội tiếp & đa giác đều, Hình trụ/nón/cầu), mỗi chương đúng **2 Dễ + 6 Trung bình + 12 Khó** (60 câu Khó), cân bằng `correct_opt` (25A/25B/25C/25D), kiểm duyệt nghiêm ngặt không vượt chương/vượt lớp.
- **Hoàn tất Master Plan +780 Câu Hỏi (`0037`–`0044`) & Kiểm thử Toàn Diện**:
  - Áp dụng sạch lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): tổng kho toàn hệ thống đạt **3.660 câu xuất bản** (**1.291 câu Khó**) — Toán 6: **794** (288 Khó), Toán 7: **943** (335 Khó), Toán 8: **947** (341 Khó), Toán 9: **926** (327 Khó), Toán 10: **50**.
  - Kiểm thử `npm run check` (`7/7` unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`ok: true`) và Production `/api/health` (`HTTP 200`, `mode: production-ready`) đều đạt **PASS 100%**.

## v46.0 — Plan Nhỏ 3: Mở Rộng +200 Câu Hỏi SGK Toán 8 KNTT (120 Câu Khó, 20 Câu/Chương × 10 Chương, Tổng Kho 3.460 Câu) — 2026-12-24
- **Ngân hàng câu hỏi Toán 8 KNTT HK1 (`web/migrations/0041_qbank_g8_hk1_v46.sql`)**:
  - Bổ sung **+100 câu hỏi** (`status='published'`, ID `g8_v46_c01_01..c05_20`) trải đều 5 chương HK1 (`CHP_KNTT_8_01` → `CHP_KNTT_8_05`: Đa thức, Hằng đẳng thức đáng nhớ, Tứ giác, Định lí Thalès, Dữ liệu & biểu đồ), mỗi chương đúng **2 Dễ + 6 Trung bình + 12 Khó** (60 câu Khó), cân bằng `correct_opt` (25A/25B/25C/25D).
- **Ngân hàng câu hỏi Toán 8 KNTT HK2 (`web/migrations/0042_qbank_g8_hk2_v46.sql`)**:
  - Bổ sung **+100 câu hỏi** (`status='published'`, ID `g8_v46_c07_01..c11_20`) trải đều 5 chương HK2 (`CHP_KNTT_8_07` → `CHP_KNTT_8_11`: Phân thức đại số, Phương trình bậc nhất & hàm số bậc nhất, Mở đầu về tính xác suất, Tam giác đồng dạng & Pythagore, Hình chóp đều), mỗi chương đúng **2 Dễ + 6 Trung bình + 12 Khó** (60 câu Khó), cân bằng `correct_opt` (25A/25B/25C/25D), kiểm duyệt nghiêm ngặt không vượt chương/vượt lớp.
- **Áp dụng D1 & Kiểm thử**:
  - Thực thi sạch `0041` và `0042` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`), nâng **Toán 8** lên **947 câu xuất bản** (**341 Khó**) và tổng kho toàn hệ thống lên **3.460 câu xuất bản**; `npm run check` PASS (`7/7` unit test + `tsc --noEmit` + `vite build`).

## v45.0 — Plan Nhỏ 2: Mở Rộng +200 Câu Hỏi SGK Toán 7 KNTT (120 Câu Khó, 20 Câu/Chương × 10 Chương, Tổng Kho 3.260 Câu) — 2026-12-24
- **Ngân hàng câu hỏi Toán 7 KNTT HK1 (`web/migrations/0039_qbank_g7_hk1_v45.sql`)**:
  - Bổ sung **+100 câu hỏi** (`status='published'`, ID `g7_v45_c01_01..c05_20`) trải đều 5 chương HK1 (`CHP_KNTT_7_01` → `CHP_KNTT_7_05`: Số hữu tỉ, Số thực, Góc & đường thẳng song song, Tam giác bằng nhau, Thu thập & biểu diễn dữ liệu), mỗi chương đúng **2 Dễ + 6 Trung bình + 12 Khó** (60 câu Khó), cân bằng `correct_opt` (25A/25B/25C/25D).
- **Ngân hàng câu hỏi Toán 7 KNTT HK2 (`web/migrations/0040_qbank_g7_hk2_v45.sql`)**:
  - Bổ sung **+100 câu hỏi** (`status='published'`, ID `g7_v45_c07_01..c11_20`) trải đều 5 chương HK2 (`CHP_KNTT_7_07` → `CHP_KNTT_7_11`: Tỉ lệ thức & đại lượng tỉ lệ, Biểu thức đại số & đa thức một biến, Biến cố & xác suất, Quan hệ giữa các yếu tố trong tam giác, Hình khối thực tiễn), mỗi chương đúng **2 Dễ + 6 Trung bình + 12 Khó** (60 câu Khó), cân bằng `correct_opt` (25A/25B/25C/25D), kiểm duyệt nghiêm ngặt không vượt chương/vượt lớp.
- **Áp dụng D1 & Kiểm thử**:
  - Thực thi sạch `0039` và `0040` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`), nâng **Toán 7** lên **943 câu xuất bản** (**335 Khó**) và tổng kho toàn hệ thống lên **3.260 câu xuất bản**; `npm run check` PASS (`7/7` unit test + `tsc --noEmit` + `vite build`).

## v44.0 — Plan Nhỏ 1: Mở Rộng +180 Câu Hỏi SGK Toán 6 KNTT (108 Câu Khó, 20 Câu/Chương × 9 Chương, Tổng Kho 3.060 Câu) — 2026-12-24
- **Ngân hàng câu hỏi Toán 6 KNTT HK1 (`web/migrations/0037_qbank_g6_hk1_v44.sql`)**:
  - Bổ sung **+100 câu hỏi** (`status='published'`, ID `g6_v44_c01_01..c05_20`) trải đều 5 chương HK1 (`CHP_KNTT_6_01` → `CHP_KNTT_6_05`), mỗi chương đúng **2 Dễ + 6 Trung bình + 12 Khó** (60 câu Khó), cân bằng tuyệt đối `correct_opt` (25A/25B/25C/25D), kiểm duyệt nghiêm ngặt không vượt chương/vượt lớp.
- **Ngân hàng câu hỏi Toán 6 KNTT HK2 (`web/migrations/0038_qbank_g6_hk2_v44.sql`)**:
  - Bổ sung **+80 câu hỏi** (`status='published'`, ID `g6_v44_c07_01..c10_20`) trải đều 4 chương HK2 (`CHP_KNTT_6_07` → `CHP_KNTT_6_10`: Phân số, Số thập phân, Những hình hình học cơ bản, Dữ liệu và xác suất thực nghiệm), mỗi chương đúng **2 Dễ + 6 Trung bình + 12 Khó** (48 câu Khó), cân bằng `correct_opt` (20A/20B/20C/20D), kiểm duyệt KaTeX & toán học 100%.
- **Áp dụng D1 & Kiểm thử**:
  - Thực thi sạch `0037` và `0038` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`), nâng **Toán 6** lên **794 câu xuất bản** (258 Dễ / 248 Trung bình / **288 Khó**) và tổng kho toàn hệ thống lên **3.060 câu xuất bản**; `npm run check` PASS (`7/7` unit test + `tsc --noEmit` + `vite build`).

## v43.0 — Plan Nhỏ 3: Chống Lặp Câu Hỏi Theo Chương `excludeIds` + Phân Tầng Độ Khó Chuẩn 3 Cấp + Mở Rộng +334 Câu Hỏi SGK KNTT Toán 6–9 (2.880 câu) — 2026-12-24
- **Cơ chế Chống Lặp Câu Hỏi & Phân Tầng Độ Khó Chuẩn 3 Cấp (`worker/index.mjs`, `GameView.tsx`, `tests/worker.test.mjs`)**:
  - Nâng cấp `GET /api/game/campaign/stage` nhận tham số `excludeIds` (tối đa 100 ID), ưu tiên câu chưa gặp trong từng mức độ khó và tự động xoay vòng khi học sinh đã học hết kho câu hỏi của chương; bảo đảm 0 câu trùng ID và cân bằng phân bố đáp án đúng.
  - Chuẩn hóa tỷ lệ độ khó 3 cấp trong `selectTieredQuestions`: **Cấp 1 Tân Binh** (`80% easy + 20% medium`), **Cấp 2 Cao Thủ** (`75% medium + 25% hard`), **Cấp 3 Huyền Thoại** (`80% hard + 20% medium`), chỉ fallback sang mức khác khi kho chương thiếu.
  - Lưu lịch sử câu hỏi gần đây theo từng chương trong `localStorage` (`sml_recent_q_${chapterId}`, tối đa 80 ID, tự xoay vòng khi hoàn tất chu kỳ) và tự động gửi `&excludeIds=...` mỗi lần tải hoặc chơi lại Ải.
- **Mở rộng +334 Câu Hỏi SGK KNTT Toán 6–9 (`0033`–`0036`)**:
  - Áp dụng thành công 4 migration D1 (`--local` & `--remote`) nâng tổng kho `game_questions` (`status='published'`) lên **2.880 câu** (Toán 6: +54 → 614; Toán 7: +100 → 743; Toán 8: +100 → 747; Toán 9: +80 → 726; Toán 10: 50), mọi chương Toán 6–9 đều vượt sàn tối thiểu `12 easy + 12 medium + 10 hard`.
- **Kiểm thử & Xác minh**: `npm run check` PASS (`7/7` unit test + `tsc --noEmit` + `vite build`), Playwright E2E `ok: true` (`mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`, `homeVisualAuditOk: true`).

## v42.0 — Plan Nhỏ 2: 4 Sân Khấu Game 3D HTML5 Canvas 60fps + Âm Thanh SFX — 2026-12-24
- **Khung Canvas 3D 60fps & Âm thanh SFX (`game3d/types.ts`, `GameStage3DCanvas.tsx`)**:
  - Tạo lớp vỏ `<GameStage3DCanvas />` dùng `ResizeObserver`, `devicePixelRatio` (giới hạn `≤ 2`), vòng lặp `requestAnimationFrame` 60fps, rung camera mượt khi trả lời sai (`actionAge < 0.45s`), nút bật/tắt âm thanh Web Audio API (`🔊 / 🔇`, lưu `localStorage` `sml_game3d_sound`, mặc định BẬT) phát hiệu ứng âm thanh tổng hợp nhẹ (đúng, sai, chiến thắng, thất bại) và huy hiệu trạng thái 3D (Tên Ải + Cấp + Combo `≥ 3`).
- **4 Sân Khấu 3D HTML5 Canvas Độc Lập (`web/src/components/game3d/`)**:
  - **Ải 1 — Cầu Pha Lê 3D (`stage1Bridge3D.ts`)**: Bầu trời cực quang sao đêm, cầu tinh thể 3D phối cảnh với avatar nhảy bậc, hiệu ứng hào quang xanh/tăng tốc khi nối/đáp đúng (`+20/+35 điểm`) và nứt gãy đỏ khi sai (`-10 điểm`), pháo hoa chiến thắng.
  - **Ải 2 — Đường Đua Outrun 3D (`stage2Race3D.ts`)**: Mặt trời synthwave, đồi lưới neon, cao tốc 3D cuộn tốc độ, xe đua cyber có Nitro xanh-vàng + vượt rào khi đúng, tia lửa va chạm khi sai, cổng đích caro & pháo giấy khi thắng.
  - **Ải 3 — Tháp Ánh Sáng 3D (`stage3Tower3D.ts`)**: Tháp lục giác pha lê 10 tầng phát sáng hướng tới vương miện vàng đỉnh tháp, trái tim pha lê ruby 3D, tia thăng cấp vàng khi đúng và sét đỏ-tím làm nứt tim khi sai.
  - **Ải 4 — Đấu Trường Boss 3D (`stage4Boss3D.ts`)**: Đấu trường nham thạch phối cảnh 3D, Boss bát diện xoay đa lớp có mắt magma & vòng năng lượng, thanh máu 3D, laser xanh-vàng + `CRIT!` khi tấn công, sét phản đòn khi sai và nổ vỡ mảnh 3D khi hạ gục Boss.
- **Tích hợp Responsive 2 Cột (`GameCampaignPlayer.tsx`)**:
  - Nâng cấp bố cục 2 cột `grid-cols-1 lg:grid-cols-12` (câu hỏi `lg:col-span-7`, sân khấu 3D `order-first lg:order-last lg:col-span-5`), nối đầy đủ sự kiện 4 Ải; `npm run check` PASS (5/5 unit test + `tsc --noEmit` + `vite build`) và Playwright E2E `ok: true` (`mobileNoOverflow: true`, `vioEduGameTested: true`).

## v41.0 — Plan Nhỏ 1: 3 Thẻ Cấp Độ Lớn + Thưởng Phân Cấp x1/x1.5/x2.5 + Trừ 10 Điểm Nối Bảng Ải 1 — 2026-12-24
- **3 Thẻ Cấp Độ Lớn & Thưởng động theo Cấp (`GameView.tsx`)**:
  - Thay 3 nút pill nhỏ thành **3 Thẻ Cấp Độ Lớn** responsive (`grid-cols-1 sm:grid-cols-3`) hiển thị rõ biểu tượng, mô tả độ khó, hệ số thưởng (**🌱 Tân Binh `x1`**, **⚡ Cao Thủ `x1.5`**, **🔥 Huyền Thoại `x2.5 + 👑`**), viền nổi bật khi chọn và khóa kèm gợi ý mở khóa.
  - Cập nhật nhãn phần thưởng XP & Kim cương trên cả 4 Ải hiển thị động khớp 100% bảng thưởng phân cấp theo Cấp đang chọn.
- **Trừ 10 điểm khi Nối sai ở Ải 1 & Giới hạn Sao theo số lỗi (`GameCampaignPlayer.tsx`)**:
  - Bổ sung điểm nối bảng trực tiếp (`+(20 + min(combo, 5) * 5)` khi nối đúng; `-10 điểm` chạm sàn `0` + reset combo + huy hiệu đỏ `-10 điểm` nổi động khi nối sai) và 2 thẻ theo dõi `Điểm nối bảng` & `Nối sai`.
  - Áp dụng giới hạn Sao ở Ải 1 (`≥ 4` lỗi tối đa 2⭐, `≥ 7` lỗi tối đa 1⭐) trên màn chúc mừng và bảng tổng kết.
- **API Thưởng Phân Cấp & Chống Farm Kim Cương (`worker/index.mjs`)**:
  - Cập nhật `POST /api/game/campaign/complete` dùng bảng thưởng chuẩn 3 Cấp × 4 Ải (`x1 / x1.5 / x2.5`) và lưu trạng thái hoàn thành từng `(Ải, Cấp)` bằng bitmask tương thích ngược trong `stage1_done..stage4_done` (không cần migration D1).
  - Áp dụng quy tắc chơi lại đồng nhất cho mọi Cấp (`+10 XP`, `0 💎`), giữ nguyên hệ số Giải Đấu Tuần `x1.5`, Huy chương Ải 4 Cấp 1, Vương miện Ải 4 Cấp 3 và Nhiệm vụ ẩn.

## v40.0 — Plan Nhỏ A: Phòng Lý Thuyết Chẩn Đoán Chính Xác Tới Từng Bài Học / Chuyên Đề & Video Học Lại (+15 XP Tiến Bộ) — 2026-12-23
- **Thuật toán chẩn đoán theo từng Bài/Chuyên đề (`worker/index.mjs`)**:
  - Tự động ánh xạ câu hỏi về đúng **Bài học** (SGK KNTT) hoặc **Chuyên đề** (Ôn thi vào 10 chỉ có 1 lesson) nhờ chuẩn hóa tiếng Việt (`đ → d`), giải mã công thức LaTeX (`\sqrt`, `\Delta`, Viète, lượng giác, lũy thừa, ƯCLN/BCNN, Parabol...) và bigram/unigram khớp tiêu đề Bài & Video.
  - Phân bổ đều câu hỏi phủ khắp các Bài/Chuyên đề khi thi 20–30 câu; tính `%` thành thạo riêng từng Bài theo 3 ngưỡng (**Đỏ `< 50%`** • **Vàng `50–79%`** • **Xanh `≥ 80%`**) và xếp từ yếu nhất lên đầu.
  - Lưu so sánh tiến bộ (`prevPct` → `pct`) và tự động cộng **`+15 XP`** khi học sinh tăng điểm ở lần kiểm tra tiếp theo.
- **Phiếu Chẩn Đoán & Thanh Nhắc Ôn Lại Video (`TheoryLabView.tsx`, `App.tsx`, `StudentPortal.tsx`)**:
  - Hiển thị **Bản Đồ Lỗ Hổng Từng Bài Học / Chuyên Đề** với nút **`Xem lại đúng Video Bài này`** cho từng bài cần ôn.
  - Khi bấm xem Video từ Phiếu Chẩn Đoán, tự động mở đúng Video đó trong `StudentPortal` kèm thanh nhắc ôn tập (`← Quay lại Phòng Lý thuyết kiểm tra lại`).

## v39.0 — Plan Nhỏ B: Quản Lý Lịch Sử Xem Video (2 Cột Đã/Chưa Xem) & Nhật Ký Truy Cập 10 Ngày Từng Học Sinh — 2026-12-23
- **D1 & Worker (`0032_student_access_logs.sql`, `worker/index.mjs`)**:
  - Tạo bảng `student_access_logs` tự động dọn sau **10 ngày** (cả qua cron lẫn opportunistic cleanup), tự ghi nhận đăng nhập, mở/hoàn thành video và nộp bài Lý thuyết kèm tên thiết bị rút gọn (*iPhone • Safari*, *Android • Chrome*, *Windows • Edge*...).
  - Bổ sung 2 API quản trị bảo vệ bởi `requireAdmin`: `GET /api/admin/analytics/video-watchers?videoId=...` và `GET /api/admin/students/:userId/activity`.
- **Tab Giáo Viên (`AdminStudentTracking.tsx`, `AdminDashboard.tsx`)**:
  - Thêm thẻ **Kiểm tra nhanh theo Video** (chọn Lớp → Video xem ngay 2 cột **Đã xem** & **Chưa xem**).
  - Thêm nút **`Lịch sử`** ở mỗi học sinh mở cửa sổ xem **Nhật ký 10 ngày (Timeline + Thiết bị)**, **Video đã mở** và **Kết quả Phòng Lý thuyết**, cùng hiển thị mốc truy cập gần nhất tự nhiên (*Vừa xong / 2 giờ trước / 5 ngày trước*).

## v38.1 — Vá Toàn Bộ Lỗi Tồn Đọng (Dropdown Navbar, FOUC Màu Nền, Dọn Import Dư & Cập Nhật TEST_STATUS) — 2026-12-21
- **Sửa lỗi Menu Thả Xuống (`App.tsx`)**:
  - Bổ sung xử lý bấm ra ngoài (`pointerdown`) và phím `Esc` để menu **`Khám phá ▾`** & **`Gói màu`** tự đóng mượt, không bao giờ mở chồng lên nhau và tự đóng khi chuyển tab; đưa hằng `COLOR_PALETTES` ra ngoài render và sửa chú thích tooltip cũ (`10 gói màu` → `6 gói màu chủ đạo`).
- **Đồng bộ màu nền khởi tạo (`index.html`)**: Cập nhật màu nền `<body>` sang `#F1F5F9` / `#070B14` khớp 100% Design System v33, loại bỏ chớp màu khi tải trang.
- **Dọn mã thừa & Cập nhật tài liệu kiểm thử (`MathToolsView.tsx`, `StudentPortal.tsx`, `GameView.tsx`, `AdminDashboard.tsx`, `TEST_STATUS.md`)**: Xóa toàn bộ import không dùng tới và cập nhật `TEST_STATUS.md` phản ánh đúng trạng thái production hiện tại.

## v38.0 — Master Plan Giai Đoạn 6 (Hoàn Tất 6/6 Giai Đoạn): Đồng Bộ Diễn Đàn, Công Cụ Toán, MathVerse & Mobile Bottom Dock — 2026-12-21
- **Đồng bộ Design System v33 cho 3 Tab cuối (`ForumView.tsx`, `MathToolsView.tsx`, `App.tsx`)**:
  - **Diễn đàn**: Nâng cấp thẻ bài đăng sang `.nexus-glass` phân màu rõ (*Giáo viên `zone-emerald`* • *Ẩn danh `zone-indigo`*).
  - **Công cụ Toán**: Nâng cấp 3 thẻ GeoGebra 3D/2D & Vinacal với khung ảnh sáng + `.vision-card-hover` & nhãn kính nổi.
  - **Mobile Bottom Dock (`App.tsx`)**: Nâng cấp thanh điều hướng đáy điện thoại sang `.vision-pill-nav` sắc nét 97%, đảm bảo 0px tràn ngang trên màn `390×844` (`mobileNoOverflow: true`).

## v37.0 — Master Plan Giai Đoạn 5: Kho Trò Chơi — Bục Vinh Quang Top 3 Podium, Cửa Hàng VIP Phân Hạng Độ Hiếm & Rương 7 Ngày Kính Mờ — 2026-12-21
- **Nâng cấp Kho Trò Chơi (`GameView.tsx`)**:
  - Nâng cấp **Bục Vinh Quang Top 3 Podium** kính mờ nổi khối (Vàng–Bạc–Đồng, hạng 1 nâng cao kèm hào quang vàng & Avatar lấp lánh của học sinh) + thanh lọc BXH dạng pill tròn hiện đại.
  - Nâng cấp **Cửa Hàng Khung Avatar VIP** với huy hiệu độ hiếm rõ ràng (*Cơ bản • 💎 Hiếm • ✨ Truyền Thuyết ≥1.000 💎*), `.vision-card-hover` và nút mở khóa/trang bị Tactile 3D.
  - Đồng bộ **Rương Điểm Danh 7 Ngày** sang thẻ kính mờ `zone-amber` với Ngày 7 phát sáng vàng rực rỡ.

## v36.0 — Master Plan Giai Đoạn 4: Phòng Lý Thuyết Focus Quiz Studio Phím Tắt 1–4 / ← → & Nhảy Câu Chưa Làm — 2026-12-21
- **Nâng cấp Phòng Lý Thuyết (`TheoryLabView.tsx`)**:
  - Bổ sung phím tắt bàn phím cho Focus Quiz Studio (`1–4` / `A–D` chọn đáp án, `← / →` chuyển câu) kèm dòng gợi ý phím tắt tinh tế.
  - Bổ sung nút **"Chuyển sang câu chưa làm (N) →"** trên Bảng Lưới câu hỏi `1–30` cố định bên phải, giúp học sinh rà soát 100% câu hỏi trước khi nộp bài chẩn đoán & mở Video học lại.

## v35.0 — Master Plan Giai Đoạn 3: Phòng Học Video Tập Trung & Thanh Điều Khiển Studio — 2026-12-21
- **Nâng cấp Phòng Học Video (`StudentPortal.tsx`)**:
  - Hiện đại hóa thanh điều khiển dưới Video 16:9 thành cụm nút pill tròn sắc nét (*Trước / Bài tiếp*, *Thích*, *Đánh dấu đã xem +10 XP • +5 💎*, *Rạp chiếu*, *Infographic*, *Ôn tập Chương*).
  - Nâng cấp đường dẫn bài học dạng pill editorial (`Lớp › Chương › Bài`) + tiêu đề `font-display` cỡ lớn và khu bình luận lớp học thoáng sạch.

## v34.0 — Master Plan Giai Đoạn 2: Trang Chủ Editorial 4 Chỉ Số & Thẻ Trạng Thái Kính Nổi Zig-Zag — 2026-12-21
- **Nâng cấp Trang Chủ (`HomeLanding.tsx`)**:
  - Mở rộng dải chỉ số Hero lên **4 thẻ kính nổi bật** (*6 Khối KNTT • 2.546+ Câu hỏi & Thẻ • 35 Kỳ Quan MathVerse 3D • 100% Miễn phí lớp học*).
  - Hoàn thiện 3 khối Zig-Zag Trái–Phải (`01 • 02 • 03`) với thẻ trạng thái kính nổi trên khung ảnh 3D sáng, 3 gạch đầu dòng cân đối và hiệu ứng nâng nhẹ `.vision-card-hover` (giữ nguyên 3 ảnh thật MathVerse 3D).

## v33.0 — Master Plan Giai Đoạn 1: Design System 60–30–10, Kính 92%, Nút Tactile 3D & App Shell (Navbar 6 Chấm Màu + Footer 3 Cột) — 2026-12-21
- **Nền Sạch & Thẻ Kính 92% Nổi Khối (`index.css`, `nexus-primitives.tsx`)**:
  - Tinh chỉnh nền `#F1F5F9` (Light) / `#070B14` (Dark) và thẻ `.nexus-glass` trắng tinh `92–94%` (Light) / xanh đen sâu `86–88%` (Dark), tối ưu độ tương phản chữ & công thức KaTeX.
  - Nâng cấp `.nexus-glow-btn` và `GlowPillButton variant="primary"` theo chuẩn **Hybrid Tactile 3D** (cạnh đáy 3D nhẹ nhấn lún `active:translate-y-[2px]`, ánh sáng đỉnh bóng nhẹ).
- **Floating Pill Navbar 96% & Chân Trang Học Thuật 3 Cột (`App.tsx`)**:
  - Nâng độ đục `.vision-pill-nav` lên `97%/95%` chống lẫn chữ tuyệt đối khi cuộn trang; nâng cấp menu chọn màu thành **lưới 6 chấm tròn trực quan (`60–30–10`)**.
  - Thay thanh footer 1 dòng cũ bằng **Chân trang Học thuật 3 Cột** (Thương hiệu Toán Thầy Tùng • Điều hướng nhanh • Trạng thái ổn định & nút Lên đầu trang ↑).

## v32.0 — Xây Lại Hoàn Toàn Kiến Trúc Giao Diện 3 Tab Cốt Lõi (Học Sinh • Phòng Lý Thuyết • Kho Trò Chơi) — 2026-12-21
- **Sửa triệt để lỗi Navbar bị xuyên chữ khi cuộn trang (`index.css`)**:
  - Nâng độ đục thông minh lớp kính `.vision-pill-nav` (`0.95/0.92` Light & `0.93/0.90` Dark) giúp chữ trên thanh điều hướng luôn sắc nét tuyệt đối khi cuộn qua nội dung bên dưới.
- **Xây lại hoàn toàn Tab Học Sinh (`StudentPortal.tsx`) — Dashboard Học Tập 2 Cột (Brilliant / Coursera Pro)**:
  - Loại bỏ lưới 4 thẻ vuông cũ; chuyển sang bố cục 2 cột `8/12 + 4/12`: Cột trái hiển thị Hero học tiếp nổi bật + **Danh sách Khóa học dạng Thẻ Ngang giàu thông tin** (ô công thức KaTeX bên trái, mô tả & thanh tiến độ ở giữa, vòng tròn `VisionProgressRing` & nút pill bên phải); Cột phải cố định **Bảng Điều Khiển Học Tập** (vòng tổng tiến độ, thống kê nhanh, nút BXH XP & Hỏi Thầy Tùng).
- **Xây lại hoàn toàn Tab Phòng Lý Thuyết (`TheoryLabView.tsx`) — Bản Đồ Lộ Trình 2 Cột & Focus Quiz Studio**:
  - Màn chọn chương chuyển sang bố cục 2 cột: Cột trái hiển thị Vòng Thành thạo Lý thuyết + danh sách Khối dọc + chọn 20/25/30 câu; Cột phải là **Lộ trình Chương dạng thẻ ngang** sắc nét.
  - Màn làm bài chuyển sang **Focus Quiz Studio**: hiển thị **từng câu một** trên sân khấu lớn KaTeX sắc nét (nút Câu trước / Câu tiếp theo) kèm **Bảng Lưới nhảy nhanh 1–30** cố định ở cột phải và nút Nộp bài tức thì.
- **Xây lại hoàn toàn Tab Kho Trò Chơi (`GameView.tsx`) — Đấu Trường Game Studio 2 Cột**:
  - Xóa dropdown chọn chương nhỏ cũ; chuyển sang bố cục 2 cột `4/12 + 8/12`: Cột trái là **Danh sách Chương Nhiệm Vụ** có thanh tiến độ `x/4 Ải` & huy chương; Cột phải là **Đấu Trường Boss + Tuyến Đường Chinh Phục 4 Ải nối nhau bằng trục phát sáng** (`Ải 1 → Ải 2 → Ải 3 → 👑 Boss Ải 4`).

## v31.0 — Apple VisionOS & Brilliant Studio Đồng Bộ Toàn Ứng Dụng — 2026-12-21
- **Hệ Thống Quang Học VisionOS & Đồng Bộ 6 Gói Màu Cực Quang (`index.css`, `nexus-primitives.tsx`)**:
  - Nâng cấp `.nexus-glass` với ánh sáng khúc xạ mép trên (top specular rim), bóng nổi đa tầng và `.vision-card-hover`; đồng bộ cường độ cực quang `--aurora-1/2/3` sống động cho **cả 6 gói màu** (*Ngọc Lục Bảo, Apple Blue, Linear Indigo, Emerald, Amber, Rose*) trên cả Sáng & Tối.
  - Bổ sung 2 component dùng chung toàn app: **`VisionTabBanner`** (banner kính mờ đặc trưng từng Tab với icon 3D nổi) và **`VisionProgressRing`** (vòng tròn tiến độ SVG động).
- **Floating Glass Pill Navbar (`App.tsx`)**:
  - Chuyển thanh điều hướng sang dạng **Floating Glass Pill** bo tròn nổi lơ lửng tinh tế phía trên (`.vision-pill-nav`), giữ 0px che chữ ở `1280×800` và Mobile Bottom Dock mượt mà.
- **Đồng Bộ Trang Chủ & Toàn Bộ 6 Tab Bên Trong + 2 Ảnh 3D Studio Sáng Mới**:
  - Tạo mới 2 ảnh minh họa 3D sáng chuẩn Apple Keynote (`visual-classroom-3d.jpg`, `visual-game-arena-3d.jpg`) cho Trang chủ (giữ nguyên 100% 3 ảnh chụp thực tế MathVerse 3D).
  - Đồng bộ `VisionTabBanner`, `VisionProgressRing` và viền sáng pha lê VisionOS cho toàn bộ 6 tab bên trong: `StudentPortal.tsx`, `TheoryLabView.tsx`, `GameView.tsx`, `MathToolsView.tsx`, `MathVerseView.tsx` và `ForumView.tsx`.

## v30.0 — Bố Cục Editorial Zig-Zag 4 Màn Hình, Chữ Plus Jakarta Sans + Be Vietnam Pro, Morph Mượt & Hình Minh Họa Sáng Chuẩn Apple/Brilliant.org — 2026-12-21
- **Hệ Thống Font Chữ Hiện Đại (`index.html`, `index.css`)**:
  - Ghép cặp **`Plus Jakarta Sans`** (`600;700;800`, `letter-spacing: -0.025em`) cho toàn bộ tiêu đề `h1–h3` và **`Be Vietnam Pro`** (`400–800`) cho nội dung tiếng Việt sắc nét, giàu độ tương phản thị giác.
- **Chuyển Động Morph Vật Lý & Nền Sống 60fps (`index.css`, `nexus-primitives.tsx`)**:
  - Nâng cấp `AuroraFluidBackground` thành nền macOS Sequoia Mesh 3 cụm ánh sáng di chuyển chậm mượt (`appleMeshFloat` 60fps, tôn trọng `prefers-reduced-motion`).
  - Bổ sung component **`MorphReveal`** (`whileInView` xuất hiện theo nhịp cuộn trang) và nút chọn **`layoutId` Spring Morph** trượt dẻo trên Trang chủ (`sandboxGradePill`, `sandboxModePill`, `curriculumTrackPill`).
- **Thay 4 Hình Minh Họa Sáng Nét Chuẩn Apple Keynote / Brilliant.org (`visual-classroom.svg`, `visual-game-arena.svg`, `visual-geogebra-3d.svg`, `visual-calculator.svg`, `MathToolsView.tsx`)**:
  - Loại bỏ toàn bộ ảnh minh họa tối nặng cũ, thay bằng 4 bản vẽ vector studio sáng nét 4K (`1200×750`, chỉ `4–6 KB`/ảnh) cho Phòng học Video+Infographic, Đấu trường Game 4 Ải, GeoGebra 3D và Máy tính Vinacal. **Giữ nguyên 100% 3 ảnh thật MathVerse 3D**.
- **Tái Thiết Kế Trang Chủ Theo Nhịp Editorial Zig-Zag 4 Màn Hình (`HomeLanding.tsx`)**:
  - Màn 1: Editorial Hero căn giữa thoáng rộng, tiêu đề lớn và 2 nút hành động chính.
  - Màn 2: Phòng Học Thử Tương Tác toàn chiều ngang với thanh chọn khối & 3 chế độ trượt Spring Morph.
  - Màn 3: 3 khối giới thiệu Zig-Zag Trái–Phải luân phiên (Video + Infographic • Phòng Lý Thuyết 20–30 câu & Game 4 Ải • Trình chiếu tự động 3 ảnh MathVerse 3D).
  - Màn 4: Lộ trình 6 Khối lớp KNTT + Thẻ lật 3D tương tác & khối kết cuối Góc Thầy Tùng nền tối Obsidian.

## v29.0 — Apple Liquid Glassmorphism & Phân Vùng Màu Tinh Tế Rõ Rệt — 2026-12-21
- **Nền Apple macOS Mesh Cực Quang & Kính Mờ Xuyên Sáng Thật (`index.css`, `nexus-primitives.tsx`)**:
  - Đặt 3 cụm ánh sáng cực quang dịu phía sau nền xám lam (`#E6EEF6` Light / `#060B14` Dark) để mọi thẻ kính mờ (`backdrop-blur-2xl saturate-185`) hiển thị rõ độ trong suốt, ánh sáng khúc xạ mép trên và viền pha lê `1.5px` sắc nét.
  - Khôi phục phân màu tinh tế cho 6 tông kính pha màu (`.zone-cyan`, `.zone-violet`, `.zone-amber`, `.zone-emerald`, `.zone-indigo`, `.zone-rose`) và khung vùng phân tách `.section-band` — sang trọng, không chói gắt, phân biệt rõ từng vùng trên cả Sáng lẫn Tối.
- **Trang Chủ 4 Tầng Phân Vùng Rõ Ràng (`HomeLanding.tsx`)**:
  - Hộp Học Thử dùng kính mờ Xanh Ngọc nổi bật; 3 Trụ cột Học tập đặt trong khung `.section-band` với 3 thẻ pha màu riêng (Cyan • Violet • Amber); Lộ trình 6 Khối lớp (Indigo) & Thẻ lật 3D (Emerald); Vùng kết cuối Góc Thầy Tùng dùng khối nền tối Obsidian sang trọng tạo tương phản mạnh mẽ.

## v28.0 — Lột Xác Giao Diện Chuẩn Apple / Brilliant.org & Nâng Cấp Phòng Lý Thuyết 20–30 Câu (+50 Câu Ôn Thi Vào 10) — 2026-12-21
- **Lột xác giao diện chuẩn Apple / Brilliant.org (`index.css`, `nexus-primitives.tsx`, `App.tsx`, `HomeLanding.tsx`)**:
  - Loại bỏ hoàn toàn viền cầu vồng dày `2px` / thanh đỉnh `5px` rối mắt, chuyển sang hệ thống **60–30–10 tinh tế**: Chế độ Sáng tinh khiết (`#F8FAFC` / `#FFFFFF`) làm mặc định + Chế độ Tối mượt mà (`#090D16` / `#111827`), viền siêu mảnh `1px`, đổ bóng mềm tự nhiên và **6 Gói Màu chủ đạo sang trọng**.
  - Thiết kế lại **Trang chủ 4 tầng** gọn thoáng đẳng cấp: Editorial Hero + Hộp Học Thử 3-trong-1 sạch sẽ, 3 Trụ cột Học tập (Video+Infographic, Phòng Lý Thuyết & Game 4 Ải, Trình chiếu tự động 3 ảnh MathVerse 3D), Lộ trình 6 Khối lớp + Thẻ lật 3D và Góc Thầy Tùng tối giản.
- **Nâng cấp Phòng Lý Thuyết 20 / 25 / 30 Câu & +50 Câu Ôn Thi Vào 10 (`0031_theory_lab_grade10_and_expansion.sql`, `worker/index.mjs`, `TheoryLabView.tsx`)**:
  - Nạp **+25 câu lý thuyết** cho *Kiến thức vào 10 cơ bản* (`CHP_NC_ONTHI10_ROOT`) và **+25 câu lý thuyết** cho *Các chủ đề Ôn thi vào 10* (`CHP_NC_ONTHI10_EXAM`) lên D1 `--local` & `--remote`.
  - Hỗ trợ chọn **20 / 25 / 30 câu** chẩn đoán cho mọi Chương (tự động tổng hợp câu lý thuyết + thẻ nhớ + câu nhận biết của đúng chương để luôn đủ 20+ câu chẩn đoán chính xác).

## v27.0 — Phòng Lý Thuyết Chẩn Đoán & Đề Xuất Video Học Lại, Khôi Phục Vinacal v25.1 & Tái Cấu Trúc Màu Sắc Mạnh Mẽ — 2026-12-21
- **Tab Mới `Phòng Lý Thuyết` (`/theory-lab` — `0030_theory_lab_checks.sql`, `worker/index.mjs`, `TheoryLabView.tsx`, `StudentPortal.tsx`)**:
  - Cho phép học sinh chọn Chương đúng khối lớp được phân quyền → Làm **Bài Kiểm Tra Lý Thuyết Tổng Hợp (8–10 câu thuần lý thuyết)** → Tự động chẩn đoán tỉ lệ `%` nắm vững, tạo **Thẻ lật 3D ôn ngay các câu vừa làm sai**, và **tự động đề xuất Video bài giảng liên quan trong chính Chương đó** kèm nút 1 chạm **`Xem ngay bài giảng này`** nhảy thẳng vào phát đúng Video đó!
  - Áp dụng migration `0030_theory_lab_checks.sql` (`theory_lab_results`) lên D1 `--local` & `--remote`.
- **Khôi Phục Máy Tính Vinacal Về Bản v25.1 (`MathToolsView.tsx`, xóa `ScientificCalculator.tsx`)**:
  - Đưa mục Máy tính Vinacal về đúng giao diện v25.1 gọn đẹp (2 nút **Mở Cửa sổ nổi cạnh bài học `460×760`** và **Mở Tab mới** tới `vinacalapp.pages.dev`); giữ GeoGebra 3D & 2D chạy trực tiếp.
- **Navbar Menu `Khám phá ▾` & Tái Cấu Trúc Màu Sắc Mạnh Mẽ (`App.tsx`, `index.css`)**:
  - Gom `Công cụ` & `MathVerse` vào dropdown **`Khám phá ▾`** trên Desktop giúp thanh Navbar cực thoáng, 0px che chữ ở `1280×800`.
  - Đẩy độ rực rỡ và đổ bóng có màu (colored shadow) cho cả 6 khu vực `.zone-*` ở cả **Chế độ Sáng** và **Chế độ Tối**.

## v26.0 — Sửa Navbar Không Che Chữ, Máy Tính Khoa Học Nhúng Trực Tiếp, Điền Màu Trọn Ô & Thêm 2 Ảnh 3D Trang Chủ — 2026-12-21
- **Sửa triệt để Navbar bị che chữ (`web/src/App.tsx`)**:
  - Tinh gọn khoảng cách nút tab (`whitespace-nowrap`, `md:overflow-visible`), thu gọn nút phụ bên phải ở màn laptop và ẩn nút `Vào học` khi đã đăng nhập → cả **7 tab** (kể cả **"Giáo viên"**) hiển thị tròn vẹn 100% ở `1280×800` (đã xác minh tự động qua Playwright E2E).
- **Máy Tính Khoa Học THCS Nhúng Trực Tiếp (`web/src/components/ScientificCalculator.tsx`, `MathToolsView.tsx`)**:
  - Tích hợp máy tính khoa học chạy 100% trực tiếp ngay trong Tab **Công cụ** (không bao giờ lỗi từ chối kết nối) với 4 chế độ: *Tính cơ bản & Khoa học (`√`, `x²`, `xʸ`, `sin/cos/tan`, `DEG/RAD`, `S⇔D` đổi phân số tối giản, lịch sử)*, *Giải PT Bậc 2 + Viète*, *Giải Hệ 2 Ẩn* và *ƯCLN • BCNN • Phân tích thừa số nguyên tố*, kèm nút mở **Vinacal gốc** dạng Cửa sổ nổi / Tab mới.
- **Điền Màu Nền Chuyển Sắc Trọn Cả Ô (`web/src/index.css`)**:
  - Nâng cấp `.zone-cyan`, `.zone-emerald`, `.zone-violet`, `.zone-amber`, `.zone-indigo`, `.zone-rose` với nền chuyển sắc pastel dịu mắt trên Light Mode và kính màu sâu trên Dark Mode (không còn nền trắng trơn chỉ tô viền).
- **Thêm 2 Ảnh Minh Họa 3D Trang Chủ (`visual-curriculum.jpg`, `visual-community.jpg`, `HomeLanding.tsx`)**:
  - Bổ sung minh họa 3D cho khu vực **Lộ trình 6 Khối lớp KNTT** và **Bento 5 (Hệ Sinh Thái & Diễn Đàn)**.

## v25.0 — Trình Chiếu Tự Động 3 Ảnh MathVerse 3D, Bộ 4 Ảnh Minh Họa 3D & Tab Mới "Công Cụ Toán" — 2026-12-21
- **Trình chiếu tự động 3 ảnh MathVerse 3D (`MathVerseView.tsx`, `HomeLanding.tsx`, `mathverse-park.jpg`, `mathverse-gallery.jpg`)**:
  - Bổ sung 2 ảnh thực tế mới (*Công viên 3D Vòng đu quay & Kéo Co Tri Thức* + *Phòng Trưng Bày 3D GPS Giao 3 Mặt Cầu / Trung Tâm Bayes / Phòng Tích Phân*) thành trình chiếu tự động chuyển cảnh mỗi 3.8 giây (tạm dừng khi di chuột, có nút Trái/Phải và dải 3 ảnh thu nhỏ) trên cả trang **MathVerse** lẫn Ô tâm điểm Trang chủ.
- **Bộ 4 Ảnh Minh Họa 3D Kính Mờ (`visual-classroom.jpg`, `visual-game-arena.jpg`, `visual-geogebra-3d.jpg`, `visual-calculator.jpg`)**:
  - Nâng cấp trực quan cho Bento 1 (Phòng học Video + Infographic), Bento 4 (Đấu trường XP & Kim Cương) trên Trang chủ và 3 thẻ công cụ Toán.
- **Tab Mới `Công cụ Toán` (`/tools` — `MathToolsView.tsx`, `App.tsx`)**:
  - Tích hợp 3 công cụ học Toán trực tiếp ngay trong khung tương tác (`iframe` + nút Phóng to + nút Mở tab mới): **GeoGebra 3D** (`geogebra.org/classic#3d`), **GeoGebra 2D** (`geogebra.org/classic`) và **Giả lập Máy tính Vinacal** (`vinacalapp.pages.dev`).
  - Bảo toàn quy tắc khóa quyền v21.1 (chưa đăng nhập chỉ hiện 3 tab; đăng nhập mở đủ **7 tab**, tối ưu thanh Mobile trượt ngang gọn gàng `mobileNoOverflow: true`).

## v24.0 — 10 Gói Màu (4 Đa Sắc Nổi Bật) & Đường Viền Đậm 2px Phân Khu Rõ Ràng — 2026-12-21
- **Bổ sung 4 Gói Màu Đa Sắc (tổng 10 gói màu — `web/src/index.css`, `web/src/App.tsx`, `nexus-primitives.tsx`)**:
  - Thêm 4 gói phối 3 màu cực quang rực rỡ: **Cực Quang Đa Sắc (`prism` — mặc định: Cyan × Violet × Rose)**, **Hoàng Hôn Nhiệt Đới (`sunset`)**, **Rừng Ngọc Ánh Kim (`tropical`)**, **Cyber Neon Đa Sắc (`cyber`)**, nâng cấp `AuroraFluidBackground` lên 3 dải cực quang & `BorderBeam` 3 sắc chuyển màu.
  - Tổ chức menu `Gói màu` thành 2 nhóm trực quan (**4 Gói Đa Sắc Nổi Bật** + **6 Gói Đơn Sắc**), hoạt động đầy đủ trên cả **Chế độ Tối** và **Chế độ Sáng**.
- **Đường Viền Đậm `2px` & Thanh Đỉnh Phân Khu Đa Sắc (`HomeLanding`, `StudentPortal`, `MathVerseView`, `ForumView`, `AdminDashboard`)**:
  - Tăng đường viền `.nexus-glass`, `.app-surface` và thanh điều hướng lên **`2px`** rõ nét, bổ sung bộ class `.zone-cyan`, `.zone-emerald`, `.zone-violet`, `.zone-amber`, `.zone-indigo`, `.zone-rose` (`border-2` + `border-t-4`) giúp phân biệt từng khu vực và thẻ Bento rõ ràng tức thì.

## v23.0 — Sửa Triệt Để Lỗi Dark Mode Tối Chữ (Tailwind v4), Hiệu Ứng Liquid Morph & Glassmorphism 5 Tab — 2026-12-21
- **Sửa lỗi gốc rễ Dark Mode tối chữ (`web/src/index.css`)**:
  - Chuyển toàn bộ biến màu trong `@theme inline` sang ánh xạ động `var(--theme-*)` cho cả `:root` (Light Frost Glass) và `.dark` (Dark Obsidian Glass) cùng **6 Sắc Cực Quang**, giúp chữ trắng sáng rõ (`#F2FAFD`) và mặt kính mờ trong suốt thật trên Dark Mode, đồng thời sắc nét 100% khi chuyển sang Light Mode.
- **Hiệu ứng Liquid Morph & Real Glassmorphism (`web/src/components/ui/nexus-primitives.tsx`, `web/src/App.tsx`)**:
  - Bổ sung component **`LiquidMorphOrb`** (khối cầu chất lỏng 3D biến hình mượt tăng tốc GPU) trên Hero, Tâm điểm Bento, trang Đăng nhập Học sinh và MathVerse 3D.
  - Bổ sung hiệu ứng **Morph chuyển tab** mượt mà trong `App.tsx` và nâng cấp đồng bộ kính mờ `.nexus-glass` cho toàn bộ 5 tab (`StudentPortal`, `GameView`, `MathVerseView`, `ForumView`, `AdminDashboard`).
- **Kiểm thử tự động độ tương phản (`web/tests/e2e-cloudflare-fullstack.mjs`)**:
  - Bổ sung assertion đo độ sáng chữ `h1` trên Dark Mode (`luminance > 200`), xác minh không bao giờ tái phát lỗi chữ tối trên nền tối.

## v22.0 — Big Update Giao Diện NEXUS Obsidian Glass & Frost Light Glass (MIT Magic UI / React Bits) — 2026-12-21
- **Hệ Thống Kính Mờ & Sóng Cực Quang (`web/src/components/ui/nexus-primitives.tsx`, `web/src/index.css`)**:
  - Tạo bộ primitive mã nguồn mở theo tư duy **Magic UI** & **React Bits** (MIT): `AuroraFluidBackground` (2 dải sóng cực quang mềm mượt tăng tốc GPU), `MagicGlassCard` (thẻ kính mờ có ánh sáng spotlight theo con trỏ chuột & tùy chọn `BorderBeam` viền sáng chạy), `GlowPillButton`.
  - Hỗ trợ song song **Chế độ Tối Kính Mờ Cực Quang (mặc định `#040B0E` + Cyan Glow)** và **Chế độ Sáng Kính Mờ Tương Phản Cao (`#EFF6F9`)** kèm nút chuyển Sáng/Tối rõ ràng trên thanh điều hướng.
  - Nâng cấp bộ màu thành **6 Sắc Cực Quang**: *Xanh Cyan NEXUS (mặc định)*, *Ngọc Lục Bảo*, *Xanh Đại Dương*, *Tím Vũ Trụ*, *Vàng Kim Năng Lượng*, *Hồng Ruby Cực Quang*.
- **Floating Glass Pill Navbar & Trang Chủ Bento 5 Ô NEXUS (`web/src/App.tsx`, `web/src/components/HomeLanding.tsx`)**:
  - Nâng cấp thanh điều hướng thành **Floating Obsidian/Frost Glass Pill** nổi thanh thoát, giữ nguyên cơ chế khóa 3 tab / 6 tab (v21.1).
  - Thiết kế lại Trang chủ chuẩn bố cục NEXUS: Hero khí quyển 2 cột + Cửa sổ Kính Mờ nổi 3D (chứa Hộp Học Thử 3-trong-1) và **Lưới Bento 5 Ô bất đối xứng** với ô tâm điểm **MathVerse 3D & Kho Game 4 Ải** phát sáng `BorderBeam` ở trung tâm, sơ đồ nối mạch phát sáng và biểu đồ tiến độ XP.
  - Đồng bộ bề mặt kính mờ `.nexus-glass` / `.app-surface` cho toàn bộ 6 tab (`StudentPortal.tsx`, `MathVerseView.tsx`, `GameView.tsx`, `ForumView.tsx`, `AdminDashboard.tsx`).

## v21.1 — Khóa Hiển Thị Các Tab Nâng Cao Khi Chưa Đăng Nhập — 2026-12-20
- **Ẩn & Khóa Tab Trước Đăng Nhập (`App.tsx`, `HomeLanding.tsx`, `StudentPortal.tsx`, `AdminDashboard.tsx`, `worker/index.mjs`)**:
  - Khi chưa đăng nhập, thanh điều hướng (Desktop & Mobile `grid-cols-3`) chỉ hiển thị và cho phép hoạt động 3 tab: **Trang chủ**, **Học sinh** (đăng nhập) và **Giáo viên**.
  - Các tab **Trò chơi**, **MathVerse 3D** và **Diễn đàn** tự động ẩn và bị chặn truy cập trực tiếp qua URL (`/game`, `/mathverse`, `/forum`) cho đến khi Học sinh hoặc Giáo viên đăng nhập thành công (tự động mở khóa ngay lập tức đủ 6 tab mà không cần tải lại trang).
  - Trên Trang chủ, link ngoài dẫn sang Vũ Trụ 3D MathVerse cũng được ẩn thay bằng nút **`Đăng nhập Học sinh để mở MathVerse 3D`** khi chưa đăng nhập.

## v21.0 — Tab MathVerse 3D: Trang Review Vũ Trụ Toán Học 3D & Thẻ Nổi Bật Trên Trang Chủ — 2026-12-20
- **Trang Review Vũ Trụ Toán Học 3D (`web/src/components/MathVerseView.tsx`, `web/src/assets/mathverse-hero.jpg`)**:
  - Tạo trang công khai `/mathverse` (không yêu cầu đăng nhập) trình bày theo 4 tầng EdTech Studio:
    1. **Hero Showcase 16:9**: Hiển thị hình ảnh Bảo tàng Ngôi Sao 3D & nhân vật hướng dẫn kèm nút CTA mở toàn màn hình `https://dttung210.github.io/tungmathverse/` trong tab mới (`target="_blank" rel="noopener noreferrer"`).
    2. **Review Nổi Bật (Bento 2×2)**: Bảo tàng Ngôi Sao 3D, **Phòng A • 35 Kỳ Quan Toán Học**, **Phòng B • 5 Sa Bàn & 63 Bài Học**, và **Điều Khiển Mượt Trên PC & Mobile**.
    3. **Hướng Dẫn Tham Quan Nhanh 3 Bước** + **Banner CTA Cuối Trang**.
- **Thanh Điều Hướng & Trang Chủ (`web/src/App.tsx`, `web/src/components/HomeLanding.tsx`)**:
  - Thêm mục **`MathVerse`** (icon khối 3D `Box`, pill `bg-cyan-600`) ngay cạnh `Trò chơi` trên Top Studio Bar và Mobile Bottom Navigation (`grid-cols-6`, kiểm thử `mobileNoOverflow: true` tại `390×844`).
  - Thêm khối **Tham Quan Vũ Trụ Toán Học 3D — Tùng MathVerse** kèm ảnh preview & 2 nút hành động (`Vào MathVerse 3D` + `Xem Review & Hướng dẫn`) ngay trên Trang chủ.

## v20.0 — Big Update Kho Game: Ải 1 Ghép Cặp 8 Thẻ (2 Đợt • 5 Phút), Hướng Dẫn Kiếm Sao, Điểm Danh 7 Ngày & Đề Thi Thử 15 Phút — 2026-12-20
- **Nâng cấp Ải 1 — Ghép Cặp Lý Thuyết (`worker/index.mjs`, `GameCampaignPlayer.tsx`)**:
  - Tăng từ `4` → **`8 cặp thẻ`** (tự động chia thành **2 đợt, mỗi đợt 4 cặp** để giữ màn hình thoáng & dễ chạm trên điện thoại) + `8 câu Đúng/Sai`, nâng thời gian lên **`5 phút (300s)`**.
- **Hệ thống Sao (`⭐`) & Hướng dẫn Kiếm Sao (`GameView.tsx`, `GameGuideModal.tsx`, `worker/index.mjs`)**:
  - Bổ sung bảng **Hướng dẫn Cách Kiếm Sao (`1⭐ / 2⭐ / 3⭐`)** trong `Sổ Tay Hướng Dẫn` và nút `?` mở nhanh ngay trên ô **`TỔNG SAO`** của HUD.
  - Tự động đồng bộ & nâng mức Sao (`1–3⭐`) khi học sinh hạ Boss Ải 4 thành công.
- **2 Chế độ mới trong Kho Game (`0029_game_v20_checkin.sql`, `worker/index.mjs`, `GameView.tsx`, `api.ts`)**:
  - **Rương Kho Báu Điểm Danh 7 Ngày (`POST /api/game/checkin`)**: Điểm danh 1 chạm nhận thưởng tăng dần (`+5 → +10 → +15 → +20 → +25 → +30 💎`, Ngày 7 mở Rương Vàng **`+60 💎 & +50 XP`**).
  - **Đề Thi Thử 15 Phút Toàn Khối (`mode = 'mock_exam'`)**: 15 câu hỏi trộn từ Dễ → Khó trên toàn bộ các chương đúng khối lớp học sinh, đồng hồ `15:00`, thưởng `+30 XP, +15 💎`.

## v19.2 — Sửa Lỗi Không Qua Được Ải 4 Khi Hạ Boss Sớm (Stale Closure Fix) — 2026-12-20
- **Sửa lỗi gốc rễ ở Ải 4 & Ải 3 (`GameCampaignPlayer.tsx`)**:
  - Truyền trực tiếp `nextBossHp` và `nextHearts` vào `finishStage(...)` thay vì đọc state cũ từ closure — khắc phục hoàn toàn lỗi học sinh đánh Boss tụt về `0 HP` trong 5–7 câu vẫn bị chấm `passed = false` ("Chưa qua Ải 4").
  - Sửa hiển thị tên Nhiệm vụ ẩn (`q.name || q.title`) trên màn hình tổng kết.

## v19.1 — Rà Soát 100% Đáp Án 2.496 Câu Hỏi & Dọn Sạch 78 Lỗi Phương Án — 2026-12-20
- **Kiểm định toàn bộ 2.496 câu hỏi `published`** trên D1 Production: xác nhận **0 câu sai đáp án**, **0 câu thiếu hình vẽ**.
- **Áp dụng migration `0028_game_questions_v20_clean_opts.sql`** lên D1 `--local` & `--remote`: sửa câu trùng giá trị phương án `GQ_K8_VII_06` (`-0 → -2`) và dọn sạch 77 câu sót đuôi `\item[]` / `\end{itemize}\vspace{2pt}` trong `opt_a..d`.

## v19.0 — Big Update: Đồng Hồ 3 Phút Toàn Diện, Điều Phối 3 Cấp Độ, Khóa Đúng Khối Lớp, +391 Câu Hỏi & 6 Gói Màu Sắc Tương Phản — 2026-12-20
- **Bổ sung +391 câu hỏi Toán 6–9 & Cân bằng A/B/C/D (`0027_game_questions_v19_tiered_bank.sql`, `generate-v19-tiered-questions.mjs`)**:
  - Bổ sung 391 câu `medium` & `hard` kiểm chứng đáp số 100% phủ khắp 39 chương KNTT Toán 6–9 (tổng **2.496 câu sạch**).
  - Cân bằng tỉ lệ đáp án đúng trên toàn kho về **~25% mỗi chữ cái (`A: 632, B: 624, C: 609, D: 631`)** và bổ sung `avoidConsecutiveSameCorrectOpt` trên Server chống lặp quá 2 câu liên tiếp trùng 1 đáp án.
- **Điều phối 3 Cấp độ, Đồng hồ 3 Phút (`180s`) & Tăng Số Câu (`worker/index.mjs`, `GameCampaignPlayer.tsx`, `GameView.tsx`, `GameGuideModal.tsx`)**:
  - **Đồng hồ đếm ngược 3 phút (`03:00`)** áp dụng cho **MỌI Ải (1–4)** và **MỌI chế độ** (`Đấu trường Chặng`, `Siêu tốc`, `Leo Tháp`, `Đấu Boss`), tự động nộp bài khi hết giờ.
  - Tăng số lượng câu mỗi màn: **Ải 1** (`4 cặp + 8 câu Đúng/Sai`), **Ải 2** (`18 câu`), **Ải 3** (`10 tầng`), **Ải 4 Boss** (`12 câu`), **Đấu trường Chặng** (`12 câu`).
  - Điều phối độ khó chuẩn 3 cấp (`selectTieredQuestions`): **Tân Binh** (`70% Dễ + 30% TB`), **Cao Thủ** (`65% TB + 35% Khó`), **Huyền Thoại** (`70% Khó + 30% TB`).
- **Khóa quyền Kho Game đúng khối lớp của học sinh (`worker/index.mjs`)**:
  - Hàm `getStudentAllowedGameGrades` lọc `/api/game/hub` và chặn cứng `403 Forbidden` trên `/api/game/round` & `/api/game/campaign/stage` nếu học sinh cố mở bài tập thuộc khối lớp chưa được phân quyền.
- **6 Gói Màu Sắc Sặc Sỡ Tương Phản Chữ Tối Đa (`index.css`, `App.tsx`)**:
  - Bổ sung thêm 2 gói màu rực rỡ (**Hồng Ruby Rực Rỡ** & **Cực Quang Neon**) nâng tổng lên **6 Gói Màu** đồng bộ cả 5 Tab, nâng tương phản chữ & viền Dark Mode (`#F8FAFC` / `#E2E8F0` / `#3B4D6B`).

## v18.0 — Big Update: Kho Game 120s, Lộ Trình 3 Cấp Độ, Rà Soát & Bổ Sung +222 Câu Hỏi & Đồng Bộ Thiết Kế 5 Tab — 2026-12-20
- **Rà soát & Bổ sung Kho câu hỏi Toán 6–9 (`0026_game_questions_v18_expansion.sql`, `audit-and-fix-game-questions.mjs`, `generate-v18-questions.mjs`)**:
  - Rà soát 100% 1.975 câu hiện có: tự động làm sạch **77 câu** bị sót mã `\begin{itemize}...`, ẩn **92 câu** trùng lặp đề trong cùng chương, xác nhận 0 lỗi KaTeX & 0 trùng đáp án.
  - Bổ sung **222 câu hỏi mới** chuẩn SGK KNTT Toán 6–9 tính toán kiểm chứng tự động (`Toán 6`: +90 lấp đầy Chương II Tính chia hết, Chương VII Số thập phân & Chương VI Phân số; `Toán 7`: +42; `Toán 8`: +44; `Toán 9`: +46) → tổng **2.105 câu hỏi sạch**.
- **Kho Game (`GameCampaignPlayer.tsx`, `GameView.tsx`, `GameGuideModal.tsx`, `worker/index.mjs`)**:
  - Tăng thời gian `Ải 2 • Đường Đua Tia Chớp` & chế độ `Siêu tốc` từ **60s → 120s (2 phút)**, thưởng chuỗi 3 câu đúng **`+5s`**, nới Nhiệm vụ ẩn Tia Chớp từ **35s → 75s**.
  - Bổ sung **Thanh lộ trình chỉ dẫn mở khóa 3 Cấp độ** (`🌱 Tân Binh → ⚡ Cao Thủ → 🔥 Huyền Thoại`) ngay trên Bản đồ 4 Ải & mục hướng dẫn chi tiết trong `Luật 4 Ải`.
- **Hệ thống Thiết kế EdTech Studio Thống Nhất 5 Tab (`index.css`, `StudentPortal.tsx`, `GameView.tsx`, `ForumView.tsx`, `AdminDashboard.tsx`)**:
  - Chuẩn hóa đồng bộ `.studio-header` (`var(--hero-gradient)`), `.app-surface` (`var(--color-card)` + `var(--color-border)`) và `.studio-zone` giúp cả 5 Tab đồng bộ màu sắc theo 4 Gói Màu Sắc trên Light Mode, Dark Mode và Mobile PWA.

## v17.0 — Bổ Sung `+5 💎` Tự Cày & Tăng Gấp Đôi (`x2`) Giá Đổi Phần Thưởng — 2026-12-20
- **Thưởng `+5 💎` cho học tập & tự cày (`0025_daily_farm_diamonds.sql`, `worker/index.mjs`)**:
  - **Xem xong Video lần đầu**: nhận **`+10 XP` + `+5 💎`** (không giới hạn).
  - **Ôn tập Thẻ lật Lý thuyết / Chơi lại Chặng & Ải Cấp 1 (đạt ≥ 50%)**: nhận **`+10 XP` + `+5 💎`** tối đa **5 lượt/ngày** (các lượt sau vẫn nhận `+10 XP`).
- **Tăng độ khó đổi phần thưởng (`worker/index.mjs`, `api.ts`)**:
  - Tăng gấp 2 lần (`x2`) toàn bộ giá Kim cương trong cửa hàng: Khung Avatar (`300 – 5.000 💎`), Danh hiệu VIP (`800 – 4.000 💎`), Linh vật (`1.000 – 3.600 💎`), Nền Hồ Sơ (`1.600 – 6.000 💎`), Bảo Vật Huyền Thoại (`2.000 – 7.000 💎`).

## v16.0 — Big Update: Hệ Thống 4 Gói Màu Sắc & Phân Khu Tương Phản Cao Toàn Web — 2026-12-19
- **4 Gói Màu Sắc đồng bộ toàn 5 Tab (`index.css`, `App.tsx`)**:
  - Bổ sung nút **`Gói màu`** ngay cạnh nút Sáng/Tối trên thanh điều hướng cho phép chọn **Ngọc Lục Bảo (mặc định), Xanh Đại Dương, Tím Hoàng Gia, Cam Năng Lượng** — tự động đổi màu chủ đạo, nút bấm, thanh tiến độ và Hero Gradient trên cả Light & Dark Mode.
- **Phân chia khu vực rõ ràng, tương phản cao (`HomeLanding.tsx`)**:
  - **Vùng 1**: Hero nền Gradient đậm theo Gói màu đang chọn ↔ Hộp Học Thử 3-trong-1 nền tách lớp tương phản, kèm 4 thẻ Metrics viền màu riêng biệt.
  - **Vùng 2**: Lộ trình 6 khối lớp với **Header Banner màu đậm** đổi theo từng khối lớp.
  - **Vùng 3**: Hệ sinh thái 4 trong 1 đặt trên nền vùng tách lớp (`--zone-surface`) với **4 Dải Tiêu Đề Màu Đậm riêng biệt** (Primary, Lục Bảo, Vàng Cam, Chàm Tím) + viền 2px sắc nét.

## v15.0 — Big Update: Giao Diện Trang Chủ Toàn Diện Kiểu Học Viện Brilliant / Khan Academy — 2026-12-19
- **Hero Sáng Thoáng & Hộp Học Thử 3-trong-1 (`HomeLanding.tsx`)**:
  - Tái cấu trúc Hero theo phong cách Light Editorial sạch sẽ, tương phản cao trên cả Light/Dark Mode.
  - Bổ sung **Hộp Học Thử 3-trong-1** ngay trên Trang chủ: `Giải nhanh` (trắc nghiệm KaTeX tức thì), `Infographic` (tóm tắt công thức & mẹo nhớ) và `Lật thẻ` (thẻ 3D lật mặt trước/sau).
- **Cá nhân hóa thông minh & Bảo mật (`worker/index.mjs`, `HomeLanding.tsx`)**:
  - Thêm endpoint `GET /api/home/summary` trả `200 OK` an toàn: khi học sinh đã đăng nhập, Trang chủ tự động hiển thị **Thẻ chào mừng kèm Level, XP, Kim cương, nút "Tiếp tục học bài"** và **Bảng Vàng Top 3 Tuần** (ẩn hoàn toàn với khách chưa đăng nhập).
- **Lộ trình 6 Khối lớp, Bento 4 Phân hệ & Góc Thầy Tùng**:
  - Tinh gọn toàn bộ 4 tầng nội dung theo chuẩn Studio Card sắc nét, thoáng mắt trên cả Desktop & Mobile PWA.

## v14.0 — Big Update: Giao Diện EdTech Studio Cao Cấp & Đấu Trường Game Chiều Sâu 3 Cấp Độ — 2026-12-19
- **Giao diện EdTech Studio Cao Cấp (`index.css`, `App.tsx`, `HomeLanding.tsx`)**:
  - Tinh chỉnh bảng màu Sáng (`#F5F8FA` / `#FFFFFF` / `#DCE6EC` / `#0B4F50` / `#D97706`) và Tối (`#09111E` / `#121E31` / `#27364F`) sắc nét, tương phản cao.
  - Nâng cấp thanh điều hướng trên cùng thành **Top Studio Bar** mảnh, tràn viền (`max-w-[1440px]`), mở rộng không gian hiển thị chính.
  - Bổ sung **Dải số liệu Academy Metrics Bar** ngay dưới Hero Trang chủ (`2.073+ Câu hỏi`, `39 Chương SGK`, `160+ Trang Infographic`, `100% Miễn phí`).
- **Đấu trường Game Chiều Sâu theo Chương (`0024_game_v14_depth.sql`, `worker/index.mjs`, `api.ts`, `GameView.tsx`, `GameCampaignPlayer.tsx`)**:
  - **Cốt truyện & Boss riêng theo từng Chương (`getChapterLore`)**: Hiển thị tên Vùng đất, tên Boss & câu khiêu chiến riêng trên Bản đồ 4 Ải.
  - **Đường mòn Phiêu lưu SVG (Adventure Winding Path)**: Kết nối trực quan 4 Ải trên màn hình lớn với trạng thái Hoàn thành / Đang mở / Khóa.
  - **3 Cấp độ Thử thách mỗi Chương**: `Cấp 1: Tân Binh` → `Cấp 2: Cao Thủ` (`+40 XP, +20 💎` ở Ải 4) → `Cấp 3: Huyền Thoại` (`+80 XP, +35 💎` + `👑 Vương Miện Chương`).
  - **3 Nhiệm vụ Ẩn mỗi Chương (`+15 💎` mỗi nhiệm vụ)**: Đạt Combo x4 (`combo_4`), Giữ nguyên 3 Tim ở Ải 3/4 (`full_hearts`), Vượt Ải 2 dưới 35s (`speed_runner`).

## v13.0 — Big Update: Tự Cày +10 XP (Video & Ôn Tập), BXH Toàn Bộ Học Sinh Kèm Avatar Lấp Lánh & Bình Luận Ảnh Diễn Đàn — 2026-12-19
- **Tách bạch Xếp hạng Lần 1 & Cơ chế Tự Cày `+10 XP` (`0023_big_update_v13_xp.sql`, `worker/index.mjs`, `StudentPortal.tsx`, `GameView.tsx`, `GameCampaignPlayer.tsx`)**:
  - **Xem xong Video (`POST /api/student/progress`)**: Đánh dấu đã xem mỗi video lần đầu tự động thưởng **`+10 XP`** kèm thông báo nổi `⚡ +10 XP Học Tập!`.
  - **Ôn tập / Chơi lại Chặng & Lật thẻ Lý thuyết**: Hoàn thành đạt ≥ 50% (chơi lại Chặng/4 Ải) hoặc hoàn thành 100% bộ thẻ lý thuyết được thưởng **`+10 XP`** cày Level 1–100 (giữ nguyên điểm xếp hạng Lần 1).
- **Bảng Xếp Hạng hiển thị Toàn bộ Học sinh & Avatar Lấp Lánh (`worker/index.mjs`, `GameView.tsx`)**: Hiển thị 100% học sinh đang hoạt động (`LEFT JOIN`), trưng bày đầy đủ **Khung Avatar Lấp Lánh (≥ 1.000 💎)**, Linh vật & Danh hiệu VIP trên cả **Bục Top 3 Podium** lẫn từng dòng danh sách.
- **Diễn đàn (`ForumView.tsx`)**: Nâng cấp ô bình luận với nút **`📷 Ảnh`** rõ ràng và hỗ trợ **dán ảnh trực tiếp (`Ctrl + V`)** cho cả Giáo viên & Học sinh.

## v12.2 — Thêm Nút Xóa Học Sinh Vĩnh Viễn Trong Tab Giáo Viên → Học Sinh — 2026-12-18
- **Backend (`POST /api/admin/students/delete`)**: Xóa sạch tài khoản học sinh cùng toàn bộ phiên đăng nhập, phân quyền, tiến độ video, hỏi đáp, điểm XP/Kim cương và bài đăng diễn đàn liên quan (chỉ áp dụng `role = 'student'`, yêu cầu xác nhận).
- **Frontend (`AdminDashboard.tsx`)**: Bổ sung nút đỏ **`Xóa`** ngay cạnh nút `Thu hồi phiên` trong danh sách học sinh, có hộp thoại xác nhận an toàn trước khi xóa.

## v12.1 — Tối Ưu Giao Diện & Nút Cài App PWA Cho Điện Thoại Android & iPhone — 2026-12-18
- **Hiển thị nút `Cài App` ngay trên điện thoại (`App.tsx`)**: Hỗ trợ cài đặt 1 chạm trên Android Chrome (`beforeinstallprompt`) và mở **Modal Hướng Dẫn 2 Bước Trực Quan cho iPhone Safari** (`Chia sẻ ↑ → Thêm vào MH chính`); tự động ẩn nút khi đã mở từ App ngoài màn hình chính.
- **Chuẩn hóa Icon & Giao diện toàn màn hình Standalone (`manifest.webmanifest`, `index.html`, `index.css`)**: Dùng logo `512x512` Toán Thầy Tùng (`apple-touch-icon`), bổ sung `viewport-fit=cover`, Safe-Area cho tai thỏ iPhone & thanh vuốt đáy Android, chống giật kéo tải lại trang (`overscroll-behavior-y: contain`).

## v12.0 — Big Update: Thông Báo Lớp, Chuyên Cần, Giải Đấu Tuần, Thẻ Chiến Binh, Ghim Lời Giải Chuẩn & PWA — 2026-12-18
- **Thông báo Ghim Toàn Lớp & Chuyên Cần (`0022_big_update_v12.sql`, `AdminDashboard.tsx`, `HomeLanding.tsx`, `StudentPortal.tsx`)**: Giáo viên đăng thông báo màu sắc nổi bật ghim đầu Trang chủ & Cổng Học sinh; bảng Chuyên cần theo dõi % video đã học, XP Game và trạng thái `Chăm chỉ / Cần nhắc nhở`.
- **Giải Đấu Tuần (`x1.5 💎`), Thẻ Chiến Binh & Popup Lên Cấp (`GameView.tsx`, `GameCampaignPlayer.tsx`)**: Tự động chọn 1 Chương mỗi tuần thưởng `x1.5` Kim cương; bấm vào tên bạn trên Bảng Xếp Hạng xem đầy đủ Khung lấp lánh, Linh vật, Nền Hồ sơ & Tủ Bảo Vật Huyền Thoại; bung huy hiệu `🎉 LÊN CẤP LV. X!` khi vượt mốc 300 XP.
- **Diễn đàn (`ForumView.tsx`)**: Bộ lọc **`Chưa có lời giải`** & nút **`Ghim chuẩn`** dành riêng cho Giáo viên đưa Lời Giải Chuẩn lên đầu bài viết.
- **PWA App & Service Worker (`web/public/sw.js`, `main.tsx`, `App.tsx`)**: Đệm thông minh các tệp tĩnh `/assets/*` giúp mở web siêu nhanh và hỗ trợ nút **`Cài App`** lên điện thoại/PC.

## v11.1 — Kho Phần Thưởng Cao Cấp Trong Game: Nền Hồ Sơ Hoàng Gia & Tủ Bảo Vật Huyền Thoại (`1.000 – 3.500 💎`) — 2026-12-18
- **Loại bỏ hoàn toàn mục Phiếu Đổi Quà Thực Tế trên lớp** (miễn trực nhật, cộng điểm miệng...) và thay bằng **2 bộ phần thưởng ảo cao cấp đẳng cấp Game**:
  - **6 Giao Diện Nền Hồ Sơ Cao Cấp (`0 – 3.000 💎`, `POST /api/game/shop/banner`)**: Thay đổi trực tiếp màu sắc & hiệu ứng sao lấp lánh trên thanh Hồ sơ HUD (Bão Tố Sấm Sét, Dung Nham Phượng Hoàng ✨, Dải Ngân Hà Cực Quang ✨, Cung Điện Hoàng Kim ✨, Đế Chế Kim Cương Chí Tôn ✨).
  - **5 Bảo Vật Huyền Thoại Toán Học (`1.000 – 3.500 💎`)**: La Bàn Pythagore Hoàng Kim, Quả Cầu Pha Lê Hình Học, Thánh Kiếm Phương Trình, Ngọc Rồng Thủ Khoa và Vương Miện Đế Vương Toán Học — cấp mã chứng nhận `BV-XXXXXX` và trưng bày phát sáng vĩnh viễn trên Hồ sơ học sinh.

## v11.0 — Big Update: Level 1–100, Kho Báu Lấp Lánh 1.000–2.500 💎, Kho 2.073 Câu Hỏi & Nút `× Reset` Thành Tích — 2026-12-18
- **Hệ thống Level 1 → 100 (`300 XP / Level`)**: Hiển thị huy hiệu `LV. X`, thanh tiến độ `xp / 300 XP` và 10 bậc danh hiệu tự động trên HUD hồ sơ & Bảng Xếp Hạng (`api.ts`, `GameView.tsx`).
- **Kho Báu Đa Dạng & Khó Nhằn (`0019_game_v11_pets_levels.sql`, `worker/index.mjs`, `GameView.tsx`)**:
  - **12 Khung Avatar (`0 → 2.500 💎`)**: Mọi khung từ **`1.000 💎` trở lên** phát **hào quang & ngôi sao lấp lánh** xoay quanh Avatar trên toàn hệ thống.
  - **4 Linh vật đồng hành (`500 → 1.800 💎`)**: Bay lơ lửng cạnh khung Avatar (`POST /api/game/shop/pet`).
  - **6 Danh hiệu VIP (`400 → 2.000 💎`)** và **5 Phiếu Đổi Quà Thực Tế trên lớp (`600 → 2.500 💎`)**.
- **Loại bỏ hoàn toàn chức năng `Gợi ý`**: Gỡ triệt để nút Gợi ý khỏi cả Frontend lẫn Backend API `/api/game/lifeline`.
- **Mở rộng Kho Câu Hỏi Trò Chơi lên `2.073` câu (`0020_game_extra_questions_v11.sql`)**: Bổ sung **+468 câu hỏi mới** chuẩn SGK Toán 6–9 KNTT (12 câu mới / chương × 39 chương, đã kiểm duyệt KaTeX strict).
- **Nút `× Reset` trong tab Giáo viên → Đấu trường XP (`AdminDashboard.tsx`, `POST /api/admin/arena/reset-student`)**: Loại bỏ học sinh khỏi bảng thành tích và đặt lại toàn bộ XP, Level, Kim cương, Sao, Huy chương về `0`.

## v10.2 — Sân Khấu Hoạt Ảnh 2D Vượt Chướng Ngại Vật Bên Phải Khung Câu Hỏi (`/game`) — 2026-12-18
- **Bố cục 2 cột rộng (`GameCampaignPlayer.tsx`, `GameView.tsx`)**: Mở rộng màn hình chơi game lên `max-w-6xl`, đặt **Sân khấu Hoạt ảnh 2D** cố định bên phải khung câu hỏi (`lg:sticky lg:top-24`) trên máy tính và tự động xếp gọn lên trên ở điện thoại (không tràn ngang).
- **4 kịch bản vượt chướng ngại vật 2D phản ứng tức thì (`GameBattleStage.tsx`)**:
  - **Ải 1 (Ghép cặp + Đúng/Sai) & Đấu trường Chặng**: Xe đua SVG mang Avatar học sinh phụt lửa Nitro nhảy vọt vượt qua cột rào chắn (`VƯỢT RÀO THÀNH CÔNG! ✨`) khi đúng, hoặc đâm sầm vào cột (`ĐỤNG CỘT RÀO CHẮN! 💥`) kèm rung khung hình khi sai.
  - **Ải 2 (Siêu tốc 60s)**: Phi thuyền bắn tia laser phá tan thiên thạch (`BẮN TAN THIÊN THẠCH! ⚡` + `+3 GIÂY SIÊU TỐC!`) khi đúng, hoặc va trúng thiên thạch (`VA THIÊN THẠCH! 💥`) khi sai.
  - **Ải 3 (Tháp 3 Tim)**: Tòa tháp 6 tầng dựng dọc — nhân vật nhảy búng lên tầng trên khi đúng, dính bẫy đá rơi 🪨 (`-1 ❤️`) khi sai, hoặc bung vòng **🛡️ Khiên Bảo Vệ** đỡ đòn.
  - **Ải 4 (Đại Chiến Boss 2D)**: Sàn đấu dọc trực diện Chiến Binh phóng tia sét vs Đại Boss phóng cầu lửa + Khiên đỡ đòn.

## v10.1 — Hoạt Ảnh Nhân Vật Vượt Chặng Đua, Leo Tháp & Ăn Mừng Chiến Thắng (`/game`) — 2026-12-18
- **Hoạt ảnh nhân vật di chuyển trong lúc chơi (`GameBattleStage.tsx`, `GameCampaignPlayer.tsx`)**:
  - **Chặng đua / Ải 1**: Nhân vật mang khung Avatar của học sinh thực sự chạy nhún nhảy tiến dọc đường đua về phía **Cờ Đích 🏁** (và thu thập **Ngọc Kiến Thức 💎** khi ghép cặp lý thuyết).
  - **Đường đua Tia Chớp 60s (Ải 2)**: Nhân vật bứt tốc kèm tia sét ⚡, hiệu ứng Combo và `+3 GIÂY! ⚡`.
  - **Tháp Thử Thách 3 Tim (Ải 3)**: Sơ đồ **6 Tầng trực quan** có nhân vật nhảy từng bậc lên tầng đang đứng hướng tới **Chìa Khóa Boss 🗝️**.
- **Sân khấu Ăn Mừng Chiến Thắng (`GameVictoryCelebration` tích hợp vào `GameCampaignPlayer.tsx` & `GameView.tsx`)**:
  - Nhân vật anh hùng nhảy ăn mừng liên tục cùng Vương miện/Cúp vàng 🏆, **16 hạt pháo giấy bung tỏa**, hiệu ứng **mở khóa Ải kế tiếp (`🔒 → 🔓`)**, 3 ngôi sao vàng bật nảy lần lượt và nhân vật nạp năng lượng (`💪`) khích lệ khi thử lại.

## v10.0 — Vương Quốc Toán Học: Siêu Trò Chơi Liên Hoàn 4 Ải Theo Chương & Kho Báu Đổi Quà (`/game`) — 2026-12-18
- **Liên kết bắt buộc 4 Ải theo từng Chương (`GameCampaignPlayer.tsx`, `GameView.tsx`, `0018_campaign_4_stages_rewards.sql`)**:
  - Bỏ 4 ô chế độ rời rạc, thay bằng **Bản đồ 4 Ải khóa/mở nối tiếp**: **Ải 1 — Khai Phá Lý Thuyết** (Ghép 4 cặp công thức từ kho Lý thuyết + 4 câu Đúng/Sai) → mở **Ải 2 — Đường Đua Tia Chớp 60s** (trộn Trắc nghiệm + Đúng/Sai, Combo +3s) → mở **Ải 3 — Tháp Thử Thách 3 Tim** (6 tầng tăng độ khó lấy Chìa khóa Boss) → mở **Ải 4 — Đại Chiến Boss Chương 2D** (tổng hợp 3 dạng câu hỏi, hạ Boss nhận **🏅 Huy Chương Vàng Chương** + `+100 XP` + `+40 💎`).
- **Kho Báu Phần Thưởng & Vật Phẩm Giá Trị Cao (`api.ts`, `worker/index.mjs`)**:
  - Bổ sung 6 Vật phẩm chiến đấu (thêm **🛡️ Khiên Bảo Vệ** đỡ 1 đòn sai & **⚡ Đòn Chí Mạng x2**), **8 Khung Avatar** (tới 500 💎), **3 Danh Hiệu VIP** gắn cạnh tên trên Bảng Vàng, **15 Huy hiệu** và **3 Phiếu Đổi Quà Thực Tế** cấp mã phiếu `QUAT-XXXXXX` để nhận thưởng trên lớp.

## v9.0 — Siêu Trò Chơi Liên Hoàn 3 Vòng, Hướng Dẫn Chơi & Hoạt Ảnh Đấu Boss 2D (`/game`) — 2026-12-18
- **Sổ Tay Hướng Dẫn Chơi Trực Quan (`GameGuideModal.tsx`)**: Mở ngay bằng nút **Hướng dẫn chơi** trên Sảnh Game, trình bày rõ vòng lặp liên kết 3 vòng, luật Đúng/Sai khi Đấu Boss và quy tắc Kim cương ảo.
- **Sân Khấu Hoạt Ảnh Chiến Đấu 2D (`GameBattleStage.tsx`)**:
  - **Đấu Boss**: Chiến Binh phóng Tia Sét ⚡ trừ `-15 HP` (hoặc đòn chí mạng **`CRIT -25 HP! 🔥`** khi Combo ≥ 3), Boss rung lắc trúng đòn; trả lời sai Boss phản đòn Cầu Lửa 🔥 làm Chiến Binh rung đỏ mất `-1 ❤️` và hiện lời giải KaTeX tức thì; hạ Boss về `0% HP` nhận rương `+25 💎`.
  - **Siêu tốc 60s / Leo Tháp 3 Tim / Đấu trường Chặng**: Bổ sung hiệu ứng `+3 GIÂY! ⚡` bay lên khi Combo x3, thanh tầng tháp trực quan và thanh tiến độ cột mốc đồng bộ.
- **Liên kết chặt chẽ 3 vòng (`GameView.tsx`)**: Thanh Hành trình Liên Hoàn hướng dẫn học sinh đi **Vòng 1 Chiến dịch Chặng (XP + 3⭐) → Vòng 2 Phòng Luyện Công (cày 💎 & Vật phẩm) → Vòng 3 Hạ Đại Boss (+25 💎)**, đồng thời mở khóa vật phẩm `Hồi 1 Tim` trong cả Đấu Boss lẫn Leo Tháp.

## v8.0 — Big Update: Sửa Triệt Để Dark Mode, Trang Home Tương Phản Mạnh & Web Game 4 Chế Độ — 2026-12-18
- **Hệ màu 3 lớp tương phản cao Light/Dark (`index.css`, `App.tsx`)**: Khắc phục hoàn toàn lỗi Dark Mode bị chìm khung bằng nền Navy `#0B1120`, thẻ nổi `#162033`, khối con `#1E293B`, viền `#334155` và chữ trắng sáng `#F8FAFC`; Light Mode dùng nền `#E8EEF2` làm nổi bật tuyệt đối các khối màu.
- **Trang Home phân vùng bằng Dải Tiêu Đề Màu Đậm (`HomeLanding.tsx`)**: Mỗi khối lớp ở Vùng 2 và mỗi thẻ phân hệ ở Vùng 3 đều có dải Header phủ màu đậm chữ trắng tách biệt rõ ràng ở cả Chế độ Sáng lẫn Chế độ Ban đêm.
- **Cổng Web Game Toán Học Hoàn Chỉnh (`GameView.tsx`, `worker/index.mjs`, `0017_game_portal_v8.sql`)**:
  - Bổ sung 4 chế độ chơi độc lập: **Đấu trường Chặng (Lần 1 tính XP/3⭐)**, **Siêu tốc 60 giây (Combo +3s)**, **Leo Tháp Sinh Tồn (3 Tim ❤️❤️❤️)** và **Đấu Boss Chương (Thanh máu HP)**.
  - Tích hợp **Chế độ Toàn màn hình Game**, **Nhiệm vụ Hàng ngày (+20/+30/+50 💎)**, **Chuỗi ngày học 🔥**, **Vật phẩm Trợ giúp bằng Kim cương (`50/50`, `Gợi ý`, `+15s`, `Hồi 1 Tim`)**, **Bảng Xếp Hạng 3 hạng mục** (`Top XP / Top Siêu tốc / Top Leo Tháp`) và **9 Huy hiệu Thành tích**.

## v7.2 — Màu Sắc Rực Rỡ & Phân Vùng Rõ Ràng Toàn Diện 5 Khu Vực Web — 2026-12-18
- **Trang chủ (`HomeLanding.tsx`)**: Vùng 2 đổi màu nền toàn vùng theo 6 khối lớp; 4 thẻ Bento ở Vùng 3 phủ nền pastel gradient rực rỡ theo từng tính năng.
- **Học sinh (`StudentPortal.tsx`)**: Thanh lọc khóa học Xanh Lam, vùng Bình luận Xanh Lam dịu, khung bên phải đổi màu động giữa **Mục lục (Xanh Băng)** và **Infographic (Vàng Kem)**.
- **Trò chơi (`GameView.tsx`)**: 3 tab 3 màu (`Teal / Amber / Violet`), tách rõ **Học kỳ I (Xanh Lam)** & **Học kỳ II (Tím Oải Hương)** và Bục Top 3 Vàng Kim.
- **Diễn đàn (`ForumView.tsx`)**: Sidebar Tím Chàm, phân màu rõ thẻ bài **Giáo viên (Xanh Ngọc)**, **Ẩn danh (Tím Chàm)** và **Học sinh (Xanh Lam)**.
- **Giáo viên (`AdminDashboard.tsx`)**: Menu trái Xanh Đêm Sâu 8 màu riêng theo từng mục quản trị, tách màu vùng Chọn lớp / Thêm YouTube / Infographic.

## v7.1 — Phân Vùng Rõ Rệt & Hệ Màu Nhận Diện Theo Khối Lớp (`/`) — 2026-12-18
- **Thanh điều hướng 5 màu riêng (`App.tsx`)**: Mỗi tab đang mở mang màu chủ đạo riêng (**Trang chủ**: Xanh Ngọc, **Học sinh**: Xanh Lam, **Trò chơi**: Cam Vàng, **Diễn đàn**: Tím Chàm, **Giáo viên**: Xám Than).
- **Phân vùng Trang chủ theo nhịp màu xen kẽ (`HomeLanding.tsx`)**: **Vùng 1** Hero Xanh Ngọc Sâu tương phản mạnh với hộp Thử giải nhanh nền trắng; **Vùng 2** Dải Xanh Băng Dịu (`#EBF6F5`) tự động đổi màu tab, viền khung, số chương và nút vào lớp theo đúng màu của từng khối lớp (`Toán 6–9`, `Nâng cao`, `Ôn vào 10`); **Vùng 3** Dải Kem Ấm (`#FDF7EB`) với 4 thẻ Bento mang dải màu đỉnh 4px riêng biệt; **Vùng 4** Xanh Đêm Sâu chốt thương hiệu **TOÁN THẦY TÙNG**.

## v7.0 — Big Update: Brilliant Math Studio (Tái Cấu Trúc Toàn Bộ Trang Chủ & Floating Shell) — 2026-12-18
- **Floating App Shell (`App.tsx`, `index.css`)**: Chuyển sang nền sáng ngà biên tập (`#FAFAF7` / Dark `#060D10`), thanh đầu trang nổi dạng viên thuốc (**Floating Pill Header**) có nút `Vào học` nhanh trên máy tính và **Floating Bottom Dock** bo tròn trên điện thoại.
- **Tầng 1 — Open Editorial Hero + Thử Giải 1 Câu Toán Nhanh**: Bỏ khung hộp kín cũ, bổ sung nền lưới tọa độ parabol nhẹ cùng **Widget Thử giải nhanh tương tác trực tiếp** theo từng khối Toán 6–9 kèm chấm đáp án và giải thích KaTeX tức thì.
- **Tầng 2 — Trình Xem Lộ Trình 6 Khối Lớp Tương Tác**: Chọn bất kỳ khối lớp nào (`Toán 6–9`, `Nâng cao 6–9`, `Ôn thi vào 10`) để xem ngay cấu trúc các chương trọng tâm và bảng công thức KaTeX lớn sắc nét.
- **Tầng 3 — Asymmetric Bento Showcase Có Minh Họa Trực Quan**: 4 thẻ bất đối xứng mô phỏng giao diện thật gồm Phòng học Video + Infographic song song, **Thẻ lật Lý thuyết 3D xoay thật khi chạm**, Bục Top 3 Đấu trường XP và Bài đăng Diễn đàn ẩn danh có 5 biểu cảm.
- **Tầng 4 — Khối Thương Hiệu TOÁN THẦY TÙNG**: Huy hiệu `512x512` nổi bật, triết lý giảng dạy, lộ trình vào lớp 3 bước và lối vào riêng cho Giáo viên.

## v6.4 — Sửa Lỗi Logo / KaTeX & Tái Cấu Trúc Toàn Bộ Trang Chủ (`/`) — 2026-12-18
- **Khắc phục triệt để lỗi hiển thị KaTeX**: Loại bỏ `bg-clip-text text-transparent` khỏi khối hiển thị công thức giúp nét gạch phân số (`\frac`) và dấu căn bậc hai (`\sqrt`) luôn hiển thị sắc nét tuyệt đối trên mọi khối lớp.
- **Khắc phục triệt để lỗi logo góc trái header**: Chuẩn hóa `brand-logo.jpg` (`512x512` cắt cân đối hình tròn TOÁN THẦY TÙNG), nhúng qua Vite asset hash chống kẹt cache cũ và bổ sung SVG fallback tự động nếu mất kết nối ảnh.
- **Tái cấu trúc toàn bộ Trang chủ (`HomeLanding.tsx`)** theo bố cục 3 tầng hiện đại: Hero tập trung cổng vào Học sinh & Đấu trường + Sổ tay Công thức KaTeX tương tác 5 cấp, Bản đồ 6 khối lớp phân màu rõ rệt (Toán 6–9 KNTT, Nâng cao 6–9, Ôn thi vào 10) và Khung 4 không gian trải nghiệm kèm hướng dẫn 3 bước vào lớp.

## v6.3 — Nâng Cấp Diễn Đàn: Đăng Ẩn Danh, 5 Biểu Cảm & Bảng Chọn Icon (`/forum`) — 2026-12-18
- Cho phép học sinh chọn **Hiện tên thật** hoặc **Đăng ẩn danh** trên cả bài đăng và bình luận; máy chủ che kín tên, mã học sinh và user ID thật đối với các học sinh khác (chỉ hiển thị gợi ý nhỏ `GV xem` riêng cho tài khoản giáo viên và vẫn giữ quyền xóa bài của chính học sinh).
- Nâng cấp tương tác bài viết thành **Thanh 5 biểu cảm** (`👍 Thích`, `❤️ Yêu thích`, `💡 Hay quá`, `👏 Vỗ tay`, `🔥 Đỉnh`) kèm nút **Thả tim (`❤️`)** cho từng bình luận.
- Bổ sung **Bảng chọn nhanh Icon cảm xúc & Ký hiệu Toán học** (`√, π, Δ, ∠, ⊥, ∥, ⇒, ⇔, ≈, ≥, ≤, ∈, ², ³, °`) ngay trong khung đăng bài và ô viết bình luận.

## v6.2 — Tinh Giản Tab Trò Chơi Về 1 Trò Chơi Duy Nhất (`/game`) — 2026-12-18
- Tinh gọn giao diện `GameView.tsx` về đúng **1 trò chơi duy nhất**: **Chinh phục Chặng Đấu trường Toán học (Kiểu 1)** với đúng 3 tab (`Bản đồ Chặng`, `Bảng Xếp Hạng`, `Đổi Khung Avatar`).
- Mỗi Chặng trên bản đồ Học kỳ I / Học kỳ II chỉ có **1 nút chơi chính duy nhất** (`Chinh phục ngay • Tính XP` cho Lần 1; `Chơi lại luyện tập (0 XP)` từ Lần 2) và nút xem `Xếp hạng Chặng này`, đảm bảo trải nghiệm rõ ràng và tập trung tối đa.

## v6.1 — Tổ Chức Trò Chơi Đa Chế Độ & Trợ Giúp Kim Cương (`/game`) — 2026-12-18
- Tổ chức lại toàn bộ bản đồ chặng trong tab **Trò chơi (`/game`)**: chia **Học kỳ I / Học kỳ II**, sắp xếp đúng thứ tự Chương I–X, bộ lọc *Chưa thi Lần 1 / Chưa 3 ⭐*, và nút **Chơi tiếp gợi ý** 1 chạm.
- Mở rộng thành **3 Chế độ Trò chơi + Kho Ôn Sai**: **Đấu trường Lần 1** (nghiêm túc tính XP/Sao/Thứ tự), **Thử thách Tốc độ 60 giây (Blitz)**, **Đấu trí Lý thuyết** và **Kho Câu Từng Làm Sai**.
- Tích hợp chấm tức thì + Combo bùng nổ kèm **Trợ giúp bằng Kim cương ảo** (`50/50`, `Gợi ý`, `+15s`), **6 Huy hiệu Thành tích**, và **Lọc Bảng Xếp Hạng theo Khối lớp (Toán 6–9)**.

## v6.0 — Big Update: App Edition 6.0 (Tái cấu trúc toàn bộ 5 tab) — 2026-12-18
- **Khung App Chung (`App.tsx`, `index.css`)**: Nền Tinted Canvas + Glassmorphism header, hiệu ứng trượt con trỏ tab `layoutId`, và thanh Bottom Navigation Dock cố định 5 tab trên điện thoại.
- **Trang chủ (`HomeLanding.tsx`)**: Giao diện Bento Command Hub gói gọn 1 màn hình, tích hợp khối khám phá công thức KaTeX tương tác theo lớp (`Toán 6–9`, `Vào 10`).
- **Học sinh (`StudentPortal.tsx`)**: Continue Learning Spotlight Hero + thẻ khóa học Poster + phòng học Cinema Studio + tối ưu vị trí bong bóng Q&A trên mobile.
- **Diễn đàn (`ForumView.tsx`)**: Bố cục 2 cột (Sidebar lọc chủ đề cố định + Feed thảo luận trực quan hỗ trợ dán ảnh `Ctrl+V`).
- **Trò chơi (`GameView.tsx`)**: Lộ trình Adventure Stages + thanh tiến độ XP + phím tắt bàn phím (`1-4` / `A-D`) + Bục Vinh Quang Top 3 Podium.
- **Giáo viên (`AdminDashboard.tsx`)**: Command Console với KPI Strip gọn, chia 2 cột Hỏi đáp 1–1 kiểu Messenger/Zalo.

## v5.1 — Tái bố trí Admin & Giao diện Ôn thi vào 10 — 2026-12-18
- Thêm nút **`×`** xóa nhanh các lớp không cần thiết trên thanh chọn lớp ở trang Giáo viên (kèm hộp thoại xác nhận).
- Tách quản lý **Ghép cặp Lý thuyết** (`AdminFlashcardsTab.tsx`) thành tab riêng trong `BẢNG ĐIỀU KHIỂN`, tách khỏi trang `Học liệu & Video`.
- Cố định mục **Kho Trò chơi** ngay trong `BẢNG ĐIỀU KHIỂN` (`/admin`).
- Bố trí lại giao diện lớp **Ôn thi vào 10** (và lớp tự tạo) thành các nhóm chuyên đề riêng biệt (`AdminCourseTracksPanel.tsx`): **1. Kiến thức vào 10 cơ bản** và **2. Các chủ đề Ôn thi vào 10**, nhập trực tiếp **Tên chủ đề kèm Link (YouTube/Drive)** và đồng bộ hiển thị sạch ở phía Học sinh (`StudentPortal.tsx`).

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
