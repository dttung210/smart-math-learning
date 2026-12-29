# Tiến độ dự án — SMART MATH LEARNING (Cloudflare Full-Stack)

Cập nhật lần cuối: 2026-12-29

- [x] **v140.0 (Phòng Luyện Thi Tổng Hợp 2 Chế Độ: Tự Luyện Xem Đáp Án vs Azota Thầy Chấm & Dọn Tab Lý Thuyết)**:
  - Áp dụng D1 Migration `0060_seed_self_practice_exam.sql` (seed Đề Tự Luyện `id=2`), nâng cấp `worker/index.mjs` (`reviewQuestions` cho `self_practice`, đồng bộ camelCase & snake_case trên `/api/exams` & `/api/admin/exams`).
  - Nâng cấp `ExamRoomView.tsx` (2 Thẻ Chọn Chế Độ lớn, sửa `Toán Toán 9` & `durationMinutes/mcqCount/essayCount`, mở khóa ngay Đáp án + Lời giải KaTeX khi nộp `self_practice`), `AdminGeminiAndExamPanel.tsx` (sửa `phút • TN • TL`) và `TheoryLabView.tsx` (gỡ 3 nút thừa & `studyMode`).
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `6.07s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`), deploy Cloudflare Workers (`c56cf72e-57c0-4e8d-9ae9-bb8d807e8260`, `/api/health` HTTP 200, `/api/exams` HTTP 200) và chụp 3 ảnh QA `1366×768` (`qa_v140_exam_room_2modes.png`, `qa_v140_self_practice_answers.png`, `qa_v140_theory_cleaned.png`) PASS.
- [x] **v139.0 (Thiết Kế Toàn Bộ Website Theo Chủ Đề Genshin Impact: Teyvat & Celestia)**:
  - Nâng cấp `index.css` (`genshin-teyvat` mặc định `:root` + giữ 8 gói màu cũ, Celestia `#131A2E -> #1B2642`, giấy da `#F4EFE2`/`#E8DEC6`, viền `#D3BC8E`, `h1` contrast `#1E2538`/`#F8FAFC`), `App.tsx` (`✦ Teyvat (Genshin)`, Sidebar/Footer `#D3BC8E`), `HeroIdentityHeaderCard.tsx` (`Bảng Hồ Sơ Lữ Khách Teyvat`) & `HomeLanding.tsx` (`✦ Học Viện Toán Teyvat`).
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `6.11s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`), deploy Cloudflare Workers (`a8d29418-f36d-43fb-9b02-d7e676e5a520`, `/api/health` HTTP 200) và chụp 4 ảnh QA `1366×768` (`qa_v139_genshin_home.png`, `qa_v139_genshin_student_portal.png`, `qa_v139_genshin_theory_lab.png`, `qa_v139_genshin_exam_room.png`) PASS.
- [x] **v138.0 (4 Màn Chơi Theo 4 Vùng Đất Genshin Impact: Mondstadt • Inazuma • Liyue • Natlan + 4 Boss Teyvat & Phản Ứng Nguyên Tố)**:
  - Nâng cấp `AnimeMonster2DRig.tsx` (4 Boss Teyvat 2D cel-shading: Thủ Vệ Di Tích, Lãng Khách Lôi Kiếm, Pháp Sư Vực Sâu, Hỏa Long Chúa Tể) & `AnimeBattleArena2D.tsx` (4 vùng đất Parallax 60fps Mondstadt/Inazuma/Liyue/Natlan, Phản Ứng Nguyên Tố `KHUẾCH TÁN`/`QUÁ TẢI`/`KẾT TINH`/`BỐC HƠI`, Cut-in `✦ NỘ NGUYÊN TỐ • COMBO xN!`).
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `6.39s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`3ffc7b3d-2563-4b37-b3e8-f1a9edcf2f25`, `/api/health` HTTP 200) và chụp 4 ảnh QA `1366×768` (`qa_v138_genshin_shop_novice.png`, `qa_v138_genshin_shop_5star.png`, `qa_v138_genshin_stage1_mondstadt.png`, `qa_v138_genshin_stage4_dragon_burst.png`) PASS.
- [x] **v137.0 (Nhân Vật Anime Chuẩn Genshin Impact & Cửa Hàng Celestia Độ Hiếm 3★ / 4★ / 5★)**:
  - Nâng cấp `AnimeHero2DRig.tsx` (`viewBox="0 0 260 320"`, tỉ lệ thanh thiếu niên Genshin, mắt ánh sao, Thần Nhãn Nguyên Tố, áo choàng đuôi én / váy xếp tầng viền vàng `#D3BC8E`, 16 tóc/mắt, 12 Mũ, 6 Khiên, 14 Vũ khí, 6 Cánh Lượn) & `AnimePet2DRig.tsx` (phong cách Seelie / Paimon hào quang vàng đồng `#D3BC8E`).
  - Nâng cấp `HeroAvatar3DWebGL.tsx` (nền bầu trời sao đêm Celestia `#0E1528 -> #1B2746`, Astrolabe 2 lớp `#D3BC8E`) & `WardrobeShopModal.tsx` (`✦ Kho Trang Bị & Nhân Vật Teyvat`, 6 Tab, thẻ phân bậc 3★/4★/5★, nút `#ECE5D8`).
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `7.01s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`7341f606-e0a9-4967-b8d0-0cf290f51034`, `/api/health` HTTP 200).
- [x] **v136.0 (Phòng Thi Thử Upload 2 File Đề & Đáp Án & Trạm Quét Ảnh Chấm Bài Tự Luận AI Gemini)**:
  - Áp dụng D1 Migration `0059_azota_exam_files_and_modes.sql`, nâng cấp `worker/index.mjs` (`examMode`, `/exam-file`, `/answer-file` chặn `403` khi chưa nộp, `POST /api/admin/ai/grade-essay-scan` chặn `401` khi chưa đăng nhập) & thêm test `azota-gemini.test.mjs` (`25/25` PASS).
  - Nâng cấp `AdminGeminiAndExamPanel.tsx` (chế độ thi, 2 ô upload Đề/Đáp án, `📸 Trạm Quét Ảnh Chấm Bài Tự Luận` xoay 90°/lightbox/AI Gemini) & `ExamRoomView.tsx` (huy hiệu chế độ/file, nhúng xem Đề thi & mở khóa Đáp án).
  - `npm run check` (`25/25` unit tests, `tsc --noEmit`, `vite build` `6.11s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`85bc4631-d0c8-4515-a83a-2c71e8002ceb`, `/api/health` HTTP 200) và chụp 3 ảnh QA `1366×768` (`qa_v136_admin_upload_2files.png`, `qa_v136_admin_essay_scanner.png`, `qa_v136_student_exam_room.png`) PASS.
- [x] **v135.0 (Nhân Vật Anime Tân Binh Kiếm Gỗ → Nâng Cấp Giáp Đẹp & Hoạt Cảnh Giao Chiến 3 Pha Cho Cả 4 Ải)**:
  - Nâng cấp `AnimeHero2DRig.tsx` (khuôn mặt cằm V, mắt 2 tầng tròng gradient, tân binh `outfit_boy_uniform`/`outfit_girl_uniform` mộc mạc cầm Kiếm Gỗ).
  - Nâng cấp `AnimeMonster2DRig.tsx` & `AnimeBattleArena2D.tsx`: 3 Pha Cận Chiến (`dash` 14%→56% + dư ảnh → `strike` chém kiếm khí trực diện → `retreat`) và 4 chiêu phản đòn từng Ải (Ải 4 Boss Rồng Lửa khè Luồng Lửa Rồng 3 lớp `fireBreathBeam` trực diện vào Nhân vật).
  - `npm run check` (`24/24` unit tests, `tsc --noEmit`, `vite build` `7.69s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`60c8cddd-ba2b-40a6-ad2f-ed8b1cdc7735`, `/api/health` HTTP 200) và chụp 4 ảnh QA `1366×768` (`qa_v135_novice_wood_sword.png`, `qa_v135_upgraded_anime_hero.png`, `qa_v135_hero_dash_slash_boss.png`, `qa_v135_dragon_fire_breath_hero.png`) PASS.
- [x] **v133.0 (Ghi Nhớ Đăng Nhập Bảo Mật 180d/90d & Giao Diện Đăng Nhập 2 Cột Sang Trọng)**:
  - Nâng cấp `worker/index.mjs` (`buildCookie`, `POST /api/student/login` `Max-Age=15552000` 180 ngày, `POST /api/admin/login` `Max-Age=7776000` 90 ngày, session cookie khi `rememberMe=false`, `Max-Age=0` khi logout) & thêm `tests/worker-auth.test.mjs`.
  - Mở rộng `api.ts`, đại tu `StudentPortal.tsx` & `AdminDashboard.tsx` sang bố cục 2 cột sang trọng kèm nút bật/tắt `🔒 Tự lưu đăng nhập` / `🔒 Lưu đăng nhập Gmail` (0 lưu token vào `localStorage`/`sessionStorage`).
  - `npm run check` (`24/24` unit tests, `tsc --noEmit`, `vite build` `7.70s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `noTokenInWebStorage: true`), deploy Cloudflare Workers (`b778fb72-1eba-4d28-bdbf-dc8253cdc221`, `/api/health` HTTP 200) và chụp 2 ảnh QA `1366×768` (`qa_v133_student_login.png`, `qa_v133_teacher_login.png`) PASS.
- [x] **v132.0 (Plan 02: Linh Vật Đứng Cạnh Hỗ Trợ Đánh Boss Trong 4 Ải & Khung Nhận Diện Avatar Nhân Vật Anime Cố Định Đầu Tab)**:
  - Nâng cấp `AnimeBattleArena2D.tsx` thêm `<AnimePet2DRig />` đứng/bay bên cạnh Nhân vật Anime, tự chạy Auto-Run, phóng tia hỗ trợ mini khi đánh & nhảy ăn mừng khi thắng.
  - Tạo `HeroIdentityHeaderCard.tsx` (khung nhận diện 1 hàng ngang đầu Tab có Hero + Linh vật + 5 nhãn đồ + 2 nút biểu cảm + nút `Phòng Thay Đồ & Shop`), gỡ bỏ hoàn toàn `<CompanionAvatar3D />` nổi góc dưới-phải trong `App.tsx` (tự ẩn khi ở `home` & `isInBattle`).
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.49s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`ab3babb4-2784-4e39-a118-5ff508c9cbf5`, `/api/health` HTTP 200) và chụp 4 ảnh QA `1366×768` (`qa_v132_wardrobe_6tabs_pet_shield.png`, `qa_v132_wardrobe_different_outfit_hero.png`, `qa_v132_tab_top_identity_frame.png`, `qa_v132_battle_with_pet_boss.png`) PASS.
- [x] **v131.0 (Plan 01: Thời Trang Anime Lắp Ghép — 16 Thiết Kế Nhân Vật Riêng • 6 Khiên Tay Trái • 4 Kiếm Anime Mới • 7 Linh Vật Đồng Hành & Phòng Thay Đồ 6 Tab)**:
  - Áp dụng D1 Migration `0058_wardrobe_pet_and_shield.sql` (`shield_id`, `pet_id`), mở rộng `wardrobeCatalog.mjs`/`.d.mts`/`.ts`, `worker/index.mjs` & `api.ts` (4 Kiếm Anime mới, 6 Khiên tay trái, 7 Linh vật đồng hành).
  - Nâng cấp `AnimeHero2DRig.tsx` (16 kiểu tóc/mắt riêng, `renderShield` tay trái, 4 Kiếm mới), tạo `AnimePet2DRig.tsx` (6 Linh vật 60fps), nâng cấp `HeroAvatar3DWebGL.tsx` & `WardrobeShopModal.tsx` thành 6 Tab thời trang lắp ghép.
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.35s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`) và deploy Cloudflare Workers (`/api/health` HTTP 200) PASS.
- [x] **v130.0 (Plan 02: Game 2D Anime Action RPG 4 Lớp Parallax, 4 Quái/Rồng 2D Ghép Khớp & Hoạt Ảnh Tung Chiêu Tương Tác)**:
  - Tạo `AnimeMonster2DRig.tsx` (4 Quái/Rồng 2D cel-shading 60fps) & `AnimeBattleArena2D.tsx` (4 màn chơi 2D Parallax 4 lớp, Auto-Run 1.1s, chiêu thức theo vũ khí, Cut-in `⚡ TUYỆT KỸ ANIME COMBO xN!`), gỡ bỏ hoàn toàn `ArenaBattle3DWebGL` trong `KnightArenaStageWebGL.tsx` (chunk `29.98 kB`).
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.08s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`cc3b0fa3-1b73-4eff-a4b8-967a92c04f97`, `/api/health` HTTP 200) và chụp 4 ảnh QA `1366×768` (`qa_v130_anime2d_wardrobe_base.png`, `qa_v130_anime2d_wardrobe_fullgear.png`, `qa_v130_anime2d_stage1_bridge.png`, `qa_v130_anime2d_stage4_dragon_boss.png`) PASS.
- [x] **v129.0 (Plan 01: Nhân Vật 2D Anime Ghép Khớp 60fps Chi Tiết Từng Món Đồ & Phòng Thay Đồ 2D Anime)**:
  - Tạo `AnimeHero2DRig.tsx` (`viewBox="0 0 240 280"`, 16 trang phục + 12 mũ + 10 vũ khí + 6 cánh/hào quang 60fps), đại tu `HeroAvatar3DWebGL.tsx` (bỏ `three`/`glbHeroEngine.ts`, dùng `<AnimeHero2DRig showPedestal />`, chunk `3.35 kB`), và đồng bộ `WardrobeShopModal.tsx`, `CartoonHeroAvatar.tsx`, `CompanionAvatar3D.tsx`.
  - `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.88s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`) và deploy Cloudflare Workers (`/api/health` HTTP 200) PASS.
- [x] **v128.0 / v127.0 (Plan 02 & Plan 03: Hệ Thống Xoay Vòng Key Gemini + Cập Nhật Mô Hình Mới Nhất + Phòng Luyện Thi Kiểu Azota Toàn Diện)**:
  - Tạo `web/worker/geminiRotator.mjs` (xoay vòng Round-Robin tối đa 8 key `enabled = 1`, `maskApiKey`, `refreshGeminiModels`, `callGeminiWithRotation` hỗ trợ Vision ảnh TL), mở rộng `web/worker/index.mjs` (Admin AI, Admin Azota Exam, Student/Public Exam), và thêm `web/tests/azota-gemini.test.mjs` (`22/22` unit tests PASS).
  - Tạo `ExamRoomView.tsx` (Tab `📝 Luyện thi` `/exam`), `AdminGeminiAndExamPanel.tsx` (`🤖 AI Gemini` & `📝 Phòng thi Azota`), nối vào `App.tsx` & `AdminDashboard.tsx`.
  - Security audit: 0 raw `AIza` keys trong repo/API; `npm run check` (`22/22` unit tests, `tsc --noEmit`, `vite build` `7.42s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`2f089b4d-eac2-464d-b158-5288b9326996`, `/api/health` & `GET /api/exams` HTTP 200) và chụp 4 ảnh QA `1366×768` (`qa_v128_multicolor_theory.png`, `qa_v128_azota_exam_room.png`, `qa_v128_admin_gemini_keys.png`, `qa_v128_admin_exam_grading.png`) PASS.
- [x] **v126.0 (Plan 01: Thêm 4 Gói Màu Đa Sắc & Đại Tu Phòng Chẩn Đoán Lý Thuyết Hoạt Hình Trực Quan)**:
  - Bổ sung 4 gói màu tương phản đậm (`multicolor-vivid`, `sunset-amber`, `ocean-mint`, `sakura-indigo`) trong `index.css` & mở rộng bộ chọn 8 gói màu trong `App.tsx`.
  - Đại tu `TheoryLabView.tsx`: Banner 3D + thống kê Đèn Giao Thông 3 màu, phân màu riêng Toán 6–9, 3 Tab chế độ 3D (`🃏 Thẻ Lật 3D`, `🗺️ Sơ Đồ Tư Duy`, `🩺 Chẩn Đoán 3 Màu`) & thẻ `border-l-[6px]`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `7.09s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`) và deploy Cloudflare Workers (`/api/health` HTTP 200) PASS.
- [x] **v125.0 (Plan 02: 4 Công Trình Kiến Trúc 3D Thật Sự `IdleRpgArchitecture3D.ts` & Game Idle RPG Tự Chạy Liền Mạch)**:
  - Tạo `IdleRpgArchitecture3D.ts` (`buildZoneArchitecture3D` 4 công trình kiến trúc 3D PBR cho 4 Ải) & nâng cấp `ArenaBattle3DWebGL.tsx` (cơ chế Idle RPG Auto-Run `'jog'` từ `x = -4.0` vào `-2.15`, camera góc nhìn thứ 3 điện ảnh + `arch.dispose()`).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `8.07s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`207542a7-5ac8-429c-b115-6d520d526595`, `/api/health` HTTP 200) và chụp 4 ảnh QA `1366×768` (`qa_v125_anime_wardrobe_base.png`, `qa_v125_anime_wardrobe_fullgear.png`, `qa_v125_idle_bridge_arch_3d.png`, `qa_v125_idle_boss_fortress_3d.png`) PASS.
- [x] **v124.0 (Plan 01: Nhân Vật Anime 3D 19k Tam Giác Chuẩn Genshin & Hệ Thống Thay Đổi Ngoại Hình 3D Thật Chất Trên Khớp Xương)**:
  - Thêm `anime-girl.glb` & `anime-boy-samurai.glb` (`web/public/models/anime/` + `SOURCES.md`), nâng cấp `glbHeroEngine.ts` (xương Humanoid + giáp/váy/12 mũ/10 vũ khí/6 cánh theo cấp + 20-clip Anime `AnimationMixer`), `HeroAvatar3DWebGL.tsx` (`camera.position(0, 1.15, 3.35)`) & `WardrobeShopModal.tsx` (`'greet'`/`'attack'`/`'victory'`).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `8.40s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`/api/health`, `/models/anime/anime-girl.glb`, `/models/anime/anime-boy-samurai.glb` HTTP 200) PASS.
- [x] **v123.0 (Hoàn Thiện Góc Camera Toàn Thân, Hướng Vũ Khí Cầm Tay & Vũ Khí Trùm Cuối 3D)**:
  - Tinh chỉnh `HeroAvatar3DWebGL.tsx` (`camera.position(0, 1.55, 4.45)`), `glbHeroEngine.ts` (hướng vũ khí `handslot.r` `rotation.set(Math.PI/2,0,0)` `1.3x`, Vũ khí Trùm 3D 4 Ải, `Box3` tiếp đất `y = -box.min.y`) và `ArenaBattle3DWebGL.tsx` (`camera.position(0, 2.25, 6.9)` + `Box3` tiếp đất).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `7.02s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`e71d3dfe-d701-4a01-a5c4-fc28e5be412a`, `/api/health` HTTP 200) và chụp 3 ảnh QA `1366×768` (`qa_v123_wardrobe_glb_starter.png`, `qa_v123_wardrobe_glb_equipped.png`, `qa_v123_battle_glb_3d_real.png`) PASS.
- [x] **v122.0 (Plan 02 & Plan 03: Đưa Mô Hình 3D `.glb` Thật & Hoạt Ảnh Xương `AnimationMixer` Vào Đấu Trường 4 Ải Không Cuộn)**:
  - Nâng cấp `ArenaBattle3DWebGL.tsx` (`loadEquippedHero3D` ↔ `loadEnemyGlb3D`, biên đạo `Idle`/`Running_A`/đòn đánh/`2H_Melee_Attack_Spin`/`Hit_A`/`Cheer`/`Death_A` qua `AnimationMixer`, ánh sáng 3 điểm + `dispose()`) & gỡ 2 thẻ ảnh 2D đè trong `KnightArenaStageWebGL.tsx` (giữ nền `opacity-45` & HUD gọn).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `7.16s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`f54759dd-f903-486a-ac07-76ed44533d2a`, `/api/health` HTTP 200 & `/models/kaykit/Skeleton_Warrior.glb` HTTP 200) và chụp 3 ảnh QA `1366×768` (`qa_v122_wardrobe_glb_starter.png`, `qa_v122_wardrobe_glb_equipped.png`, `qa_v122_battle_glb_3d_real.png`) PASS.
- [x] **v121.0 (Plan 01: Mô Hình 3D `.glb` Thật Có Khung Xương & Động Cơ Gắn Đồ Thật Vào Xương Trong Phòng Thay Đồ 3D Xoay 360°)**:
  - Thêm 8 mô hình `.glb` KayKit CC0 (`web/public/models/kaykit/` + `LICENSE.txt`) & tạo `glbHeroEngine.ts` (`GLTFLoader`, `SkeletonUtils.clone`, gắn váy/cầu vai/12 mũ/10 vũ khí/6 cánh vào đúng xương `hips`/`head`/`handslot.r`/`chest`, `AnimationMixer` `crossFadeTo`, `loadEnemyGlb3D`).
  - Đại tu `HeroAvatar3DWebGL.tsx` (mô hình `.glb` thật xoay 360° + clip `Cheer`/`Attack` + 40 hạt nổ + `dispose()`) & `WardrobeShopModal.tsx` (tự khoe đồ `attack`/`victory` khi preview).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `6.76s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`/api/health` HTTP 200 & `/models/kaykit/Knight.glb` HTTP 200) PASS.
- [x] **v120.0 (Plan 03: Trợ Lý Avatar 3D Tương Tác Hướng Dẫn Toàn Trang & Chụp 3 Ảnh QA Production)**:
  - Tạo `CompanionAvatar3D.tsx` (hiển thị Anime 3D Studio theo `wardrobe`, hướng dẫn theo Tab, 3 biểu cảm `👋 Vẫy tay` / `🎉 Cổ vũ` / `⚔️ Tung chiêu`, `✨ Mở Phòng Thay Đồ 3D`, 0 ghi storage) và gắn vào `App.tsx` (`hidden={isInBattle}`).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `6.87s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`, Version `44b9ff42-0a36-4e0e-9260-a9e322f2a3f4`, `/api/health` HTTP 200) và chụp 3 ảnh QA `1366×768` (`qa_v120_wardrobe_anime3d.png`, `qa_v120_battle_zeroscroll_4color.png`, `qa_v120_companion_3d.png`) PASS.
- [x] **v119.0 (Plan 02: Màn Hình Chiến Đấu Không Cuộn `100vh` + 4 Ô Đáp Án Game 3D 4 Màu + 4 Ải 3D WebGL Khác Biệt)**:
  - Viết lại `ArenaBattle3DWebGL.tsx` (`alpha: true`, 4 cơ chế 3D riêng biệt cho Ải 1–4, 32 hạt 3D theo `vfxColor`, `dispose()` sạch RAM); nâng cấp `KnightArenaStageWebGL.tsx` (Hero 3D Studio vs Boss 3D Studio `/images/game3d/boss-g{6..9}-*.jpg`).
  - Nâng cấp `GameStage3DCanvas.tsx` (`h-[235px] sm:h-[260px] lg:h-[275px]`) & `GameCampaignPlayer.tsx` (Command Bar gọn, SVG xếp ngang `max-h-[115px]`, 4 ô đáp án Game 3D nổi khối 4 màu `#E11D48`/`#0284C7`/`#D97706`/`#7C3AED` vừa trọn `1366×768` không cuộn).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `6.59s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health` HTTP 200) PASS.
- [x] **v118.0 (Plan 01 — GĐ 1.2: Bộ 8 Nhân Vật Anime 3D Studio & Đại Tu Phòng Thay Đồ 3D WebGL)**:
  - Thêm 8 ảnh Anime 3D Studio (`web/public/images/wardrobe3d/{boy,girl}-t{1..4}-*.jpg`) & `wardrobeStudioAssets.ts` (`resolveHeroStudioPortrait`, `resolveHeroAuraColor`, `resolveEquippedGearBadges`).
  - Đại tu `HeroAvatar3DWebGL.tsx` (xóa bỏ hoàn toàn `buildHeroRig3D` hình trụ thô; kết hợp chân dung Anime 3D Studio + nghiêng 3D theo chuột + Three.js WebGL Vòng Ma Pháp 3D & 36/48 hạt năng lượng + `dispose()` sạch RAM), nâng cấp `WardrobeShopModal.tsx` (4 huy hiệu trang bị) & `CartoonHeroAvatar.tsx` (chân dung tròn đồng bộ + SVG `onError` fallback).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `6.67s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev/api/health` HTTP 200) PASS.
- [x] **v117.0 (Plan 03: Sân Khấu Chiến Đấu 3D WebGL Three.js PBR 4 Ải Có Chiều Sâu)**:
  - Tạo `enemyRig3D.ts` (`buildEnemyRig3D` 4 Ải mượt bóng, nổi bật Rồng Lửa 3D vỗ cánh & vẫy đuôi) & `ArenaBattle3DWebGL.tsx` (`buildHeroRig3D` ↔ `buildEnemyRig3D`, 24 hạt 3D particles theo `vfxColor`, camera zoom `combo >= 3`, `FogExp2` + `dispose()` sạch RAM).
  - Tích hợp `<Suspense>` + `React.lazy` vào `KnightArenaStageWebGL.tsx` (tách chunk `ArenaBattle3DWebGL` `11.59 kB`), giữ nguyên HUD đối kháng & `triggerConfettiCelebrate('victory')`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` `5.97s`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`, Version `f7cd010d-0a7f-4261-ac42-bafce74c51ca`, `/api/health` HTTP 200) và chụp 2 ảnh `1366×768` (`qa_v117_wardrobe_3d.png`, `qa_v117_battle_3d_wide.png`) PASS.
- [x] **v116.0 (Plan 02: Mở Rộng Toàn Màn Hình Khi Vào Trận, Sân Khấu Cao `300–350px` & Trắc Nghiệm `2×2` Cỡ Lớn)**:
  - Thêm `onBattleModeChange={setSidebarCollapsed}` giữa `App.tsx` & `GameView.tsx` (tự động thu gọn Left Sidebar khi vào trận); mở rộng `GameStage3DCanvas.tsx` lên `h-[300px] sm:h-[350px] w-full`.
  - Đại phẫu `GameCampaignPlayer.tsx` sang bố cục điện ảnh toàn chiều ngang (`w-full space-y-5`), Trắc nghiệm `2×2` chữ lớn `text-lg sm:text-xl` + Bảng Nối cặp rộng rãi.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v115.0 (Plan 01: Nhân Vật 3D Three.js PBR Xoay 360° Đổi Ngoại Trang & Giá Kim Cương `150–4.500 💎`)**:
  - Cập nhật `wardrobeCatalog.mjs`/`.d.mts`/`.ts` thang giá mới (`150–350`, `600–1.400`, `2.000–4.500 💎`) + `specialEffect` & `vfxColor`.
  - Tạo `heroRig3D.ts` (`buildHeroRig3D` PBR mượt Nam/Nữ + mũ/vũ khí/cánh 3D) & `HeroAvatar3DWebGL.tsx` (xoay 360° + `dispose()` đầy đủ), tích hợp lazy-load vào `WardrobeShopModal.tsx`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build` tách chunk `HeroAvatar3DWebGL`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v114.0 (Đẩy Đậm Sâu Hơn Nữa Sắc Độ Phân Vùng Cho Cả 4 Gói Màu)**:
  - Cập nhật `web/src/index.css`: đẩy đậm sâu không pastel cho `crimson-gold` (`#E8C584` / `#E598A4` / `#A86E24` / `.royal-zone-basic #E6C07B` / `.royal-zone-advanced #E2929F`) cùng `emerald-gold`, `sapphire-coral`, `royal-violet`, viền `3px` cho `.teal-band-glass` và `2px` cho thẻ `#FFFFFF`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) và chụp `qa_v114_ultra_bold.png` (`1366×768`) PASS.
- [x] **v113.0 (Đẩy Đậm Sắc Độ Phân Vùng Rõ Rệt Cho Cả 4 Gói Màu)**:
  - Cập nhật `web/src/index.css`: đẩy đậm sắc độ phân vùng cho `crimson-gold` (`#F6E6C5` / `#F7D4D8` / `#C89B54` / `.royal-zone-basic #F4E2BE` / `.royal-zone-advanced #F5CDD2`) cùng `emerald-gold`, `sapphire-coral`, `royal-violet`, viền `2px` cho `.teal-band-glass` và `#FFF9EE` cho `.ribbon-filter-pill`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) và chụp 2 ảnh thực tế `1366×768` (`qa_v113_bands_bold.png`, `qa_v113_student_bold.png`) PASS.
- [x] **v112.0 (Plan 03: 4 KPI Đa Sắc Hoàng Gia & Phân Vùng Đỏ–Vàng Trên Toàn Hệ Thống)**:
  - Nâng cấp 4 thẻ KPI đầu `AdminDashboard.tsx` thành 4 màu (`border-t-red-700`, `border-t-amber-500`, `border-t-teal-600`, `border-t-violet-600`) + 3 Cụm Công Cụ `.royal-zone-basic`.
  - Bọc phân vùng `.royal-zone-basic` / `.royal-zone-advanced` và `ArcanumQuestBar tone="amber"` cho `TheoryLabView.tsx`, `GameView.tsx` & `ForumView.tsx`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) và chụp 4 ảnh thực tế `1366×768` Đỏ Hoàng Gia – Vàng Kim (`qa_v112_home_bento.png`, `qa_v112_student_royal.png`, `qa_v112_theory_royal.png`, `qa_v112_game_royal.png`) PASS.
- [x] **v111.0 (Plan 02: Bento 3 Khối Hoàng Gia Đỏ–Vàng & Bảng Nhiệm Vụ 2 Cột + Tách 2 Vùng Cơ Bản / Nâng Cao)**:
  - Thiết kế lại `HomeLanding.tsx` theo Bento 3 Khối Hoàng Gia (`lg:col-span-7` Ivory–Gold + `lg:col-span-5` ảnh Đỏ–Vàng & 2 ô truy cập nhanh `Đấu trường Đối kháng 3D` / `Chẩn đoán Lý thuyết` + Horizontal Milestone Timeline `Lớp 6 → Ôn thi 10`).
  - Nâng cấp `StudentPortal.tsx` với Bảng Nhiệm Vụ 2 cột (3 thẻ chuyển nhanh lớn) và tách rõ `.royal-zone-basic` & `.royal-zone-advanced` khi xem `"Tất cả lớp của em"`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v110.0 (Plan 01: Hệ 4 Gói Màu Sắc Toàn Diện — Mặc Định 👑 Đỏ Hoàng Gia – Vàng Kim)**:
  - Định nghĩa 4 gói màu `--pack-*` (`crimson-gold` mặc định, `emerald-gold`, `sapphire-coral`, `royal-violet`) + `.royal-zone-basic` / `.royal-zone-advanced` trong `web/src/index.css`.
  - Cập nhật `web/src/App.tsx` dùng `sml_palette_v110` mặc định `crimson-gold` (0 ghi `localStorage` lúc khởi tạo) và Popover `Chọn Gói Màu Sắc` trên Studio Topbar.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v109.0 (Plan 02: Dọn Sạch Nhiễu Chuẩn Brilliant.org & Notion/Linear Trên Toàn Bộ 6 Tab)**:
  - Gỡ sạch `ZdogMathEmblem`, `RoughHighlight`, `RoughSketchBox`, `TypedMascotLine`, `TiltCartoonCard`, `CartoonSpringList`, `KawaiiMascot` khỏi `HomeLanding.tsx`, `GameView.tsx`, `ForumView.tsx`, `TheoryLabView.tsx`, `MathVerseView.tsx` & `AdminDashboard.tsx` (0 matches).
  - Phẳng hóa 3 Cụm Nhóm Công Cụ Giáo Viên chuẩn Notion/Linear (`bg-white border border-slate-200`), giữ nguyên 100% Avatar 5 lớp, Shop 46 món, Đối kháng 2 bên 60fps & mọi tính năng D1.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`), deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) và chụp 4 ảnh thực tế `1366×768` Light Mode (`qa_v109_home.png`, `qa_v109_student_3col.png`, `qa_v109_theory.png`, `qa_v109_game.png`) PASS.
- [x] **v108.0 (Plan 01: Hệ Thiết Kế Brilliant.org / Coursera `1px` Siêu Sạch & Lưới 3 Cột 16:9 Tràn Viền)**:
  - Nâng cấp `web/src/index.css` sang Light Mode `#F1F5F9` + thẻ `#FFFFFF` viền mảnh `1px solid #E2E8F0` và cập nhật `web/src/App.tsx` dùng `sml_theme_v108` mặc định `darkMode = false` + Topbar `1px` sạch.
  - Đại phẫu `web/src/components/StudentPortal.tsx`: xóa cột phải thừa, mở rộng lưới 3 cột ảnh bìa `aspect-[16/9]` tràn viền (`xl:grid-cols-3`), bỏ `TypedMascotLine`/`RoughHighlight`/`KawaiiMascot`/`TiltCartoonCard` và giữ 1 Banner `.toon-quest-hero` gọn sạch.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v107.0 (URGENT FIX: Tương Phản Light Mode `.toon-quest-hero` & Viền Mềm Sang Trọng)**:
  - Ép `.toon-quest-hero` luôn dùng nền gradient Xanh Đêm Sâu `#091B30 → #0E314D` ở cả Light & Dark mode và gỡ bỏ hoàn toàn `2.5px solid #1E293B` + bóng `4px 4px 0` / `5px 5px 0` trong `web/src/index.css`.
  - Cập nhật `ArcanumQuestBar.tsx` (`onDark`) và `StudentPortal.tsx` giữ độ tương phản cao cho toàn bộ nhãn & nút bấm trong `.toon-quest-hero`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`), Playwright Light Mode contrast audit (`sml_theme_v95 = 'light'`) + 5 viewport (`360/390/768/1024/1440px`) `0px` overflow và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v106.0 (Plan 03: Tái Cấu Trúc 3 Cụm Quản Trị Giáo Viên, Trang Chủ Tilt 3D & Diễn Đàn `ToonStudioVN`)**:
  - Tái cấu trúc 9 mục quản trị trong `AdminDashboard.tsx` thành 3 Cụm Nhóm Công Cụ `.toon-tool-group` (`📚 GIẢNG DẠY`, `👩‍🎓 HỌC SINH & TƯƠNG TÁC`, `⚙️ HỆ THỐNG`) + `.toon-quest-hero`.
  - Bọc 3 thẻ Band 3 bằng `<TiltCartoonCard>` & thêm `<TypedMascotLine />` vào Band 2 trong `HomeLanding.tsx`; nâng cấp `ForumView.tsx` sang `.toon-quest-hero` + `<TypedMascotLine />` + `.toon-tool-group`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` overflow và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v105.0 (Plan 02: Gọn Thẻ Nhiệm Vụ Học Sinh, Đấu Trường Tilt 3D, Lý Thuyết & Confetti Shop)**:
  - Gộp 2 banner đầu trang `StudentPortal.tsx` thành 1 `.toon-quest-hero` gọn sạch (`TypedMascotLine` + `ArcanumQuestBar` + `TiltCartoonCard` cho khóa học); nâng cấp `GameView.tsx` (`.toon-quest-hero`, `.toon-tool-group`, `TiltCartoonCard` cho 3 cấp độ).
  - Nâng cấp `TheoryLabView.tsx` (`.toon-quest-hero`, `.toon-tool-group`, `triggerConfettiCelebrate('victory')`) và `WardrobeShopModal.tsx` (`triggerConfettiCelebrate('shop')`).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v104.0 (Plan 01: Lõi Thư Viện `ToonStudioVN` & Hệ Bố Cục Sạch–Thoáng–Rõ)**:
  - Cài đặt `vanilla-tilt`, `canvas-confetti`, `typed.js` + `@types/canvas-confetti`; tạo 4 component `TiltCartoonCard.tsx`, `ArcanumQuestBar.tsx`, `TypedMascotLine.tsx`, `ConfettiCelebrate.ts` trong `web/src/components/cartoon/`.
  - Thêm `.toon-quest-hero`, `.toon-tool-group`, `.toon-clean-surface`, `.arcanum-progress-track` / `.arcanum-progress-fill` trong `web/src/index.css` (giữ nguyên `.video-focus-smooth`).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v103.0 (Plan 03: Hoàn Thiện Hoạt Hình Trên Trò Chơi, Tủ Đồ, Diễn Đàn, MathVerse & Giáo Viên)**:
  - Tích hợp `ZdogMathEmblem` (Cúp 3D) + `.candy-comic-card` vào `GameView.tsx`, `triggerCartoonBurst` + `CartoonSpringList` vào `WardrobeShopModal.tsx`, và `triggerCartoonBurst('victory')` cho Tuyệt kỹ Combo x3 / Thắng Ải vào `KnightArenaStageWebGL.tsx`.
  - Tích hợp `KawaiiMascot` (`SpeechBubble`) + `triggerCartoonBurst('candy')` + `.candy-comic-card` vào `ForumView.tsx`, và `.candy-comic-card` + `RoughHighlight` vào `MathVerseView.tsx` & `AdminDashboard.tsx`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` overflow và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v102.0 (Plan 02: Hoạt Hình Sống Động Trên Trang Chủ, Học Sinh & Phòng Lý Thuyết)**:
  - Tích hợp `ZdogMathEmblem`, `RoughHighlight`, `triggerCartoonBurst`, `CartoonSpringList` vào `HomeLanding.tsx` (giữ `ctaBottom <= 720px` tại `1366×768`).
  - Tích hợp `CartoonSpringList`, `RoughHighlight`, `KawaiiMascot` (`Backpack`) vào `StudentPortal.tsx`; tích hợp `RoughSketchBox`, `triggerCartoonBurst`, `KawaiiMascot` (`Planet` đủ 4 biểu cảm) vào `TheoryLabView.tsx`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v101.0 (Plan 01: Lõi Thư Viện Hoạt Hình Thật `WebStudioVN_Fusion` & Vũ Trụ Candy Comic `2.5px`)**:
  - Cài đặt `zdog`, `rough-notation`, `roughjs`, `animejs` + `@types/animejs`; tạo 5 component dùng chung trong `web/src/components/cartoon/` (`ZdogMathEmblem`, `RoughHighlight`, `RoughSketchBox`, `CartoonBurstFx`, `CartoonSpringList`).
  - Nâng cấp `KawaiiMascot` hỗ trợ 48 SVG (`12` nhân vật × `4` biểu cảm `happy`/`excited`/`blissful`/`shocked`) và hệ màu Vũ Trụ Candy `#0A1628` / Bầu Trời Candy `#EDF5FF` + viền Comic `2.5px` + bóng cứng `4px 4px 0` trong `web/src/index.css`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v100.0 (Plan 03: Sân Khấu Đối Kháng 2 Bên 60fps Ở Cả 4 Ải)**:
  - Tạo `web/src/components/game3d/CartoonEnemySprite.tsx` (kẻ địch 4 Ải không khung vuông + `getStageEnemyMeta`) và viết lại `KnightArenaStageWebGL.tsx` thành sân khấu đối kháng 2 bên 60fps (`CartoonHeroAvatar` mặc đồ `wardrobe` vs `CartoonEnemySprite`, HUD Tim Đỏ / `enemyHp%` / `⚡ TUYỆT KỸ COMBO x3!` / `-1 ❤️`).
  - Truyền `wardrobe`, `hearts`, `maxHearts`, `gradeNum`, `studentName` từ `GameView.tsx` → `GameCampaignPlayer.tsx` → `GameStage3DCanvas.tsx` (`h-[220px] sm:h-[260px]`).
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` overflow và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v99.0 (Plan 02: Nhân Vật Hoạt Hình Nam/Nữ, Cửa Hàng Thời Trang Kim Cương & Khóa Giới Tính D1)**:
  - Tạo `wardrobeCatalog.ts` / `wardrobeCatalog.mjs` (46 món Nam/Nữ), `migrations/0056_student_wardrobe.sql` (đã chạy local & remote D1), 5 API bảo mật `/api/student/wardrobe/*` + `/api/admin/students/:id/unlock-gender` trong `worker/index.mjs` & `src/lib/api.ts`.
  - Tạo `CartoonHeroAvatar.tsx` (SVG 5 lớp Nam/Nữ trong suốt) và `WardrobeShopModal.tsx` (chọn giới tính 1 lần + thử vũ khí + mua bằng 💎), tích hợp vào `App.tsx`, `StudentPortal.tsx`, `GameView.tsx` & `AdminDashboard.tsx`.
  - `npm run check` (`20/20` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v98.0 (Plan 01: Cartoon Studio 3D `WebStudioVN_Fusion` & Sửa Dứt Điểm Nút Lọc Bị Dẹt)**:
  - Tạo `web/src/components/ui/CartoonIcon.tsx` (`CartoonIcon` + `KawaiiMascot`) cùng bộ 80 icon `web/public/icons/cartoon/*.svg` & 24 linh vật `web/public/icons/kawaii/*.svg`; nâng cấp `.ribbon-filter-pill*` (`min-height: 38px`, `border-bottom-width: 4px`), `.cartoon-btn-3d`, `.cartoon-card-3d` trong `web/src/index.css`.
  - Gắn `<CartoonIcon />` & nút Thu gọn Sidebar góc trên vào `web/src/App.tsx`; gắn `<CartoonIcon />` & `<KawaiiMascot size={48} />` vào `StudentPortal.tsx`, `TheoryLabView.tsx`, `GameView.tsx`, `AdminDashboard.tsx`.
  - `npm run check` (`19/19` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` overflow và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v97.0 (Plan C: Động Cơ 3D Game Studio 60fps & Bộ 12 Tài Sản 3D HD)**:
  - Xóa `web/src/components/game3d/heroModels3D.ts`; bỏ hoàn toàn chế độ 2D fallback và nút `3D WebGL ↔ 2D` trong `GameSagaMap3D.tsx` & `GameStage3DCanvas.tsx`.
  - Viết lại `KnightFortressMapWebGL.tsx` & `KnightArenaStageWebGL.tsx` sử dụng đủ 12 ảnh 3D HD tại `web/public/images/game3d/` (bản đồ 4 điểm nóng, 4 bối cảnh Ải, 3 nhân vật 3D, 4 Trùm Cuối theo khối lớp) và nâng cấp 3 thẻ Chọn Nhân Vật trong `GameView.tsx`.
  - `npm run check` (`19/19` unit tests, `tsc --noEmit`, `vite build`), `tests/e2e-cloudflare-fullstack.mjs` (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `forumUpgradeTested: true`) và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v95.0 (Plan A: App Studio Left Sidebar `#06131A`, 7 Tab Màu Riêng & Xóa Sạch Nền Be)**:
  - Xóa sạch `#EAE4D8` / `#FFFDF8` trong `web/src/index.css`; bổ sung `.app-sidebar-shell` (`#06131A`), `.studio-topbar`, `.taskbar-pill-*` và `[data-active-tab]` cho 7 tab.
  - Tái cấu trúc `web/src/App.tsx` sang Left Sidebar `w-[220px]`/`w-[72px]`, 7 tab màu riêng (`TAB_STUDIO_THEME`), Mobile Drawer (`< lg`), Studio Topbar và reset cache theme sang `sml_theme_v95` (mặc định Dark Obsidian-Teal `#0B1E28`).
  - Cập nhật selector Left Sidebar + Mobile Drawer trong `web/tests/e2e-cloudflare-fullstack.mjs`; `npm run check` (`19/19`), `e2e-cloudflare-fullstack.mjs` (`ok: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360/390/768/1024/1440px`) `0px` overflow và deploy Cloudflare Workers (`https://toan.thaytung.workers.dev`) PASS.
- [x] **v94.0 (Plan 05: 3 Nhân Vật 3D Khác Biệt & 4 Sân Khấu Game 3D WebGL)**:
  - Tạo `web/src/components/game3d/heroModels3D.ts` (3 mô hình `knight`/`mage`/`ranger` + `createBossMesh3D` + `createHeroProjectile3D`) và `web/src/components/game3d/KnightArenaStageWebGL.tsx` (4 cảnh 3D theo `stageNum === 1..4` + `dispose()` đầy đủ).
  - Cập nhật `web/src/components/GameStage3DCanvas.tsx` tích hợp `useGraphicsMode()`, `React.lazy`/`Suspense` và nút gạt `3D WebGL ↔ 2D` trong khung `h-[170px] sm:h-[235px]`.
  - `npm run check` PASS (`19/19` unit tests, `tsc --noEmit`, `vite build` tách chunk lazy `three.module` + `KnightArenaStageWebGL`), `tests/e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`), và đã deploy Cloudflare Workers production (`https://toan.thaytung.workers.dev`).
- [x] **v93.0 (Plan 04: Bản Đồ 3D WebGL Hiệp Sĩ Đấu Boss — Three.js Lazy Chunk & 3D/2D Auto Switch)**:
  - Cài đặt `three` + `@types/three`, tạo `web/src/components/game3d/useGraphicsMode.ts` (100% React state, 0 `localStorage`/`sessionStorage`, mặc định `'3d'` khi `>= 768px && webglSupported`, `'2d'` khi `< 768px`) và `web/src/components/game3d/KnightFortressMapWebGL.tsx` (3 Đảo Pháo Đài + Đảo 4 Đấu Trùm + Raycaster + `dispose()` đầy đủ).
  - Tích hợp nút gạt `3D WebGL ↔ 2D`, `React.lazy`/`Suspense` và thanh thoại Hiệp Sĩ / Trùm vào `GameSagaMap3D.tsx` & `GameView.tsx`, giữ nguyên 100% logic game & selector E2E.
  - `npm run check` PASS (`19/19` unit tests, `tsc --noEmit`, `vite build` tách riêng chunk `KnightFortressMapWebGL-C8vdSjqT.js`), `tests/e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `vioEduGameTested: true`, `noTokenInWebStorage: true`, `mobileNoOverflow: true`), và đã deploy Cloudflare Workers production (`https://toan.thaytung.workers.dev`).
- [x] **v92.0 (Plan 03: Command Bar & Unified Toolbars — Micro-Studio)**:
  - Đã thêm Micro-Studio CSS classes (`.command-bar-shell`, `.command-nav-rail`, `.command-nav-item*`, `.taskbar-icon-dock`, `.unified-action-ribbon`, `.ribbon-filter-pill*`) trong `web/src/index.css` và chuẩn hóa `App.tsx` cùng 6 màn hình (`StudentPortal.tsx`, `TheoryLabView.tsx`, `GameView.tsx`, `ForumView.tsx`, `MathVerseView.tsx`, `AdminDashboard.tsx`), loại bỏ hoàn toàn `font-editorial-serif`.
  - `npm run check` PASS (`19/19` unit tests, `tsc --noEmit`, `vite build`); `tests/e2e-cloudflare-fullstack.mjs` PASS (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).
  - Đã deploy Cloudflare Workers production (`https://toan.thaytung.workers.dev`) và xác minh 5 viewport (`360/390/768/1024/1440px`) không tràn ngang + `navClipAudit` = `0px` tại `1280px`.
- [x] **v91.0 (Plan 02: Trang chủ Above-the-Fold `1366×768` gọn thoáng, bỏ Serif nặng & Phòng Học Thử KaTeX 2 cột)**:
  - Tái cấu trúc `web/src/components/HomeLanding.tsx`: bỏ sạch `font-editorial-serif` & tiêu đề 2 màu, Hero 2 cột thoáng với `data-testid="hero-primary-cta"` (`.btn-amber-contrast`) đặt trên dải số liệu (`ctaBottom <= 720px` tại `1366×768`), cột phải chỉ giữ ảnh Học viện (`loading="eager"`) + 1 thẻ nổi nhỏ; tách Band 2 (Phòng Học Thử KaTeX + Thẻ lật 3D `aria-label="Chạm để lật thử thẻ lý thuyết"`), Band 3–5 (3 Không gian, Lộ trình 5 Mốc, CTA cuối `.teal-band-deep`).
  - Bổ sung kiểm tra `heroAboveTheFoldOk` (`1366×768`, `ctaBottom <= 720`) vào `web/tests/e2e-cloudflare-fullstack.mjs`: `npm run check` (**19/19** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`ok: true`, `homeVisualAuditOk: true`, `heroAboveTheFoldOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v90.0 (Plan 01: Mặc định Deep Teal-Slate đậm `#0B1F26`, Cam Hoàng Kim tương phản, Chế độ Đa Sắc & Bỏ font Serif nặng)**:
  - Nâng cấp `web/src/index.css`: ánh xạ `.font-editorial-serif` sang `Plus Jakarta Sans`, thiết lập Deep Teal-Slate đậm (`.dark`) & Cát Ấm (`Light`), bổ sung `.btn-amber-contrast` và chế độ Đa Sắc Tương Phản (`[data-palette='multicolor']`), giữ `.video-focus-smooth` 60fps.
  - Nâng cấp `web/src/App.tsx`: mặc định `darkMode = true`, thêm gói `multicolor` (`Đa Sắc Tương Phản (Dễ nhìn)`), bỏ serif nặng ở logo & dùng `.btn-amber-contrast` cho tab active ở chế độ Đa Sắc.
  - Cập nhật `web/tests/e2e-cloudflare-fullstack.mjs` kiểm tra tương phản `h1` theo chế độ tối mặc định (`isDark ? lum > 180 : lum < 80`): `npm run check` (**19/19** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v89.0 (Plan 04: Teal Glassmorphism cho Diễn đàn, MathVerse & Quản trị Giáo viên + Bộ chọn/Upload Ảnh bìa Lớp học — Hoàn tất v86.0–v89.0)**:
  - Nâng cấp `web/src/components/ForumView.tsx`: `.teal-band-deep` + `TealReveal`, Sidebar `.teal-glass-panel`, Form & bài viết `.teal-glass-card`, bài Ghim viền Teal Ngọc Bích + huy hiệu Vàng Đồng, bảo toàn `FileAttachmentStager`, Lightbox & `forumUpgradeTested`.
  - Nâng cấp `web/src/components/MathVerseView.tsx`: `.teal-band-deep` + `TealReveal`, Carousel `.teal-glass-panel`, 4 thẻ điểm nổi bật & 3 bước `TealGlassCard` / `.teal-glass-card`.
  - Nâng cấp `web/src/components/AdminDashboard.tsx`: `.teal-band-deep` + `TealReveal`, `.teal-glass-panel` thanh tab & `.teal-glass-card` bảng dữ liệu, bổ sung nút & Modal **`Đổi Ảnh Bìa Khóa Học`** (8 mẫu `COURSE_COVER_PRESETS`, upload ảnh nén từ máy & khôi phục mặc định qua `POST /api/admin/courses/:id/cover`).
  - Tổng kiểm thử cuối cùng `v86.0–v89.0`: `npm run check` (**19/19** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360px`, `390px`, `768px`, `1024px`, `1440px`) 0 tràn ngang & toàn bộ ảnh `naturalWidth > 0`, deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v88.0 (Plan 03: Teal Glassmorphism & Motion Studio cho Cổng Học sinh, Phòng Lý thuyết & Đấu trường Trò chơi)**:
  - Nâng cấp `web/src/components/StudentPortal.tsx`: `.teal-band-deep` + `TealReveal`, `.teal-glass-card`, nút active dải Teal & `.btn-teal-primary`, bảo toàn 100% `resolveCourseCoverImage`, `<ClassroomVideoStage />` 60fps & `.video-focus-smooth`, `Tin nhắn riêng từ Thầy`.
  - Nâng cấp `web/src/components/TheoryLabView.tsx`: `.teal-band-deep` + `TealReveal`, `.teal-glass-panel` bộ chọn 5 khối, `.teal-glass-card` thẻ Chương / Focus Quiz / Chẩn đoán 3 màu, bảo toàn `savedSession` + `sessionWatchedVideoIds`.
  - Nâng cấp `web/src/components/GameView.tsx`: Top HUD `.teal-band-deep` + `TealReveal`, `.teal-glass-panel` thanh tab & khối 6–9, `.teal-glass-card` cột Chương / Điểm danh / Nhiệm vụ / Thử thách nhanh / BXH 4+ / Kho Báu, giữ nguyên 100% Chiến trường 4 Ải 3D & `vioEduGameTested`.
  - Kiểm thử `npm run check` (**19/19** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v87.0 (Plan 02: Sticky Header Kính Mờ Teal & Trang Chủ Teal Glassmorphism 5 Mốc Lộ Trình)**:
  - Nâng cấp `web/src/App.tsx`: shell `.teal-band-mist`, `<header>` `.teal-glass-header` kèm viền đáy Teal–Cyan, đồng bộ 100% nút tab active bằng dải Teal Ngọc Bích (`from-[#0F766E] via-[#0D9488] to-[#0891B2]`).
  - Nâng cấp `web/src/components/HomeLanding.tsx`: 5 dải Teal Glassmorphism (`.teal-band-mist` ↔ `.teal-band-glass` ↔ `.teal-band-deep`), `TealReveal` & `TealGlassCard`, mở rộng Lộ trình lên **5 mốc** (`Toán 6–9` + `Ôn thi vào 10` kèm ảnh `/images/grade-10-editorial.jpg`), bảo toàn 100% `homeVisualAuditOk` & `overflow-x-clip`.
  - Kiểm thử `npm run check` (**19/19** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v86.0 (Plan 01: Fix ảnh bìa Ôn thi vào 10 / lớp mới, Migration `cover_image` & Hệ nền tảng Teal Glassmorphism)**:
  - Áp dụng đồng bộ `web/migrations/0055_course_cover_image_v86.sql` (`cover_image TEXT` trên `courses`) lên D1 `--local` & `--remote`, cập nhật `GET /api/student/catalog` & thêm `POST /api/admin/courses/:id/cover` trong `web/worker/index.mjs` kèm unit test mới (**19/19** PASS).
  - Bổ sung `web/public/images/grade-10-editorial.jpg` & `grade-default-editorial.jpg`, mở rộng `web/src/index.css` với hệ Teal Glassmorphism (`.teal-band-*`, `.teal-glass-*`, `.btn-teal-*`) và tạo `web/src/components/ui/TealGlassPrimitives.tsx` (`resolveCourseCoverImage`, `COURSE_COVER_PRESETS`, `TealReveal`, `TealGlassCard`, `TealSectionHeader`).
  - Cập nhật `web/src/components/StudentPortal.tsx` dùng `resolveCourseCoverImage` + `onError` fallback về `DEFAULT_COURSE_COVER`, sửa dứt điểm ảnh bìa `"Ôn thi vào 10"`.
  - Kiểm thử `npm run check` (**19/19** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v85.0 (Plan 03: Ảnh minh họa `Editorial Book` cho Banner Diễn đàn, Phòng Lý thuyết & Đấu trường Game — Hoàn tất Bộ 8 Ảnh v83.0–v85.0)**:
  - Cập nhật `web/src/components/TheoryLabView.tsx`: khung ảnh minh họa bên phải Banner `.band-ink-navy` (`hidden md:block`) tự đổi theo khối lớp `grade-{6,7,8,9}-editorial.jpg` (fallback `home-theory-editorial.jpg`).
  - Cập nhật `web/src/components/ForumView.tsx`: khung ảnh `home-classroom-editorial.jpg` bên phải Banner `.band-ink-navy` (`hidden md:block`), bảo toàn 100% `forumUpgradeTested` & Upload đa tệp.
  - Cập nhật `web/src/components/GameView.tsx`: khung ảnh `home-arena-editorial.jpg` ở góc phải Top Command HUD (`hidden md:block`), bảo toàn 100% `vioEduGameTested` & Navy Arena 4 Ải 3D.
  - Tổng kiểm thử cuối cùng Bộ 8 Ảnh `Editorial Book` (`v83.0–v85.0`): `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360px`, `390px`, `768px`, `1024px`, `1440px`) 0 tràn ngang & toàn bộ ảnh `naturalWidth > 0`, deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v84.0 (Plan 02: Bộ 4 ảnh minh họa khối lớp Toán 6–9 `grade-{6,7,8,9}-editorial.jpg` trên Lộ trình Trang chủ & Thẻ Khóa học)**:
  - Bổ sung 4 ảnh vào `web/public/images/`: `grade-6-editorial.jpg`, `grade-7-editorial.jpg`, `grade-8-editorial.jpg`, `grade-9-editorial.jpg`.
  - Cập nhật `web/src/components/HomeLanding.tsx` (Dải 4): khung trưng bày ảnh khối đang chọn `aspect-video` (`loading="eager"`, `decoding="async"`) kèm chú thích `Minh họa trọng tâm Toán {id} • KNTT`.
  - Cập nhật `web/src/components/StudentPortal.tsx`: ảnh bìa từng thẻ khóa học hiển thị ảnh khối lớp tương ứng kèm thẻ nhãn công thức KaTeX nền giấy ngà nổi ở góc dưới ảnh, bảo toàn 100% `<ClassroomVideoStage />` 60fps & `Tin nhắn riêng từ Thầy`.
  - Kiểm thử `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v83.0 (Bộ 4 ảnh minh họa `Editorial Book Illustration` 1200×675 & khung sách in chú thích biên tập trên Trang chủ)**:
  - Bổ sung 4 ảnh mới vào `web/public/images/`: `home-hero-editorial.jpg`, `home-classroom-editorial.jpg`, `home-arena-editorial.jpg`, `home-theory-editorial.jpg`.
  - Cập nhật `web/src/components/HomeLanding.tsx`: thay thế 4 ảnh cũ (`width={1200} height={675} decoding="async"`, `eager` cho Hero / `lazy` cho 3 Showcase), đặt 3 ảnh Showcase trong khung lề giấy `aspect-video` kèm thanh chú thích `Hình 01 • Phòng Học Video 60fps`, `Hình 02 • Đấu Trường 4 Game`, `Hình 03 • Chẩn Đoán 3 Màu`.
  - Kiểm thử `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v82.0 (WebStudioVN Plan 04: Đồng bộ `Editorial Book V3` cho Diễn đàn, MathVerse & Quản trị Giáo viên — Hoàn tất v79.0–v82.0)**:
  - Nâng cấp `web/src/components/ForumView.tsx`: `.band-ink-navy` + `Newsreader`, `.book-frame`, bộ lọc Đỏ Son `#9F1239`, chip Hashtag tông giấy ngà–mực trầm, bài Ghim viền Đỏ Son, bảo toàn 100% `FileAttachmentStager`, `AttachmentList`, Lightbox & `forumUpgradeTested`.
  - Nâng cấp `web/src/components/MathVerseView.tsx`: `.band-ink-navy` + link `tungmathverse` (`.btn-book-crimson`), Carousel trong `.book-double-frame`, 4 thẻ điểm nổi bật & 3 bước `.book-frame` đánh số `01–04`.
  - Nâng cấp `web/src/components/AdminDashboard.tsx`: Console Header `.band-ink-navy`, 4 KPI & thanh tab ngang `.book-frame` đồng bộ `#9F1239`, bảng dữ liệu `.book-frame` + `overflow-x-auto`, bảo toàn 100% Tab `Nhắn tin riêng`, thẻ Video chuẩn Ảnh 2, `AdminVideoWatchersCard` & `AdminLoginHistoryCard`.
  - Tổng kiểm thử cuối cùng Siêu Big Update WebStudioVN (`v79.0–v82.0`): `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), kiểm tra 5 viewport (`360px`, `390px`, `768px`, `1024px`, `1440px`) 0 tràn ngang, deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v81.0 (WebStudioVN Plan 03: Đồng bộ `Editorial Book V3` cho Cổng Học sinh, Phòng Lý thuyết & Trò chơi)**:
  - Nâng cấp `web/src/components/StudentPortal.tsx`: `.band-ink-navy` + `Newsreader`, thanh lọc & 4 thẻ khóa học `.book-frame` (dải màu khối `h-1.5` + khung KaTeX giấy ngà + `.btn-book-crimson`), vỏ Classroom `.book-frame` bảo toàn 100% `<ClassroomVideoStage />` 60fps & `Tin nhắn riêng từ Thầy`.
  - Nâng cấp `web/src/components/TheoryLabView.tsx`: tiêu đề `.band-ink-navy`, bộ chọn 5 khối & lưới chương 2 cột `.book-frame` (`font-editorial-serif` + `.btn-book-crimson`/`.btn-book-ink`), bảo toàn 100% Chẩn đoán 3 màu, Video tự động đánh dấu & Hướng dẫn 4 bước.
  - Nâng cấp `web/src/components/GameView.tsx`: vỏ ngoài `.book-frame` + `font-editorial-serif` + nút lọc `bg-[#9F1239]` (3 tab phụ, khối 6–9, cột Chương, Điểm danh/Nhiệm vụ, Thử thách nhanh, BXH 4+ & Kho Báu), giữ nguyên 100% Navy Arena 4 Ải 3D & `vioEduGameTested`.
  - Kiểm thử `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v80.0 (WebStudioVN Plan 02: Trang Sách Biên Tập `Editorial Book V3` cho Trang chủ, Sticky Header Giấy Ngà & Bộ Font Sách In)**:
  - Nâng cấp `web/index.html` & `web/src/index.css`: nạp Google Fonts `Newsreader` + `Be Vietnam Pro` đầy đủ dấu tiếng Việt, giữ nguyên preconnect YouTube & các lớp tab cũ, bổ sung `.font-editorial-serif`, `.band-paper`, `.band-paper-warm`, `.band-ink-navy`, `.book-frame`, `.book-double-frame`, `.btn-book-crimson` & `.btn-book-ink`.
  - Nâng cấp `web/src/App.tsx`: shell & Sticky Header Giấy Ngà `#FAF8F5` (dark `#141210`), thương hiệu `Newsreader`, tab Trang chủ Đỏ Son `#9F1239` & bảng màu trầm học thuật cho các tab trong app.
  - Tái thiết kế `web/src/components/HomeLanding.tsx` theo `DESIGN.md` (Hướng A — Biến thể V3): Masthead `Newsreader` + bố cục 40%/60% (`book-double-frame` Giải nhanh KaTeX + ảnh 3D) cùng 4 dải xen kẽ `.band-paper-warm` ↔ `.band-paper` ↔ `.band-paper-warm` ↔ `.band-ink-navy`.
  - Kiểm thử `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v78.0 (Plan 03: Tối ưu hóa phát Video siêu mượt 60fps & cô lập re-render Classroom — Hoàn tất dự án v76.0–v78.0)**:
  - Nâng cấp `web/index.html` & `web/src/index.css`: thêm `preconnect`/`dns-prefetch` YouTube, `.video-focus-smooth` (tắt `backdrop-filter`/animation nền khi xem video), `.video-stage-isolated` (`contain: layout paint`), và `.chapter-list-cv` (`content-visibility: auto`).
  - Tạo `web/src/components/ui/ClassroomVideoStage.tsx` (`React.memo`) cô lập hoàn toàn `YT.Player` & polling `watchPct` nội bộ; tích hợp vào `web/src/components/StudentPortal.tsx` kèm nút `⚡ Siêu mượt 60fps: Bật / Tắt` (mặc định bật) & `.chapter-list-cv` trên danh mục chương, triệt tiêu re-render mỗi giây khi xem video.
  - Tổng kiểm thử cuối cùng dự án `v76.0–v78.0`: `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v77.0 (Plan 02: Giao diện Nhắn tin riêng 2 chiều Giáo viên ↔ Học sinh & Upload đa tệp Diễn đàn với Khay chờ xác nhận)**:
  - Tạo mới `web/src/components/ui/FileAttachmentStager.tsx`: khay chọn/kéo-thả tối đa 3 tệp (≤ 1.5 MB/tệp hoặc `+ Link Google Drive`), kiểm tra an toàn định dạng, thẻ chờ xác nhận gửi, `uploadStagedAttachments` và `AttachmentList` tải tệp lưu 10 ngày.
  - Nâng cấp `web/src/components/AdminDashboard.tsx`: thêm Tab `Nhắn tin riêng` (`dm`) với 2 chế độ `Chat 1-1 từng học sinh` & `Chọn nhiều HS / Gửi cả lớp`, bộ lọc/tìm kiếm, hội thoại 2 chiều, xóa tin & gửi kèm đa tệp.
  - Nâng cấp `web/src/components/StudentPortal.tsx`: thêm nút `Tin nhắn riêng từ Thầy` kèm badge chưa đọc & Modal hội thoại 2 chiều cho phép tải tệp và trả lời kèm tệp.
  - Nâng cấp `web/src/components/ForumView.tsx`: tích hợp `FileAttachmentStager` & `AttachmentList` vào cả form đăng bài mới và khung bình luận từng bài viết (bảo toàn 100% `forumUpgradeTested` & Lightbox).
  - Kiểm thử `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `noTokenInWebStorage: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v76.0 (Plan 01: Backend D1 Nhắn tin riêng 2 chiều Giáo viên ↔ Học sinh & Hệ thống tệp đính kèm đa định dạng tự xóa sau 10 ngày)**:
  - Áp dụng đồng bộ `web/migrations/0054_direct_messages_and_attachments_v76.sql` (`file_attachments`, `direct_messages`, chỉ mục & `attachment_ids_json` cho `forum_posts`/`forum_comments`) lên cả D1 `--local` & `--remote`.
  - Bổ sung vào `web/worker/index.mjs`: `purgeExpiredAttachmentsAndDms` (kèm `scheduled` cron), `validateAttachmentInput` (chặn đuôi nguy hiểm, giới hạn 1.5 MB / link Drive), `POST /api/attachments/upload`, `GET /api/attachments/:id` (cô lập DM `403`, `Content-Disposition: attachment`, `X-Content-Type-Options: nosniff`), đầy đủ API DM 2 chiều Admin/Student (hỗ trợ gửi 1-1 & hàng loạt tối đa 100 HS) và hỗ trợ đa tệp cho Diễn đàn.
  - Bổ sung 3 unit test bảo mật mới trong `web/tests/worker.test.mjs`: `npm run check` (**18/18** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v75.0 (Vibrant Gradient Studio — Plan 03: Đồng bộ Trò chơi, MathVerse, Diễn đàn & Quản trị Giáo viên — Hoàn tất v73.0–v75.0)**:
  - Nâng cấp `web/src/components/GameView.tsx`: 3 tab phụ 3 màu gradient, bộ chọn Khối 6–9 đồng bộ 4 màu Trang chủ, Cửa hàng/Nhiệm vụ/BXH viền màu & độ hiếm RPG + nút `.btn-vibrant-*`, bảo toàn Navy Arena 4 Ải & `vioEduGameTested`.
  - Nâng cấp `web/src/components/MathVerseView.tsx`: Banner & CTA Vũ trụ Cyan–Indigo–Violet, Carousel viền cyan, 4 thẻ điểm nổi bật & 3 bước đa sắc.
  - Nâng cấp `web/src/components/ForumView.tsx`: Banner Hồng San Hô–Cam Đào, Sidebar lọc khối 4 màu & Hashtag 5 màu tươi sáng, bài Ghim Hổ phách–Vàng Kim, nút `.btn-vibrant-rose`, bảo toàn `forumUpgradeTested` & Lightbox.
  - Nâng cấp `web/src/components/AdminDashboard.tsx`: Banner Lục Bảo–Xanh Hoàng Gia, 4 KPI 4 màu rực rỡ, thanh tab ngang đa sắc theo từng tab quản trị, giữ nguyên thẻ Video chuẩn Ảnh 2, `AdminVideoWatchersCard` & `AdminLoginHistoryCard`.
  - Tổng kiểm thử cuối cùng Vibrant Gradient Studio (`v73.0–v75.0`): `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v74.0 (Vibrant Gradient Studio — Plan 02: Cổng Học sinh Ngọc Lam–Xanh Biển & Phòng Lý thuyết Tím–Hồng Ngọc)**:
  - Nâng cấp `web/src/components/StudentPortal.tsx`: Banner Gradient Ngọc Lam–Xanh Biển sâu, thanh lọc gradient Ngọc Lam–Lục Bảo, 4 thẻ Khóa học Toán 6–9 đồng bộ 4 màu chuyển sắc khớp Trang chủ (ảnh bìa, viền, thanh tiến độ, nút `.btn-vibrant-*`) + huy hiệu Vàng Kim khóa Nâng cao, 4 tab Classroom sáng 4 gradient riêng, bảo toàn 100% `YT.Player`.
  - Nâng cấp `web/src/components/TheoryLabView.tsx`: Banner Gradient Tím Chàm–Hồng Ngọc + nút Hướng dẫn 4 bước `.btn-vibrant-amber`, bộ chọn 5 khối sáng 5 màu định danh (`Toán 6–9` & `Ôn thi vào 10`), lưới 2 cột thẻ chương trắng đặc có dải nhấn `h-1.5` + viền + badge + CTA gradient theo trạng thái chẩn đoán / màu khối, đồng bộ nút gradient trong Focus Quiz & Báo cáo 3 màu.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v73.0 (Vibrant Gradient Studio — Plan 01: 5 Dải Nền Chuyển Sắc, 6 Nút Gradient, Header Đa Sắc Theo Tab & Trang Chủ 5 Vùng Rực Rỡ)**:
  - Nâng cấp `web/src/index.css`: bổ sung 5 dải nền full-bleed Light/Dark (`.band-hero-vibrant`, `.band-sky-indigo`, `.band-mint-emerald`, `.band-amber-rose`, `.band-cosmic-cta`), 6 nút bấm chuyển sắc (`.btn-vibrant-sky`/`.btn-vibrant-emerald`/`.btn-vibrant-violet`/`.btn-vibrant-amber`/`.btn-vibrant-rose`/`.btn-vibrant-cosmic`) và `.header-rainbow-bar`.
  - Nâng cấp `web/src/App.tsx`: Header đa sắc theo từng tab active (desktop & mobile dock) kèm dải viền đa sắc `2px` dưới đáy Sticky Header, giữ 0px cắt chữ `1280px`.
  - Nâng cấp `web/src/components/HomeLanding.tsx`: 5 vùng Trang chủ chuyển sắc rực rỡ với 4 thẻ chỉ số 4 màu, 3 thẻ không gian học tập 3 gradient riêng, Try-It Lab & Lộ trình 4 khối sáng 4 màu định danh Toán 6–9 và Final CTA `.band-cosmic-cta`.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v72.0 (Plan 04: Đồng bộ Editorial Contrast Studio cho Game, MathVerse, Diễn đàn & Quản trị Giáo viên — Hoàn tất Big Update v69.0–v72.0)**:
  - Nâng cấp `web/src/components/GameView.tsx`: giữ khung Chiến trường Chương 3D, Top HUD & Podium Top 1–2–3 trên nền Navy đậm sắc nét; đồng bộ thanh tab phụ, bộ chọn Khối lớp (`Toán 6–9`), cột chọn Chương, Điểm danh/Nhiệm vụ, Thử thách nhanh, BXH Hạng 4+ & Cửa hàng sang `.editorial-card` trắng đặc + nút active tương phản cao + `editorial-btn-primary`, bảo toàn 100% `vioEduGameTested`.
  - Nâng cấp `web/src/components/MathVerseView.tsx`: Header Navy đậm + link `tungmathverse`, Carousel ảnh minh họa tự chuyển động trong `.editorial-card`, lưới 4 thẻ điểm nổi bật + Hướng dẫn 3 bước `.editorial-card` & CTA cuối Navy đậm.
  - Nâng cấp `web/src/components/ForumView.tsx`: Header Navy đậm, Sidebar/Form/Danh sách bài viết/Bình luận `.editorial-card` trắng đặc bỏ nền pastel, nút lọc active tương phản cao, bảo toàn 100% Ghim bài, Hashtag, ảnh lớn & Lightbox Zoom/Pan/Download (`forumUpgradeTested`).
  - Nâng cấp `web/src/components/AdminDashboard.tsx`: phong cách Stripe Dashboard Editorial với Header Navy đậm, 4 KPI `.editorial-card`, thanh tab quản trị nằm ngang mở rộng 100% chiều ngang nội dung, bảng & thẻ quản trị `.editorial-card` (giữ nguyên thẻ Video chuẩn Ảnh 2, `AdminVideoWatchersCard`, `AdminLoginHistoryCard`).
  - Tổng kiểm thử cuối cùng Big Update Editorial Contrast Studio (`v69.0–v72.0`): `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v71.0 (Plan 03: Tái thiết kế Cổng Học sinh & Phòng Chẩn đoán Lý thuyết chuẩn Editorial Contrast Studio)**:
  - Nâng cấp `web/src/components/StudentPortal.tsx`: khối chào & Mục tiêu ngày Navy đậm (`bg-slate-900 dark:bg-slate-950`), thanh lọc `.editorial-card` nút active tương phản cao (`bg-slate-900 text-white dark:bg-primary dark:text-slate-950`), thẻ khóa học `.editorial-card` giữ 4 tông ảnh bìa KaTeX trầm phân biệt lớp 6–9 & đồng bộ nút CTA `editorial-btn-primary`, phòng học Video + Sidebar + 4 tab bỏ nền pastel, bảo toàn 100% `YT.Player` auto-complete, Infographic 200% & Thẻ lật 3D.
  - Nâng cấp `web/src/components/TheoryLabView.tsx`: tiêu đề Navy đậm + giữ nguyên nút & modal Hướng dẫn học tập 4 bước, bộ chọn khối lớp `.editorial-card` tương phản cao, lưới thẻ chương 2 cột 3 tầng `.editorial-card` trắng đặc (bỏ nền tím pastel, 0 đè chữ/nút, nút `editorial-btn-primary`), nâng cấp Focus Quiz Studio & Báo cáo chẩn đoán 3 màu theo bài học.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v70.0 (Plan 02: Trang chủ Editorial 5 dải nền xen kẽ `.band-white`/`.band-slate`/`.band-navy`, Try-It Lab tương phản cao & Lộ trình 4 khối)**:
  - Tái cấu trúc `web/src/components/HomeLanding.tsx` thành chuỗi 5 `<section>` full-bleed xen kẽ (`band-white` → `band-slate` → `band-white` → `band-slate` → `band-navy`, container `max-w-[1280px]`): Hero 2 cột (`h1` `text-foreground dark:text-white`) + 3 thẻ Visual Showcase 3D viền mảnh trên cùng & CTA đồng bộ `editorial-btn-primary` + Try-It Lab bỏ nền pastel và khắc phục trắng-trên-trắng nút `Toán 6–9` (`bg-slate-900 text-white dark:bg-primary dark:text-slate-950`) + Lộ trình 4 khối KNTT trên `.band-slate` + Final CTA `.band-navy`.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v69.0 (Plan 01: Editorial Contrast Studio 3-Layer Design System, Full-width Sticky Header & 3 Disciplined Palettes)**:
  - Nâng cấp `web/src/index.css` & `web/src/components/ui/nexus-primitives.tsx`: thiết lập 3 gói màu kỷ luật (`ocean` mặc định `#0284C7` + alias `teal`, `royal` `#1D4ED8` + alias `blue`, `emerald` `#0F766E`), 3 tầng nền `.band-white` / `.band-slate` / `.band-navy`, `.editorial-card`, `.editorial-btn-primary`, `.editorial-header` và bề mặt rắn sắc nét cho `MagicGlassCard`, `VisionTabBanner`, `GlowPillButton` (bảo toàn `w-full`, KaTeX & `prefers-reduced-motion`).
  - Nâng cấp `web/src/App.tsx`: thay thanh pill nổi bằng Full-width Sticky Header (`h-16 max-w-[1320px]`), thống nhất 1 màu nhấn `bg-primary text-primary-foreground` cho mọi tab đang chọn & menu `Khám phá`, chuẩn hóa 3 gói màu qua `normalizePalette()`, và mở toàn chiều rộng `<main>` cho Trang chủ.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v68.0 (Đồng bộ thẻ Video chuẩn Ảnh 2 cho Toán nâng cao & Toàn hệ thống + Chế độ 3 mạng cho cả 4 Ải Game)**:
  - Chuẩn hóa toàn bộ thẻ video quản trị trong `web/src/components/AdminCourseTracksPanel.tsx` & `web/src/components/AdminDashboard.tsx` theo chuẩn Ảnh 2: ảnh thu nhỏ 16:9 YouTube `hqdefault.jpg` (`w-36 sm:w-40`) bên trái + khối 3 dòng bên phải (`flex-wrap`, `min-w-0`, `break-words`, `overflow-hidden`) gồm tiêu đề/huy hiệu, breadcrumb teal/cyan và toàn bộ nút thao tác không bị cắt xén.
  - Áp dụng **Chế độ 3 mạng** thống nhất cho cả 4 Ải trong `web/src/components/GameCampaignPlayer.tsx`: hiển thị `campaign-hearts-hud` trên Top HUD ở cả 4 Ải, sai nối cặp hoặc sai câu hỏi (khi hết Khiên) trừ 1 tim, không cho thử lại câu sai, hết mạng (`hearts === 0`) thua ngay (`passed: false`, sự kiện `defeat`).
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v67.0 (Plan Nhỏ 4: Tái cấu trúc mạnh mẽ Tab Game 2 Cột Thông Minh — Hoàn tất Master Plan v64–v67)**:
  - Tái thiết kế `web/src/components/GameView.tsx` thành **Smart 2-Column Command Arena**: Top Command HUD 1 dòng (Avatar + `LV. X` + XP bar + 3 pill `🏆 Điểm BXH` / `⚡ XP` / `💎 Kim cương` + 3 tab chuyển đổi), cột trái cố định (`lg:sticky`) chứa thanh chọn Chương + ngăn kéo thu gọn `🎁 Điểm danh 7 ngày & Nhiệm vụ hôm nay` + Giải đấu Tuần, cột phải chứa 3 Thẻ Cấp Độ Neon -> dải chọn 3 Hệ Anh Hùng RPG 1 dòng -> `<GameSagaMap3D />` -> lưới 2×2 4 Ải RPG thống nhất -> thanh Thử thách nhanh Chương (`Chinh phục ngay • Tính XP`), bảo toàn BXH Podium Top 1–2–3, `Đổi Khung Avatar` và 0 tràn ngang mobile.
  - Tổng kiểm thử cuối cùng Master Plan v64–v67: `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v66.0 (Plan Nhỏ 3: Đổi tên đồng bộ 4 Game gắn Anh Hùng xuyên suốt & Nâng cấp Chặng 2 Hành Lang Chớp Nhoáng nhân vật 3D lướt năng lượng)**:
  - Chuẩn hóa tên 4 Ải đồng bộ trên `web/worker/index.mjs`, `web/src/components/game3d/rpgHero.ts`, `GameView.tsx`, `GameSagaMap3D.tsx`, `GameStage3DCanvas.tsx`, `GameCampaignPlayer.tsx`: `🌉 Cầu Pha Lê Tri Thức`, `⚡ Hành Lang Chớp Nhoáng`, `🗼 Tháp Ánh Sáng Thử Thách`, `⚔️ Đấu Trường Trùm Cuối`, kèm huy hiệu Anh Hùng tham chiến & nhãn Canvas 3D.
  - Nâng cấp `web/src/components/game3d/stage2Race3D.ts`: thay xe đua bằng `drawHeroEnergySurfer` (`drawRpgHeroAvatar3D` cưỡi Ván Khiên `knight` / Vòng Ma Pháp `mage` / Cánh Gió `ranger`), nhảy parabol vượt tia laser với `drawDynamicShadow`, phản hồi va chạm laser đỏ, `drawVictoryPortal3D` và bảo toàn 0 NaN/rò rỉ.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `vioEduGameTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v65.0 (Plan Nhỏ 2: Bộ 4 Ảnh Minh Họa 3D mới & Xây dựng lại Trang chủ Visual Showcase 4 tầng)**:
  - Bổ sung 4 ảnh minh họa 3D vào `web/public/images/`: `home-hero-academy-3d.jpg`, `home-classroom-3d.jpg`, `home-rpg-arena-3d.jpg`, `home-theory-lab-3d.jpg`.
  - Xây dựng lại `web/src/components/HomeLanding.tsx` thành **Visual Showcase 4 Tầng** (Tầng 1: Hero Banner 2 cột + ảnh 3D 16:9 khung neon; Tầng 2: 3 thẻ Visual Showcase 3D `grid-cols-1 md:grid-cols-3`; Tầng 3: Interactive Try-It Lab KaTeX Quiz & Thẻ lật 3D; Tầng 4: Lộ trình 4 khối lớp KNTT Toán 6–9 & Final CTA; `text-foreground dark:text-white` đảm bảo tương phản Light/Dark & `overflow-x-clip`).
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v64.0 (Plan Nhỏ 1: Tự động nhận diện học xong Video YouTube + Nút & Modal Hướng dẫn học tập Phòng Lý thuyết)**:
  - Nâng cấp `web/src/components/StudentPortal.tsx`: bộ nạp singleton `loadYouTubeIframeApi()` (timeout 6s + fallback `<iframe>`), `YT.Player` với polling 2s tự động ghi nhận hoàn thành khi `ENDED` (`0`) hoặc `>= 90%`, chống gọi lặp bằng `Set` ref + `watchedIdsRef`, `POST /api/student/progress`, banner/toast 5s (`+10 XP • +5 💎`), huy hiệu trạng thái `🔄 Tự động đánh dấu khi xem hết ({watchPct}%)` / `✓ Đã hoàn thành (Tự động ghi nhận)` và dọn sạch `destroy()` + interval khi chuyển video/unmount.
  - Nâng cấp `web/src/components/TheoryLabView.tsx`: nút `📖 Hướng dẫn học tập` trong `VisionTabBanner` `rightSlot` và **Modal Hướng dẫn học tập 4 Bước** phong cách Gaming Arena Neon (`role="dialog"`, đóng bằng `×`/backdrop/`Escape`/CTA `Đã hiểu, bắt đầu học ngay!`, bảo toàn 100% E2E selectors).
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v63.0 (Plan Nhỏ 4: MathVerse Cyber-Neon Portal, Tab Giáo viên Command Center Neon & AppHeader + Nút 3D Neon — Hoàn tất Master Plan v60–v63)**:
  - Nâng cấp `web/src/components/MathVerseView.tsx` sang **Cyber-Neon Portal** ngọc lục bảo (bảo toàn 3 ảnh minh họa, auto-carousel & link `tungmathverse`).
  - Nâng cấp `web/src/components/AdminDashboard.tsx` & `web/src/components/AdminStudentTracking.tsx` sang **Command Center Neon** (Command Console, 4 KPI, sidebar, `AdminVideoWatchersCard`, `AdminLoginHistoryCard`, `AdminStudentActivityDialog`).
  - Nâng cấp `web/src/App.tsx` (`AppHeader` + mobile dock viền neon cyan, 0px che chữ ở `1280px`) & `web/src/index.css` (`.neon-card-glow`, `.neon-btn-3d`, `html.dark body` ambient glow, tôn trọng `prefers-reduced-motion`).
  - Tổng kiểm thử cuối cùng Master Plan v60–v63: `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v62.0 (Plan Nhỏ 3: Xây dựng lại Tab Lý thuyết dạng Lộ trình Chinh phục Neon & Tab Diễn đàn Cộng đồng Cyber-Arena Neon)**:
  - Nâng cấp `web/src/components/TheoryLabView.tsx`: Bảng Tổng quan Thành thạo Cyber-Violet, Lộ trình Chinh phục Neon với huy hiệu mốc `01, 02...`, nút 3D xúc giác `Kiểm tra Lý thuyết ngay →`, Phòng Chẩn đoán 4 Tầng Neon & bảo toàn nền giấy trắng cho hình vẽ SVG + bố cục chống dính chữ.
  - Nâng cấp `web/src/components/ForumView.tsx`: đầu trang/sidebar/trình soạn bài Cyber-Arena Neon, chip Hashtag phát sáng, bài ghim `📌 Đã ghim bởi Thầy Tùng` viền neon vàng hổ phách, phản hồi Giáo viên viền cyan-gold nổi bật & giữ nguyên ảnh lớn + Lightbox Zoom/Pan/Download.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `forumUpgradeTested: true`, `mobileNoOverflow: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v61.0 (Plan Nhỏ 2: Xây dựng lại Trang chủ & Tab Học sinh phong cách Gaming Arena Neon + Bảng Mục tiêu ngày & Chuỗi Streak bùng cháy)**:
  - Nâng cấp `web/src/components/HomeLanding.tsx`: khung Hero Cyber-Grid + `CyberCorners`, thanh Cyber HUD 4 chỉ số (`4.134+ Câu hỏi SGK`, `350+ Hình SVG`, `4 Game 3D RPG`, `Xếp hạng 3 Cấp độ`), nút CTA 3D xúc giác và 4 Vùng Tính Năng Arena Neon (`cyan`/`violet`/`amber`/`emerald`) tương phản chuẩn Sáng/Tối.
  - Nâng cấp `web/src/components/StudentPortal.tsx`: Bảng Mục tiêu ngày & Chuỗi Streak bùng cháy (`🔥 Mục tiêu hôm nay: Xem 1 Video + Vượt 1 Ải 3D`, tiến độ tổng hợp, nút 3D `▶ Tiếp tục bài đang học` & `⚔️ Vào Đấu trường 3D RPG`), thẻ lớp học viền phát sáng neon + khung phòng học Video 16:9 & sidebar Gaming Arena Neon.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v60.0 (Plan Nhỏ 1: Tính điểm Xếp hạng 1 lần duy nhất cho từng Ải × Cấp độ Tân Binh/Cao Thủ/Huyền Thoại + 3 Thẻ Cấp Độ Gaming Arena Neon & BXH Podium Top 1–2–3)**:
  - Áp dụng đồng bộ `web/migrations/0053_game_ranked_attempts_v60.sql` (`game_ranked_attempts`, `idx_game_ranked_attempts_user`, `game_student_wallet.ranked_score`) lên cả D1 `--local` & `--remote`.
  - Cập nhật `web/worker/index.mjs` & `web/tests/worker.test.mjs`: `computeRankedStagePoints` (`x1.0`/`x1.5`/`x2.5`), mở khóa tuần tự `1 → 2 → 3 → 4` theo bitmask cho cả 3 Cấp độ, ghi nhận điểm BXH **1 lần duy nhất** trong `POST /api/game/campaign/complete`, trả `wallet.ranked_score` + `rankedAttempts` + BXH sắp xếp theo `ranked_score DESC, total_xp DESC` trên `/api/game/hub` & `/api/admin/game/overview`, dọn sạch khi reset/xóa HS (**15/15** unit tests PASS).
  - Nâng cấp `web/src/components/GameView.tsx` & `web/src/components/GameCampaignPlayer.tsx`: 3 Thẻ Cấp Độ Gaming Arena Neon, huy hiệu BXH từng Ải, `🏆 Điểm BXH` trên HUD, BXH Podium Top 1–2–3 Neon + bảng Hạng 4+, Banner Điểm Xếp Hạng Neon & Banner Chúc mừng Mở khóa Cấp độ trên màn hình Kết quả.
  - Kiểm thử `npm run check` (**15/15** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v59.0 (Plan Nhỏ 4: Tái cấu trúc khoảng cách thoáng đẹp 7 Tab + Hiệu ứng chuyển động mượt Motion — Hoàn tất Master Plan v56–v59)**:
  - Nâng cấp `web/src/App.tsx` & `web/src/index.css`: `<MotionConfig reducedMotion="user">`, chuyển tab Spring-Fade 200ms (`<AnimatePresence mode="wait" initial={false}>`), `AppHeader` tinh gọn (0px che chữ ở `1280px`), phản hồi nhấn nút mềm & hỗ trợ `prefers-reduced-motion`.
  - Tái cấu trúc khoảng cách thoáng đẹp (`space-y-6`, `gap-4 sm:gap-5`, `p-5 sm:p-6`, `min-w-0 flex-1` + `shrink-0`) không dính chữ và 0 tràn ngang mobile trên `GameView.tsx`, `TheoryLabView.tsx`, `StudentPortal.tsx`, `ForumView.tsx`, `MathVerseView.tsx`.
  - Tổng kiểm thử cuối cùng Master Plan v56–v59: `npm run check` (**13/13** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v58.0 (Plan Nhỏ 3: 4 Game 3D Nhập Vai RPG — 3 Hệ Anh Hùng `⚔️ Hiệp Sĩ` / `🧙 Pháp Sư` / `🏹 Thần Tốc`, Nội tại thực chiến, Hội thoại cốt truyện & Tạo hình/Đòn đánh 3D riêng)**:
  - Tạo `web/src/components/game3d/rpgHero.ts` & tích hợp bộ chọn 3 Hệ Anh Hùng (`sml_rpg_hero_class`), nội tại thực chiến (`knight`: 2 Khiên + 4 Tim; `mage`: nạp skill mỗi Combo x2 + +20% DMG Boss; `ranger`: +20s/ải + ×1.5 Combo Ải 1 + +8s Ải 2) và thanh Hội thoại cốt truyện không chặn thao tác trong `GameView.tsx` & `GameCampaignPlayer.tsx`.
  - Xây dựng `drawRpgHeroAvatar3D` & `drawRpgAttackBeam3D` (`fx3dHelpers.ts`) và tích hợp đồng bộ vào `GameSagaMap3D.tsx`, `stage1Bridge3D.ts`, `stage2Race3D.ts`, `stage3Tower3D.ts`, `stage4Boss3D.ts` (0 NaN/rò rỉ).
  - Kiểm thử `npm run check` (**13/13** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `vioEduGameTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v57.0 (Plan Nhỏ 2: Diễn đàn Pro — Ghim bài, Hashtag lọc nhanh, Ảnh bài viết lớn sắc nét, Modal Zoom +/- & Download ảnh)**:
  - Áp dụng `web/migrations/0052_forum_pin_hashtags_v57.sql` (`is_pinned`, `hashtags`, index `idx_forum_posts_pinned_created`) lên cả D1 `--local` & `--remote`.
  - Cập nhật `web/worker/index.mjs` & `web/tests/worker.test.mjs`: `extractAndNormalizeHashtags`, `GET /api/forum/posts` (`?tag=`, sắp xếp bài ghim lên đầu, `popularTags`), `POST /api/forum/posts` (lưu hashtags), `POST /api/forum/questions/:id/pin` (`requireAdminSession` + CSRF), **13/13** unit tests PASS.
  - Nâng cấp `web/src/components/ForumView.tsx`: 8 chip hashtag gợi ý + ô nhập tự do, sidebar lọc **Chủ đề Hashtag**, huy hiệu `📌 Đã ghim bởi Thầy Tùng` + nút Ghim/Bỏ ghim cho Giáo viên, ảnh bài viết lớn `max-h-[520px] object-contain` không cắt xén, và Pro Lightbox Modal (Zoom `50%–300%`, Drag-to-Pan, Wheel Zoom, phím tắt `+`/`-`/`0`/`Esc`, nút `⬇ Tải ảnh về`).
  - Kiểm thử `npm run check` (**13/13** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `forumUpgradeTested: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v56.0 (Plan Nhỏ 1: Sửa triệt để HTTP 500 Video Watchers + Sửa dính layout `MagicGlassCard` Ảnh 2 + Bảng Lịch sử đăng nhập HS theo Tên/Mã/Lớp)**:
  - Sửa lỗi `ReferenceError: requireAdmin is not defined` sang `requireAdminSession(c)` + `try/catch` dự phòng SQL trên `GET /api/admin/analytics/video-watchers` & `GET /api/admin/students/:userId/activity`, đồng thời xây dựng `GET /api/admin/analytics/login-history` trong `web/worker/index.mjs` và bổ sung unit test 401 trong `web/tests/worker.test.mjs` (**11/11** PASS).
  - Sửa triệt để lỗi dính/chồng layout `MagicGlassCard` Ảnh 2 (`nexus-primitives.tsx`, `TheoryLabView.tsx`, `HomeLanding.tsx`, `MathToolsView.tsx`) bằng cách đưa toàn bộ lớp `flex`/`space-y-*` vào wrapper con bên trong `MagicGlassCard`.
  - Nâng cấp `AdminVideoWatchersCard` (tìm nhanh không dấu + bấm tên HS mở nhật ký 10 ngày) và bổ sung `AdminLoginHistoryCard` (3 KPI + bộ lọc 3-trong-1 Tên/Mã HS, Lớp, Trạng thái + bảng `border-2` + nút `Xem 10 ngày`) trong `AdminStudentTracking.tsx` & `AdminDashboard.tsx`.
  - Kiểm thử `npm run check` (**11/11** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v55.0 (Plan Nhỏ 4: Nâng cấp EdTech Studio 3D cho Tab Diễn đàn, MathVerse & Giáo viên — Hoàn tất Master Plan v52–v55)**:
  - Nâng cấp `web/src/components/ForumView.tsx` (nhận diện cyan/sky-teal, phân biệt nổi bật bình luận Giáo viên vs Học sinh, khung ảnh đính kèm `border-2`, 0 tràn ngang mobile) & `web/src/components/MathVerseView.tsx` (emerald-cosmic, thẻ đánh giá `border-2`, nút CTA 3D nổi bật, giữ nguyên carousel & link MathVerse).
  - Nâng cấp toàn bộ khu vực Giáo viên/Quản trị (`AdminDashboard.tsx`, `AdminStudentTracking.tsx`, `AdminCourseTracksPanel.tsx`, `AdminFlashcardsTab.tsx`, `AdminGameTab.tsx`) theo hệ thống **EdTech Studio 3D** (`border-2`, tương phản Sáng/Tối chuẩn, nút thao tác phân màu, `overflow-x-auto` chống tràn ngang).
  - Tổng kiểm thử cuối cùng Master Plan v52–v55: `npm run check` (**10/10** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`) và Production `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v54.0 (Plan Nhỏ 3: Nâng cấp giao diện EdTech Studio 3D cho Trang chủ, Tab Học sinh & Tab Lý thuyết đồng bộ khung câu hỏi 4 tầng)**:
  - Nâng cấp `web/src/components/HomeLanding.tsx`: cập nhật cột mốc **4.134+ câu**, **350+ SVG**, **4 Game 3D 60fps**, phân 4 vùng chức năng mã màu rõ ràng (sky/violet/amber/teal), tương phản WCAG Sáng/Tối và bảo toàn 100% E2E `homeVisualAuditOk`.
  - Nâng cấp `web/src/components/StudentPortal.tsx`: thanh tiến độ gradient (`Đã học X/Y bài • Z%`), phân khung Video 16:9 + bộ 4 tab học tập (`Danh mục bài giảng`, `Infographic`, `Thẻ lật 3D`, `Tóm tắt`) và thanh hành động nhanh (**Luyện Lý thuyết**, **Đấu trường Game 3D**, **Thẻ lật 3D**).
  - Nâng cấp `web/src/components/TheoryLabView.tsx`: nhận diện vùng violet/indigo, đồng bộ **Thẻ Câu hỏi 4 Tầng** (Đề → Hình SVG căn giữa + Zoom Lightbox → Lưới đáp án 2×2 + phím tắt `1–4`/`A–D`/`←`/`→`) và thẻ chẩn đoán 3 mức màu kèm nút 1 chạm `Xem ngay Video bài này`.
  - Kiểm thử `npm run check` (**10/10** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v53.0 (Plan Nhỏ 2: Chiến dịch 4 Chặng Liên Hoàn — Bản đồ 3D `GameSagaMap3D` + Chuyển ải liền mạch + 3 Kỹ năng Chiến thuật Combo kết nối 3D)**:
  - Tạo `web/src/components/GameSagaMap3D.tsx`: bản đồ chiến dịch 3D Canvas 60fps tương tác (4 đảo pha lê nổi + 3 cầu năng lượng + parallax + hit-test hover/click + nút pill truy cập nhanh, dọn RAF/observer sạch).
  - Tích hợp `GameSagaMap3D` vào `web/src/components/GameView.tsx` & bổ sung thanh tiến trình 4 chặng + nút chuyển ải liền mạch `🚀 Tiếp tục sang Ải {stageNum + 1} ngay →` (`onNextStage`) trong `web/src/components/GameCampaignPlayer.tsx`.
  - Xây dựng hệ thống **3 Kỹ năng Chiến thuật Combo** (`🛡️ Khiên`, `❄️ Đóng băng 15s`, `⚡ x2`) tự nạp mỗi Combo x3 trên cả 4 Ải và nối trực tiếp `shieldActive`/`freezeActive`/`doubleActive` sang `<GameStage3DCanvas />`.
  - Kiểm thử `npm run check` (**10/10** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v52.0 (Plan Nhỏ 1: Giao diện Câu hỏi 4 tầng Đề → Hình → Đáp án 2×2 + Đồ họa 4 Sân khấu 3D có chiều sâu)**:
  - Thiết kế lại `web/src/components/GameCampaignPlayer.tsx`: bố cục desktop **60%/40%** (`lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]`), Thẻ Câu hỏi 4 Tầng (Trạng thái → Đề bài → Hình SVG căn giữa trên đáp án kèm Zoom Lightbox → Lưới đáp án 2×2 + phím tắt `1`–`4`/`a`–`d`/`t`/`f` + phản hồi màu tức thì + Giải thích KaTeX).
  - Nâng cấp Engine 3D (`web/src/components/game3d/types.ts`, `fx3dHelpers.ts`, `GameStage3DCanvas.tsx`): `cameraZoom` mượt, `parallaxX`/`parallaxY`, bóng đổ động `drawDynamicShadow`, hào quang tiến hóa `drawComboEvolutionAura` (`combo >= 3 / >= 5`), cổng chiến thắng `drawVictoryPortal3D` và lớp phủ kỹ năng `drawSkillOverlays3D`.
  - Nâng cấp chiều sâu 3D cho cả 4 sân khấu (`stage1Bridge3D.ts`, `stage2Race3D.ts`, `stage3Tower3D.ts`, `stage4Boss3D.ts`) với parallax đa tầng, ánh sáng khối/phản chiếu/viền sáng, 0 NaN & giới hạn bộ nhớ hạt.
  - Kiểm thử `npm run check` (**10/10** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`), deploy Cloudflare Workers & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v51.0 (Plan Nhỏ 4: 350 Hình vẽ SVG Chuẩn SGK KNTT — Hoàn tất trọn bộ Master Plan v48–v51)**:
  - Kiểm duyệt XML/bảo mật & áp dụng `web/migrations/0050_qbank_svg_required_v51.sql` (**150** hình SVG cho 100% câu bắt buộc có hình/biểu đồ; `visual_missing = 0`) lên cả D1 `--local` & `--remote`.
  - Kiểm duyệt XML/bảo mật, gộp & áp dụng `web/migrations/0051_qbank_svg_geometry_v51.sql` (**200** hình SVG Hình học, Đường tròn & Hình khối 3D: 50 G6 + 50 G7 + 50 G8 + 50 G9) lên cả D1 `--local` & `--remote`.
  - Xác nhận remote D1: **350 câu có hình SVG** (G6: 68, G7: 129, G8: 89, G9: 64), `visual_missing = 0`, `chapters_below_floor = 0` (**39/39 chương Lớp 6–9** đạt sàn `≥ 35E/35M/30H`), tổng kho **4.134 câu** (`4.134/4.134` `pattern_key` duy nhất).
  - Tổng kiểm thử cuối cùng: `npm run check` (**10/10** unit test + `tsc --noEmit` + `vite build`), Playwright E2E full-stack (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`) và Production `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v50.0 (Plan Nhỏ 3: Cân bằng Dễ/TB/Khó đa bối cảnh Toán 8 +100 & Toán 9 +132 = +232 câu — 39/39 chương Lớp 6–9 đạt sàn ≥ 35E/35M/30H, tổng kho 4.134 câu)**:
  - Kiểm duyệt, gộp & áp dụng `web/migrations/0048_qbank_g8_balance_v50.sql` (+100 câu Toán 8: `38E/44M/18H`, cân bằng `25A/25B/25C/25D`) lên cả D1 `--local` & `--remote`: **10/10 chương Toán 8** đạt `≥ 35E / ≥ 35M / ≥ 30H` (Toán 8 = **1.047 câu**, `1.047/1.047` `pattern_key` duy nhất).
  - Kiểm duyệt, gộp & áp dụng `web/migrations/0049_qbank_g9_balance_v50.sql` (+132 câu Toán 9: `52E/48M/32H`, cân bằng `33A/33B/33C/33D`) lên cả D1 `--local` & `--remote`: **10/10 chương Toán 9** đạt `≥ 35E / ≥ 35M / ≥ 30H` (Toán 9 = **1.058 câu**, `1.058/1.058` `pattern_key` duy nhất).
  - Xác nhận remote D1: **39/39 chương Lớp 6–9** đạt sàn `≥ 35E / ≥ 35M / ≥ 30H` (`chapters_below_floor = 0`), tổng kho toàn hệ thống đạt **4.134 câu xuất bản** (`4.134/4.134` `pattern_key` duy nhất); `npm run check` (**10/10** unit test + `tsc --noEmit` + `vite build`) đạt **PASS 100%**.

- [x] **v49.0 (Plan Nhỏ 2: Cân bằng Dễ/TB/Khó đa bối cảnh Toán 6 +130 & Toán 7 +112 = +242 câu, tổng kho 3.902 câu)**:
  - Kiểm duyệt, gộp & áp dụng `web/migrations/0046_qbank_g6_balance_v49.sql` (+130 câu Toán 6: `42E/45M/43H`, cân bằng `33A/33B/32C/32D`) lên cả D1 `--local` & `--remote`: **9/9 chương Toán 6** đạt `≥ 35E / ≥ 35M / ≥ 30H` (Toán 6 = **924 câu**, `924/924` `pattern_key` duy nhất).
  - Kiểm duyệt, gộp & áp dụng `web/migrations/0047_qbank_g7_balance_v49.sql` (+112 câu Toán 7: `36E/52M/24H`, cân bằng `28A/28B/28C/28D`) lên cả D1 `--local` & `--remote`: **10/10 chương Toán 7** đạt `≥ 35E / ≥ 35M / ≥ 30H` (Toán 7 = **1.055 câu**, `1.055/1.055` `pattern_key` duy nhất).
  - Tổng kho toàn hệ thống đạt **3.902 câu xuất bản**; kiểm thử `npm run check` (**10/10** unit test + `tsc --noEmit` + `vite build`) đạt **PASS 100%**.

- [x] **v48.0 (Plan Nhỏ 1: Engine bốc đề đa bối cảnh 2 tầng + Khung SVG phóng to + Rà soát chuẩn hóa 3.610 câu Toán 6–9)**:
  - Nâng cấp `web/worker/index.mjs` & `web/src/components/GameView.tsx`: thêm `normalizePatternFamily`, `inferContextTag` (16 nhóm bối cảnh), `excludePatterns` (cap 60) + `sml_recent_p_${chapterId}` (cap 40), xếp hạng đa dạng 2 tầng (Tier A–E) giữ chuẩn phân tầng 3 cấp (`80E/20M`, `75M/25H`, `80H/20M`) và bảo toàn `image_url` + `pattern_key` cho cả MCQ & Đúng/Sai ở 4 Ải; bổ sung 3 unit test mới (`10/10` pass trong `web/tests/worker.test.mjs`).
  - Nâng cấp `web/src/components/GameCampaignPlayer.tsx`: thêm khung Diagram Box tương phản cao hiển thị khi có `image_url` kèm nút `🔍 Phóng to hình` và Zoom Lightbox Modal (bấm ảnh/nút, `Đóng`, backdrop, `Escape`, tự đóng khi chuyển câu).
  - Áp dụng `web/migrations/0045_qbank_audit_reclassify_v48.sql` (**996 `UPDATE`**) lên cả D1 `--local` & `--remote`: chuẩn hóa **784** `pattern_key` (`3.610/3.610` duy nhất, 0 va chạm), phân loại lại **170** câu lệch độ khó (`104 hard→easy`, `66 hard→medium`), viết lại **66** câu trùng/gần trùng đề bài (0 lỗi vượt lớp/KaTeX).
  - Kiểm thử `npm run check` (**10/10** unit test + `tsc --noEmit` + `vite build`), Playwright E2E (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`), deploy Worker Production & `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v47.0 (Plan Nhỏ 4: Mở rộng +200 câu hỏi SGK Toán 9 KNTT — Hoàn tất trọn bộ Master Plan +780 câu mới, tổng kho 3.660 câu / 1.291 câu Khó)**:
  - Tạo, kiểm duyệt & gộp 2 migration D1: `web/migrations/0043_qbank_g9_hk1_v47.sql` (+100 câu HK1: Chương I–V, 20 câu/chương) và `web/migrations/0044_qbank_g9_hk2_v47.sql` (+100 câu HK2: Chương VI–X, 20 câu/chương); mỗi chương đúng `2 easy + 6 medium + 12 hard`, cân bằng `correct_opt` (50A/50B/50C/50D), 0 trùng ID, 0 lỗi KaTeX/vượt chương.
  - Áp dụng thành công `0043` & `0044` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): Toán 9 đạt **926 câu xuất bản** (**327 Khó**); tổng kho toàn hệ thống đạt **3.660 câu xuất bản** (**1.291 Khó** — Toán 6: 794, Toán 7: 943, Toán 8: 947, Toán 9: 926, Toán 10: 50).
  - Kiểm thử `npm run check` (**7/7** unit test + `tsc --noEmit` + `vite build`), Playwright E2E (`node tests/e2e-cloudflare-fullstack.mjs` `ok: true`) và Production `/api/health` (`HTTP 200`) đạt **PASS 100%**.

- [x] **v46.0 (Plan Nhỏ 3: Mở rộng +200 câu hỏi SGK Toán 8 KNTT — 120 câu Khó, nâng Toán 8 lên 947 câu & tổng kho lên 3.460 câu)**:
  - Tạo, kiểm duyệt & gộp 2 migration D1: `web/migrations/0041_qbank_g8_hk1_v46.sql` (+100 câu HK1: Chương I–V, 20 câu/chương) và `web/migrations/0042_qbank_g8_hk2_v46.sql` (+100 câu HK2: Chương VI–X, 20 câu/chương); mỗi chương đúng `2 easy + 6 medium + 12 hard`, cân bằng `correct_opt` (50A/50B/50C/50D), 0 trùng ID, 0 lỗi KaTeX/vượt chương.
  - Áp dụng thành công `0041` & `0042` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): Toán 8 đạt **947 câu xuất bản** (**341 Khó**), tổng kho toàn hệ thống đạt **3.460 câu xuất bản**.
  - Kiểm thử `npm run check` (**7/7** unit test + `tsc --noEmit` + `vite build`) đạt **PASS 100%**.

- [x] **v45.0 (Plan Nhỏ 2: Mở rộng +200 câu hỏi SGK Toán 7 KNTT — 120 câu Khó, nâng Toán 7 lên 943 câu & tổng kho lên 3.260 câu)**:
  - Tạo, kiểm duyệt & gộp 2 migration D1: `web/migrations/0039_qbank_g7_hk1_v45.sql` (+100 câu HK1: Chương I–V, 20 câu/chương) và `web/migrations/0040_qbank_g7_hk2_v45.sql` (+100 câu HK2: Chương VI–X, 20 câu/chương); mỗi chương đúng `2 easy + 6 medium + 12 hard`, cân bằng `correct_opt` (50A/50B/50C/50D), 0 trùng ID, 0 lỗi KaTeX/vượt chương.
  - Áp dụng thành công `0039` & `0040` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): Toán 7 đạt **943 câu xuất bản** (**335 Khó**), tổng kho toàn hệ thống đạt **3.260 câu xuất bản**.
  - Kiểm thử `npm run check` (**7/7** unit test + `tsc --noEmit` + `vite build`) đạt **PASS 100%**.

- [x] **v44.0 (Plan Nhỏ 1: Mở rộng +180 câu hỏi SGK Toán 6 KNTT — 108 câu Khó, nâng Toán 6 lên 794 câu & tổng kho lên 3.060 câu)**:
  - Tạo, kiểm duyệt & gộp 2 migration D1: `web/migrations/0037_qbank_g6_hk1_v44.sql` (+100 câu HK1: Chương I–V, 20 câu/chương) và `web/migrations/0038_qbank_g6_hk2_v44.sql` (+80 câu HK2: Chương VI–IX, 20 câu/chương); mỗi chương đúng `2 easy + 6 medium + 12 hard`, cân bằng `correct_opt` (45A/45B/45C/45D), 0 trùng ID, 0 lỗi KaTeX/vượt chương.
  - Áp dụng thành công `0037` & `0038` lên cả D1 `--local` & `--remote` (`smart-math-learning-dev`): Toán 6 đạt **794 câu xuất bản** (258 Dễ / 248 Trung bình / **288 Khó**), tổng kho toàn hệ thống đạt **3.060 câu xuất bản**.
  - Kiểm thử `npm run check` (**7/7** unit test + `tsc --noEmit` + `vite build`) đạt **PASS 100%**.

- [x] **v43.0 (Plan Nhỏ 3: Chống lặp câu hỏi theo chương `excludeIds` + Phân tầng độ khó chuẩn 3 cấp + Mở rộng +334 câu hỏi SGK KNTT Toán 6–9 lên 2.880 câu)**:
  - Nâng cấp `GET /api/game/campaign/stage` & `selectTieredQuestions` (`worker/index.mjs`) hỗ trợ `excludeIds` (cap 100), ưu tiên câu chưa gặp + tự xoay vòng khi hết kho, áp dụng tỷ lệ chuẩn 3 cấp (**Tân Binh** `80% easy + 20% medium`, **Cao Thủ** `75% medium + 25% hard`, **Huyền Thoại** `80% hard + 20% medium`), 0 trùng ID.
  - Lưu danh sách câu hỏi gần đây theo từng chương trong `localStorage` (`sml_recent_q_${chapterId}`, cap 80) và gửi `&excludeIds=...` trong `GameView.tsx`.
  - Áp dụng 4 migration D1 `0033`–`0036` lên cả `--local` & `--remote` (+54 Toán 6, +100 Toán 7, +100 Toán 8, +80 Toán 9 = +334 câu, tổng **2.880 câu** xuất bản).
  - Kiểm thử `npm run check` (**7/7** unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`).

- [x] **v42.0 (Plan Nhỏ 2: 4 Sân Khấu Game 3D HTML5 Canvas 60fps — Cầu Pha Lê 3D, Đường Đua Outrun 3D, Tháp Ánh Sáng 3D, Đấu Trường Boss 3D + Âm thanh SFX)**:
  - Xây dựng giao diện chung `web/src/components/game3d/types.ts` và khung `<GameStage3DCanvas />` (`ResizeObserver`, `dpr ≤ 2`, 60fps RAF, camera shake khi sai, nút âm thanh Web Audio API `🔊 / 🔇` lưu `sml_game3d_sound`, huy hiệu tên Ải 3D + Cấp + Combo).
  - Xây dựng 4 cảnh 3D Canvas độc lập: `stage1Bridge3D.ts` (Cầu Pha Lê 3D), `stage2Race3D.ts` (Đường Đua Outrun 3D), `stage3Tower3D.ts` (Tháp Ánh Sáng 3D), `stage4Boss3D.ts` (Đấu Trường Boss 3D).
  - Tích hợp `<GameStage3DCanvas />` vào `GameCampaignPlayer.tsx` với lưới responsive `grid-cols-1 lg:grid-cols-12` (`lg:col-span-7` câu hỏi/nối bảng + `order-first lg:order-last lg:col-span-5` sân khấu 3D), nối đủ sự kiện 4 Ải & giữ nguyên toàn bộ nhãn nút E2E.
  - Kiểm thử `npm run check` (5/5 unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`).

- [x] **v41.0 (Plan Nhỏ 1: 3 Thẻ Cấp Độ Lớn + Thưởng Phân Cấp x1/x1.5/x2.5 + Trừ 10 Điểm Nối Bảng Ải 1)**:
  - Nâng cấp `GameView.tsx` với 3 Thẻ Cấp Độ Lớn (`🌱 Tân Binh`, `⚡ Cao Thủ`, `🔥 Huyền Thoại`) và nhãn phần thưởng động cho 4 Ải theo hệ số `x1 / x1.5 / x2.5`.
  - Bổ sung cơ chế phạt `-10 điểm` (chạm sàn `0`), reset combo, huy hiệu nổi đỏ và giới hạn Sao theo số lỗi (`≥4` tối đa 2⭐, `≥7` tối đa 1⭐) cho Ải 1 Nối bảng trong `GameCampaignPlayer.tsx`.
  - Cập nhật `POST /api/game/campaign/complete` trong `worker/index.mjs` với bảng thưởng 3 Cấp × 4 Ải, bitmask theo `(Ải, Cấp)` không đổi schema D1 và quy tắc chơi lại `+10 XP, 0 💎`.
  - Kiểm thử `npm run check` (5/5 unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `vioEduGameTested: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`).

- [x] **v40.0 (Plan Nhỏ A — Phòng Lý Thuyết Chẩn Đoán Chính Xác Tới Từng Bài Học/Chuyên Đề & Video Học Lại)**:
  - Nâng cấp `GET /api/theory-lab/quiz` & `POST /api/theory-lab/submit` trong `worker/index.mjs` với bộ giải mã LaTeX + bigram tiếng Việt ánh xạ tự động theo Bài học/Chuyên đề, chia đều câu hỏi, chấm `%` 3 mức màu, so sánh tiến bộ & thưởng `+15 XP`.
  - Bổ sung **Bản Đồ Lỗ Hổng Từng Bài Học / Chuyên Đề** trong `TheoryLabView.tsx` và **thanh nhắc ôn tập quay lại kiểm tra** trong `App.tsx` + `StudentPortal.tsx`.
  - Kiểm thử `npm run check` (5/5 unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`).

- [x] **v39.0 (Plan Nhỏ B — Quản Lý Lịch Sử Xem Video & Nhật Ký Truy Cập 10 Ngày)**:
  - Áp dụng `0032_student_access_logs.sql` lên D1 `--local` & `--remote`; bổ sung tự ghi log 10 ngày + 2 API `/api/admin/analytics/video-watchers` & `/api/admin/students/:userId/activity` vào `worker/index.mjs`.
  - Tạo `AdminStudentTracking.tsx` & tích hợp vào `AdminDashboard.tsx` (kiểm tra 2 cột Đã/Chưa xem theo Video + cửa sổ Lịch sử truy cập 10 ngày từng học sinh + thời gian truy cập tự nhiên).
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `mobileNoOverflow: true`).

- [x] **v38.1 (Vá lỗi tồn đọng: Dropdown click-outside/Esc, màu nền khởi tạo, dọn import dư & cập nhật TEST_STATUS)**:
  - Sửa menu `Khám phá ▾` & `Gói màu` trong `App.tsx`, đồng bộ nền `index.html`, dọn import dư trong 4 component và cập nhật `TEST_STATUS.md`.
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`).

- [x] **v38.0 (Master Plan — Giai đoạn 6/6 Hoàn Tất: Diễn Đàn, Công Cụ Toán, MathVerse & Mobile Bottom Dock)**:
  - Đồng bộ `.nexus-glass` cho thẻ bài đăng `ForumView.tsx`, thẻ sáng `.vision-card-hover` cho `MathToolsView.tsx` và `.vision-pill-nav` cho Mobile Bottom Dock trong `App.tsx`.
  - Tổng kiểm thử `npm run check` (5/5 unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`).

- [x] **v37.0 (Master Plan — Giai đoạn 5: Kho Trò Chơi Podium Top 3, Cửa Hàng VIP Độ Hiếm & Rương 7 Ngày)**:
  - Nâng cấp Bục Vinh Quang Top 3 Podium, Cửa Hàng Khung Avatar VIP phân hạng độ hiếm và Rương Điểm Danh 7 Ngày kính mờ trong `GameView.tsx`.
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`).

- [x] **v36.0 (Master Plan — Giai đoạn 4: Phòng Lý Thuyết Focus Quiz Studio Phím Tắt & Nhảy Câu Chưa Làm)**:
  - Bổ sung phím tắt bàn phím (`1–4` / `A–D`, `←/→`) và nút nhảy nhanh câu chưa làm trong `TheoryLabView.tsx`.
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `mobileNoOverflow: true`).

- [x] **v35.0 (Master Plan — Giai đoạn 3: Phòng Học Video Tập Trung & Thanh Điều Khiển Studio)**:
  - Nâng cấp thanh điều khiển dưới video 16:9, nút phần thưởng `+10 XP • +5 💎`, đường dẫn bài học dạng pill và khu bình luận trong `StudentPortal.tsx`.
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `mobileNoOverflow: true`).

- [x] **v34.0 (Master Plan — Giai đoạn 2: Trang Chủ Editorial 4 Chỉ Số & Zig-Zag Kính Nổi)**:
  - Nâng cấp `HomeLanding.tsx` với dải 4 thẻ chỉ số Hero, thẻ trạng thái kính nổi trên ảnh 3D sáng và 3 khối Zig-Zag cân đối (giữ nguyên 3 ảnh thật MathVerse 3D).
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`).

- [x] **v33.0 (Master Plan — Giai đoạn 1: Design System 60–30–10, Kính 92%, Nút Tactile 3D & App Shell)**:
  - Cập nhật token nền `#F1F5F9` / `#070B14`, thẻ kính 92% sắc nét và nút hành động chính **Hybrid Tactile 3D** (`web/src/index.css`, `web/src/components/ui/nexus-primitives.tsx`).
  - Nâng cấp Floating Pill Navbar (`97%/95%` chống lẫn chữ) với lưới chọn **6 chấm màu trực quan** và **Chân trang Học thuật 3 Cột** (`web/src/App.tsx`).
  - Kiểm thử `npm run check` (5/5 unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`).

- [x] **v32.0 (Xây lại hoàn toàn kiến trúc giao diện 3 Tab cốt lõi: Học sinh • Lý thuyết • Trò chơi + Sửa độ mờ Navbar)**:
  - Sửa `.vision-pill-nav` trong `web/src/index.css` để không còn bị xuyên/lẫn chữ khi cuộn trang.
  - Xây lại `StudentPortal.tsx` sang **Dashboard Học Tập 2 Cột** (Hero học tiếp + Thẻ khóa học ngang kèm `VisionProgressRing` + Cột phải Bảng Điều Khiển Học Tập cố định).
  - Xây lại `TheoryLabView.tsx` sang **Bản Đồ Lộ Trình 2 Cột + Focus Quiz Studio** (hiển thị từng câu một trên sân khấu lớn kèm Bảng Lưới điều hướng `1–30` cố định bên phải).
  - Xây lại `GameView.tsx` sang **Đấu Trường Game Studio 2 Cột** (Danh sách Chương bên trái thay dropdown cũ + Tuyến Đường 4 Ải phát sáng dọc bên phải).
  - Kiểm thử `npm run check` (5/5 unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS 100%** (`ok: true`, `mobileNoOverflow: true`, `vioEduGameTested: true`).

- [x] **v31.0 (Apple VisionOS & Brilliant Studio Đồng Bộ Toàn Ứng Dụng)**:
  - Nâng cấp quang học VisionOS (`index.css`) + đồng bộ cực quang cho cả 6 gói màu; thêm `VisionTabBanner` & `VisionProgressRing` (`nexus-primitives.tsx`); nâng cấp `App.tsx` sang **Floating Glass Pill Navbar**.
  - Tạo & tích hợp 2 ảnh 3D sáng chuẩn Apple Keynote (`visual-classroom-3d.jpg`, `visual-game-arena-3d.jpg`) vào `HomeLanding.tsx` (giữ nguyên 3 ảnh thật MathVerse 3D); đồng bộ VisionOS cho toàn bộ 6 Tab bên trong (`StudentPortal`, `TheoryLabView`, `GameView`, `MathToolsView`, `MathVerseView`, `ForumView`).
  - Kiểm thử `npm run check` (5/5 unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`).

- [x] **v30.0 (Bố cục Editorial Zig-Zag 4 màn hình, Font Plus Jakarta Sans + Be Vietnam Pro, Morph mượt & Hình minh họa sáng chuẩn Apple/Brilliant.org)**:
  - Nâng cấp cặp font `Plus Jakarta Sans` + `Be Vietnam Pro` (`web/index.html`, `web/src/index.css`) và nền sống 60fps `appleMeshFloat` + `MorphReveal` (`web/src/components/ui/nexus-primitives.tsx`).
  - Thay 4 hình minh họa tối cũ bằng 4 bản vẽ vector studio sáng nét 4K (`visual-classroom.svg`, `visual-game-arena.svg`, `visual-geogebra-3d.svg`, `visual-calculator.svg`) trên `HomeLanding.tsx` và `MathToolsView.tsx`; giữ nguyên 100% 3 ảnh thật MathVerse 3D.
  - Tái thiết kế `HomeLanding.tsx` thành 4 màn hình Editorial Zig-Zag (Hero căn giữa → Phòng Học Thử toàn chiều ngang với Spring `layoutId` Morph → 3 khối Zig-Zag Trái–Phải → Lộ trình 6 khối + Thẻ lật 3D & Góc Thầy Tùng Obsidian).
  - Kiểm thử `npm run check` (5/5 unit test + `tsc --noEmit` + `vite build`) & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`).

- [x] **v29.0 (Apple Liquid Glassmorphism & Phân Vùng Màu Tinh Tế Rõ Rệt)**:
  - Nâng cấp `index.css` & `nexus-primitives.tsx` với nền Apple Mesh 3 cụm ánh sáng dịu, kính mờ xuyên sáng thật (`backdrop-blur-2xl saturate-185`), viền pha lê `1.5px` và 6 tông kính pha màu tinh tế trên cả Sáng & Tối.
  - Phân tách rõ 4 tầng Trang chủ trong `HomeLanding.tsx` (kính mờ Cyan • khung `.section-band` 3 thẻ Cyan/Violet/Amber • Lộ trình Indigo + Thẻ lật Emerald • khối kết cuối nền tối Obsidian sang trọng).
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `lightContrast`, `navClipAudit 1280px`, `Theory Lab`, `mobileNoOverflow: true`).

- [x] **v28.0 (Lột xác giao diện chuẩn Apple / Brilliant.org & Nâng cấp Phòng Lý Thuyết 20–30 câu + 50 câu Ôn thi vào 10)**:
  - Áp dụng migration `0031_theory_lab_grade10_and_expansion.sql` (+50 câu lý thuyết Ôn thi vào 10 cho cả 2 chương) lên D1 `--local` & `--remote`.
  - Nâng cấp `GET /api/theory-lab/quiz` & `TheoryLabView.tsx` hỗ trợ chọn **20 / 25 / 30 câu** chẩn đoán cho mọi Chương Toán 6–9 & Ôn thi vào 10.
  - Tái thiết kế toàn diện `index.css`, `nexus-primitives.tsx`, `App.tsx` và `HomeLanding.tsx` theo phong cách **Apple / Brilliant.org** sạch thoáng (mặc định Sáng tinh khiết + hỗ trợ Tối mượt mà, 6 gói màu tinh tế, giảm 23 KB CSS & 12 KB JS).
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `lightContrast`, `navClipAudit 1280px`, `Theory Lab`, `mobileNoOverflow: true`).

- [x] **v27.0 (Phòng Lý Thuyết Chẩn Đoán & Đề Xuất Video, Khôi Phục Vinacal v25.1 & Màu Sắc Mạnh Mẽ Sáng/Tối)**:
  - Áp dụng migration `0030_theory_lab_checks.sql` lên D1 `--local` & `--remote`, bổ sung 3 API `/api/theory-lab/*` vào `worker/index.mjs`.
  - Tạo `TheoryLabView.tsx` (Bản đồ Chương → Bài Kiểm Tra Lý Thuyết Tổng Hợp → Chẩn đoán + Thẻ lật 3D câu sai + Đề xuất Video học lại 1 chạm mở thẳng bài giảng trong `StudentPortal.tsx`).
  - Xóa `ScientificCalculator.tsx`, khôi phục Vinacal v25.1 trong `MathToolsView.tsx`; thêm menu `Khám phá ▾` trong `App.tsx` và tăng cường độ màu sắc + đổ bóng có màu trên cả Sáng & Tối trong `index.css`.
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, kiểm chứng đủ luồng Phòng Lý Thuyết → Đề xuất Video → Mở thẳng Video, `navClipAudit` 1280px PASS, `mobileNoOverflow: true`).

- [x] **v26.0 (Sửa Navbar 1280px không che chữ, Máy tính Khoa học nhúng trực tiếp, Điền màu trọn ô & Thêm 2 ảnh 3D Trang chủ)**:
  - Sửa `App.tsx` để 7 tab (kể cả `Giáo viên`) không bao giờ bị che ở `1280×800`; bổ sung kiểm tra `navClipAudit` vào `tests/e2e-cloudflare-fullstack.mjs`.
  - Tạo `ScientificCalculator.tsx` (4 chế độ: Khoa học + `S⇔D`, Giải PT bậc 2 + Viète, Hệ 2 ẩn, ƯCLN/BCNN) nhúng trực tiếp vào `MathToolsView.tsx` kèm nút mở Vinacal cửa sổ nổi/tab mới.
  - Nâng cấp 6 class `.zone-*` trong `index.css` điền màu nền chuyển sắc trọn cả ô ở cả Sáng & Tối; thêm `visual-curriculum.jpg` & `visual-community.jpg` vào `HomeLanding.tsx`.
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `navClipAudit: PASS`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`).

- [x] **v25.0 (Trình chiếu tự động 3 ảnh MathVerse 3D, Bộ 4 ảnh 3D trực quan & Tab mới "Công cụ Toán")**:
  - Bổ sung `mathverse-park.jpg`, `mathverse-gallery.jpg` vào trình chiếu tự động 3 cảnh trên `MathVerseView.tsx` và Ô tâm điểm `HomeLanding.tsx`.
  - Tạo & tích hợp 4 ảnh minh họa 3D kính mờ (`visual-classroom.jpg`, `visual-game-arena.jpg`, `visual-geogebra-3d.jpg`, `visual-calculator.jpg`) cho Trang chủ & Tab Công cụ Toán.
  - Xây dựng Tab mới `Công cụ Toán` (`/tools` — `MathToolsView.tsx`) tích hợp trực tiếp **GeoGebra 3D**, **GeoGebra 2D** và **Máy tính Vinacal** (khóa khi chưa đăng nhập, mở đủ 7 tab sau đăng nhập).
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `homeVisualAuditOk: true`, `darkContrast > 200`, `mobileNoOverflow: true`).

- [x] **v24.0 (10 Gói Màu Đa Sắc & Đường Viền Đậm 2px Phân Khu Rõ Ràng)**:
  - Thêm 4 Gói Màu Đa Sắc (`prism` mặc định, `sunset`, `tropical`, `cyber`) với 3 dải cực quang & `BorderBeam` đa sắc (`index.css`, `nexus-primitives.tsx`, `App.tsx`).
  - Nâng độ đậm đường viền toàn hệ thống lên `2px` + thanh nhấn đỉnh `border-t-4` phân màu riêng cho từng khu vực trên Trang chủ & 5 tab (`HomeLanding`, `StudentPortal`, `MathVerseView`, `ForumView`, `AdminDashboard`).
  - Kiểm thử `npm run check` & `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `darkContrast > 200`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`).

- [x] **v23.0 (Sửa dứt điểm lỗi Dark Mode tối chữ Tailwind v4 + Liquid Morph & Glassmorphism 5 Tab)**:
  - Chuyển `@theme inline` trong `web/src/index.css` sang `var(--theme-*)` cho toàn bộ 6 Sắc Cực Quang ở cả Light & Dark Mode; thêm `LiquidMorphOrb` (`nexus-primitives.tsx`), hiệu ứng Morph chuyển tab (`App.tsx`) và đồng bộ `.nexus-glass` cho 5 tab (`StudentPortal`, `GameView`, `MathVerseView`, `ForumView`, `AdminDashboard`).
  - Bổ sung kiểm tra tự động độ sáng chữ `h1` Dark Mode (`luminance > 200`) vào `tests/e2e-cloudflare-fullstack.mjs` — `npm run check` & E2E đạt **PASS**.

- [x] **Big Update v22.0 (Thiết kế lại toàn bộ Website theo phong cách NEXUS Obsidian Glass & Frost Light Glass)**:
  - Xây dựng `web/src/components/ui/nexus-primitives.tsx` (`AuroraFluidBackground`, `MagicGlassCard` spotlight + `BorderBeam`, `GlowPillButton`) theo tư duy mã nguồn mở MIT (`magicui` / `reactbits`).
  - Nâng cấp `web/src/index.css` & `web/src/App.tsx`: mặc định Chế độ Tối Kính Mờ Cực Quang + Chế độ Sáng Kính Mờ (nút chuyển Sáng/Tối rõ ràng), 6 Sắc Cực Quang, Floating Glass Pill Navbar.
  - Thiết kế lại `HomeLanding.tsx` (Hero khí quyển + Cửa sổ Kính Mờ 3D + Lưới Bento 5 ô bất đối xứng có ô tâm điểm phát sáng MathVerse 3D & Kho Game) và đồng bộ kính mờ cho toàn bộ 6 tab.
  - Kiểm thử `npm run check` (`5/5` unit tests + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`, `noTokenInWebStorage: true`).

- [x] **v21.1 (Khóa hiển thị các tab Trò chơi / MathVerse / Diễn đàn khi chưa đăng nhập)**:
  - Cập nhật `/api/home/summary` hỗ trợ cả phiên Học sinh & Giáo viên; cập nhật `App.tsx`, `HomeLanding.tsx`, `StudentPortal.tsx`, `AdminDashboard.tsx` ẩn tab `Trò chơi`, `MathVerse`, `Diễn đàn` và chặn URL trực tiếp khi chưa đăng nhập, tự động mở khóa đủ 6 tab ngay sau khi đăng nhập.
  - Bổ sung kiểm chứng 3 tab trước đăng nhập / 6 tab sau đăng nhập vào `tests/e2e-cloudflare-fullstack.mjs` — `npm run check` & E2E đạt **PASS**.

- [x] **v21.0 (Tab MathVerse 3D — Trang Review Vũ Trụ Toán Học 3D & Thẻ Giới Thiệu Trang Chủ)**:
  - Lưu ảnh MathVerse 3D vào `web/src/assets/mathverse-hero.jpg` và tạo trang review 4 tầng `web/src/components/MathVerseView.tsx` (Hero Showcase 16:9, Bento 2×2 Review Phòng A 35 Kỳ Quan / Phòng B 5 Sa Bàn & 63 Bài học / Điều khiển PC & Mobile, Hướng dẫn 3 bước, CTA mở `https://dttung210.github.io/tungmathverse/` sang tab mới).
  - Tích hợp route `/mathverse` & nút `MathVerse` vào `web/src/App.tsx` (Top Studio Bar + Mobile Bottom Bar `grid-cols-6`) và thêm thẻ giới thiệu nổi bật vào `web/src/components/HomeLanding.tsx`.
  - Kiểm thử `npm run check` (`5/5` unit tests + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`).

- [x] **Big Update v20.0 (Kho Game: Ải 1 Ghép Cặp 8 Thẻ 2 Đợt 5 Phút, Hướng Dẫn Kiếm Sao, Điểm Danh 7 Ngày & Đề Thi Thử 15 Phút)**:
  - Áp dụng migration `0029_game_v20_checkin.sql` (`checkin_streak`, `last_checkin_date`) lên D1 `--local` & `--remote`.
  - Nâng cấp Ải 1 lên 8 cặp thẻ (2 đợt × 4 cặp) + 8 Đúng/Sai trong 5 phút (`300s`), đồng bộ Sao Ải 4, thêm `POST /api/game/checkin` và `mode = 'mock_exam'` (`15 câu / 15 phút`).
  - Thêm nút `?` Hướng dẫn Kiếm Sao trên HUD, bảng Sao trong `GameGuideModal`, thanh Điểm Danh 7 Ngày và thẻ Đề Thi Thử 15 Phút trong `GameView.tsx`.
  - Kiểm thử `npm run check` (`5/5` unit tests + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`).

- [x] **v19.1 (Rà soát 100% đáp án 2.496 câu & Dọn sạch 78 lỗi phương án)**:
  - Xác nhận 0 câu sai đáp án, 0 câu thiếu ảnh; áp dụng `0028_game_questions_v20_clean_opts.sql` (78 queries) lên D1 `--local` & `--remote`, xác minh `remaining_raw_latex = 0` và `GQ_K8_VII_06` có `opt_d = '-2'`.

- [x] **Big Update v19.0 (Đồng hồ 3 Phút, Điều phối 3 Cấp độ, Khóa Đúng Khối Lớp, +391 Câu Hỏi & 6 Gói Màu Tương Phản)**:
  - Bổ sung +391 câu `medium`/`hard` Toán 6–9 (`0027_game_questions_v19_tiered_bank.sql`, tổng **2.496 câu sạch**, cân bằng ~25% A/B/C/D) lên D1 `--local` & `--remote`.
  - Cập nhật `worker/index.mjs`: `selectTieredQuestions` (3 cấp độ), `avoidConsecutiveSameCorrectOpt`, `getStudentAllowedGameGrades` (khóa chặt đúng khối lớp học sinh), tăng số câu mỗi màn.
  - Đặt đồng hồ đếm ngược 3 phút (`03:00`) cho mọi Ải & mọi chế độ (`GameCampaignPlayer.tsx`, `GameView.tsx`, `GameGuideModal.tsx`).
  - Mở rộng 6 Gói Màu Sắc tương phản cao (`index.css`, `App.tsx`) trên cả Light & Dark Mode cho cả 5 Tab.
  - Kiểm thử `npm run check` (`5/5` unit tests + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`).

- [x] **Big Update v18.0 (Kho Game 120s, Lộ Trình 3 Cấp Độ, Rà Soát & +222 Câu Hỏi, Đồng Bộ Thiết Kế 5 Tab)**:
  - Rà soát 1.975 câu hiện có (làm sạch 77 lỗi LaTeX thô, ẩn 92 câu trùng) và bổ sung 222 câu Toán 6–9 chuẩn SGK qua `0026_game_questions_v18_expansion.sql` lên D1 `--local` & `--remote`.
  - Tăng thời gian vượt ải `60s → 120s`, combo `+5s`, Tia chớp `75s`, thêm chỉ dẫn mở khóa Tân Binh → Cao Thủ → Huyền Thoại trên Bản đồ 4 Ải & Luật 4 Ải.
  - Đồng bộ Hệ thống Thiết kế EdTech Studio (`.studio-header`, `.app-surface`, `.studio-zone`) cho cả 5 Tab ăn theo 4 Gói Màu Sắc.
  - Kiểm thử `npm run check` (`5/5` unit tests + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`).

- [x] **v17.0 (Thưởng `+5 💎` Tự Cày & Tăng `x2` Giá Phần Thưởng)**:
  - Áp dụng migration `0025_daily_farm_diamonds.sql` (`daily_farm_date`, `daily_farm_count`) lên D1 `--local` & `--remote`.
  - Cập nhật `worker/index.mjs` & `api.ts`: cộng `+5 💎` xem video lần đầu, `+5 💎` tự cày tối đa 5 lượt/ngày, và tăng `x2` toàn bộ giá đổi phần thưởng.
  - Kiểm thử `npm run check` (`5/5` unit test + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, kỳ vọng `50 Kim cương`).

- [x] **Big Update v16.0 (4 Gói Màu Sắc & Phân Khu Tương Phản Cao Toàn Web)**:
  - Cấu hình 4 Gói Màu (`emerald`, `ocean`, `royal`, `amber`) qua CSS variables trong `index.css` và bộ chọn `Gói màu` trên Top Studio Bar (`App.tsx`).
  - Nâng cấp phân khu tương phản cao trên `HomeLanding.tsx` với Hero Gradient theo Gói màu, Header Banner đậm theo khối lớp và Bento 4 phân hệ viền 2px + nền tách lớp.
  - Kiểm thử `npm run check` (`5/5` unit test + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`).

- [x] **Big Update v15.0 (Trang chủ Toàn diện Kiểu Học viện Brilliant / Khan Academy)**:
  - Thiết kế lại `HomeLanding.tsx` 4 tầng tinh gọn: Hero Sáng Thoáng + Hộp Học Thử 3-trong-1 (`Giải nhanh` / `Infographic` / `Lật thẻ`), Academy Metrics Bar, Lộ trình 6 khối lớp, Bento 4 Phân hệ Studio & Góc Thầy Tùng 3 bước.
  - Bổ sung `GET /api/home/summary` hiển thị Thẻ cá nhân hóa (Level, XP, Kim cương) & Bảng Vàng Top 3 khi học sinh đã đăng nhập.
  - Kiểm thử `npm run check` (`5/5` unit test + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`).

- [x] **Big Update v14.0 (EdTech Studio & Game Chiều Sâu 3 Cấp Độ)**:
  - Áp dụng migration `0024_game_v14_depth.sql` (`tier_unlocked`, `crown_earned`, `secret_quests_done`) lên D1 `--local` & `--remote`.
  - Nâng cấp Backend `/api/game/hub`, `/api/game/campaign/stage`, `/api/game/campaign/complete` hỗ trợ 3 cấp độ thử thách, 3 nhiệm vụ ẩn (`+15 💎`) và Vương miện Chương.
  - Thiết kế lại giao diện EdTech Studio (`index.css`, `App.tsx`, `HomeLanding.tsx`) với Top Studio Bar, Academy Metrics Bar và bản đồ phiêu lưu SVG + Lore Boss (`GameView.tsx`, `GameCampaignPlayer.tsx`).
  - Kiểm thử `npm run check` (`5/5` unit test + `tsc` + `vite build`) và `node tests/e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`).

- [x] Sao lưu dự án cũ vào `.local/backup_v4_github_only/` và cài đặt `katex`, `@types/katex`, `motion`.
- [x] Kiểm tra Cloudflare Free (`wrangler whoami`, `wrangler d1 list`) và tái sử dụng D1 `smart-math-learning-dev` (`6b210c81-0c35-4554-b471-427fbde0c4a8`).
- [x] Tạo & áp dụng migration `0002_full_schema.sql` (đủ 11 bảng) lên cả D1 `--local` và `--remote`.
- [x] Xây dựng Backend Hono (`web/worker/index.mjs`): Google OIDC verification, HS001 + 128-bit secret auth, chống brute-force, cookie `HttpOnly`, CSRF, CRUD 5 cấp, quản lý HS, Backup/Restore JSON.
- [x] Xây dựng Frontend React + shadcn/ui + KaTeX + Motion (`HomeLanding.tsx`, `StudentPortal.tsx`, `AdminDashboard.tsx`).
- [x] Kiểm thử `npm run check` (`5/5` unit test + `vite build` `4.04s`) và Playwright E2E + bảo mật (`e2e-cloudflare-fullstack.mjs`) đạt **PASS**.
- [x] Triển khai lên Cloudflare Workers Free (`https://smart-math-learning-dev.smart-math-learning-web.workers.dev`).
- [x] Cài đặt Worker Secrets (`GOOGLE_CLIENT_ID`, `OWNER_EMAIL`) và xác minh `/api/health` trả `mode: "production-ready"`, `adminReady: true`, `d1Bound: true`.
- [x] Đồng bộ mã nguồn sạch lên GitHub (`https://github.com/dttung210/smart-math-learning`).
- [x] Cập nhật 2026-12-18 (VioEdu Game Module `/game` + Admin `Kho Trò chơi`):
  - Tách biệt 100% khỏi Ôn Lý thuyết (`chapter_flashcards`, `chapter_arena_attempts`), tạo migration `0013_game_vioedu.sql` (`game_questions`, `game_stage_attempts`, `game_student_wallet`).
  - Rà soát 4 bộ phiếu Toán 6–9 KNTT, loại trùng lặp phương án/lỗi công thức bằng KaTeX strict và bổ sung câu hỏi Lý thuyết: tổng `1,605` câu trên D1 Remote (`Toán 6`: 372, `Toán 7`: 403, `Toán 8`: 412, `Toán 9`: 418).
  - Xây dựng `GameView.tsx`, `AdminGameTab.tsx` (hỗ trợ nhập hàng loạt từ `.docx`/`.txt`/`.csv`) và các API `/api/game/*`, `/api/admin/game/*`.
  - Kiểm thử `npm run check` (5/5 unit tests + Vite build) và Playwright E2E (`e2e-cloudflare-fullstack.mjs` -> `ok: true`, `vioEduGameTested: true`) đạt **PASS**.
  - Triển khai production lên `https://toan.thaytung.workers.dev` (Version ID `b04f8d34-1a7c-4f8f-9714-454c711e3851`).
- [x] Cập nhật 2026-12-18 (Tái bố trí Bảng điều khiển Admin & Giao diện Ôn thi vào 10):
  - Thêm dấu `×` xóa lớp nhanh kèm xác nhận an toàn và xử lý khóa ngoại D1 đầy đủ trong `worker/index.mjs`.
  - Tách riêng tab **Ghép cặp Lý thuyết** (`AdminFlashcardsTab.tsx`) ra khỏi `Học liệu & Video` và cố định cùng tab **Kho Trò chơi** trong `BẢNG ĐIỀU KHIỂN`.
  - Tạo migration `0014_on_thi_10_tracks.sql` chia lớp `Ôn thi vào 10` thành 2 nhóm (**Kiến thức vào 10 cơ bản** & **Các chủ đề Ôn thi vào 10**) và giao diện `AdminCourseTracksPanel.tsx` nhập trực tiếp Tên chủ đề + Link YouTube/Drive.
  - Kiểm thử `npm run check` (5/5 unit test + `vite build`) và `e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`); triển khai production Version ID `61821665-6652-4d29-b817-8a42904935df`.
- [x] Big Update 2026-12-18 (**App Edition 6.0 — Tái cấu trúc toàn bộ 5 tab**):
  - **App Shell & Mobile Bottom Bar**: Thiết kế lại `index.css` + `App.tsx` (hệ bề mặt `.app-glass` / `.app-surface`, con trỏ tab trượt `layoutId="appNavPill"`, thanh điều hướng đáy 5 nút trên điện thoại).
  - **Trang chủ (`HomeLanding.tsx`)**: Bento Command Hub 12 cột với Interactive KaTeX Formula Explorer theo lớp và 4 module launchpad.
  - **Học sinh (`StudentPortal.tsx`)**: Library kiểu Netflix + Continue Hero Banner, phòng học Cinema Studio, Action Dock gọn, bong bóng Q&A nâng cao tránh Bottom Bar mobile (`bottom-20 md:bottom-5`).
  - **Diễn đàn (`ForumView.tsx`)**: Social Study 2 cột (Sticky filter sidebar + Feed + dán ảnh `Ctrl+V`).
  - **Trò chơi (`GameView.tsx`)**: Adventure Stage Map, thanh tiến độ XP lên hạng, phím tắt bàn phím (`1-4` / `A-D`), Bục Top 3 Podium.
  - **Giáo viên (`AdminDashboard.tsx`)**: Command Console Header + KPI Strip gọn, Hộp thư Hỏi đáp 1–1 chia 2 cột kiểu Messenger/Zalo.
  - Kiểm thử `npm run check` (`vite build` 5.21s), Playwright E2E (`ok: true`) và triển khai production lên `https://toan.thaytung.workers.dev` (Version ID `2dd5311e-3dbd-406d-90aa-65c614d79928`).
- [x] Cập nhật 2026-12-18 (**Game Hub Organization v6.1 — Nâng cấp toàn bộ tổ chức Trò chơi `/game`**):
  - Áp dụng migration `0015_game_modes_vault.sql` lên D1 local & remote (`wrong_q_ids`, `best_blitz_score`, `best_combo`, `unlocked_badges`).
  - Nâng cấp backend (`worker/index.mjs`): sắp xếp Chương theo số La Mã I–X, lọc Bảng Xếp Hạng theo khối lớp (`?lbGrade=`), hỗ trợ chế độ `blitz` 60s / `theory` / `mistakes`, API `/api/game/practice/check` chấm tức thì, `/api/game/lifeline` (`50/50`, `Gợi ý`, `+15s` bằng Kim cương ảo, khóa ở Đấu trường Lần 1).
  - Nâng cấp `GameView.tsx`: Nút *Chơi tiếp gợi ý*, bộ lọc tiến độ chặng + chia nhóm Học kỳ I / II, 3 chế độ chơi + Kho câu từng làm sai + tab Huy hiệu thành tích.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` 4.97s) và `e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`); triển khai production Version ID `e5f3ceaf-969f-480c-91f0-5d3f50d04bbe`.
- [x] Cập nhật 2026-12-18 (**Game Hub v6.2 — Tinh giản về 1 Trò chơi duy nhất theo duyệt của giáo viên**):
  - Loại bỏ các chế độ phụ rời rạc trên giao diện `/game` (Tốc độ 60s, Đấu trí Lý thuyết riêng, Kho câu sai, Huy hiệu), tập trung 100% vào **1 trò chơi duy nhất — Chinh phục Chặng Đấu trường Toán học (Kiểu 1)**.
  - Giữ gọn đúng 3 tab (`Bản đồ Chặng`, `Bảng Xếp Hạng`, `Đổi Khung Avatar`), phân nhóm Học kỳ I/II theo Chương I–X, 1 nút chơi chính mỗi chặng (`Chinh phục ngay • Tính XP` / `Chơi lại luyện tập (0 XP)`), và lọc Xếp hạng theo Khối lớp.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` 4.97s) và `e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`); triển khai production Version ID `fab7da3f-5acb-484b-a8e9-3be348a61310`.
- [x] Cập nhật 2026-12-18 (**Forum Upgrade v6.3 — Đăng Ẩn Danh, Thanh 5 Biểu Cảm & Bảng Chọn Icon**):
  - Tạo & áp dụng migration `0016_forum_anon_reactions.sql` lên D1 `--local` & `--remote` (`is_anonymous`, `reaction`, bảng `forum_comment_likes`).
  - Nâng cấp backend (`web/worker/index.mjs`): hàm `maskForumAuthor(row, viewer)` ẩn danh tính học sinh khỏi bạn bè cùng lớp khi bật ẩn danh (`author_id: 'anon'` / `'self'`, `author_code: null`), giữ `can_delete` cho chủ bài viết/giáo viên và `real_author_hint` chỉ hiển thị riêng cho giáo viên (`admin`), cùng API phản ứng 5 biểu cảm bài viết (`like`, `love`, `insight`, `clap`, `fire`) và thả tim bình luận (`/api/forum/comments/:id/like`).
  - Nâng cấp `web/src/components/ForumView.tsx`: công tắc **Hiện tên thật / Đăng ẩn danh** cho bài đăng & bình luận, **Bảng chọn nhanh Icon cảm xúc & ký hiệu Toán học** (`√, π, Δ, ∠, ⊥, ∥, ⇒, ⇔, ≈, ≥, ≤, ∈, ², ³, °`), **Thanh 5 biểu cảm** bài viết và nút **Thả tim bình luận**.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `4.92s`), `e2e-cloudflare-fullstack.mjs` đạt **PASS** (`ok: true`, `forumUpgradeTested: true`, `mobileNoOverflow: true`) và triển khai production lên `https://toan.thaytung.workers.dev` (Version ID `cd78525c-b650-445e-b056-dc7151a9904c`).
- [x] Cập nhật 2026-12-18 (**Home Redesign v6.4 — Sửa lỗi Logo/KaTeX & Tái cấu trúc toàn bộ Trang chủ**):
  - Cắt chuẩn vuông `512x512` logo **TOÁN THẦY TÙNG** (`web/src/assets/brand-logo.jpg` & `web/public/logo-toan-thay-tung.jpg`), nhúng qua Vite asset hash trong `App.tsx` kèm `onError` SVG fallback và dọn sạch nhãn `APP 6.0` trên header.
  - Sửa triệt để lỗi KaTeX bị mất dấu căn `\sqrt` và gạch phân số `\frac` (do `bg-clip-text text-transparent` làm `border-bottom` & SVG trong suốt).
  - Tái cấu trúc toàn diện `web/src/components/HomeLanding.tsx` theo bố cục 3 tầng: Hero tập trung cho học sinh + Sổ tay Công thức KaTeX tương tác (`Toán 6–9`, `Vào 10`), Bản đồ 6 khối lớp phân màu rõ rệt kèm công thức tiêu biểu, và Khung 4 không gian học tập + Hướng dẫn vào lớp 3 bước.
  - Bổ sung kiểm tra `homeVisualAuditOk` (xác thực `naturalWidth > 0`, màu nét phân số và kích thước SVG căn thức KaTeX) vào `e2e-cloudflare-fullstack.mjs`; chạy `npm run check` (`5/5` unit test + `vite build` `5.23s`), E2E (`ok: true`, `mobileNoOverflow: true`), kiểm chứng thực tế trên `https://toan.thaytung.workers.dev/` (Version ID `aeeaed25-f065-4647-9975-525ca555bb71`).
- [x] Big Update 2026-12-18 (**Brilliant Math Studio v7.0 — Tái cấu trúc mạnh mẽ toàn bộ Trang chủ & Hệ thiết kế**):
  - Nâng cấp `web/src/index.css` & `web/src/App.tsx`: nền sáng ngà biên tập (`#FAFAF7` / Dark `#060D10`), hệ lưới tọa độ `.studio-grid-light`, tiện ích lật thẻ 3D (`preserve-3d` / `rotate-y-180`) và **Floating App Shell** (thanh header nổi dạng viên thuốc kèm nút `Vào học` nhanh trên desktop & Floating Bottom Dock bo tròn trên mobile).
  - Xây dựng mới hoàn toàn `web/src/components/HomeLanding.tsx` theo 4 tầng tương tác thật:
    1. **Open Editorial Hero + Widget "Thử giải nhanh ngay tại đây"** (chọn Toán 6–9, bấm đáp án KaTeX kiểm tra tức thì + lời giải ngay tại Trang chủ).
    2. **Trình xem Lộ trình 6 khối lớp tương tác** (Toán 6–9 KNTT, Nâng cao 6–9, Ôn thi vào 10) với dòng thời gian các Chương và bảng công thức KaTeX chuẩn nét.
    3. **Asymmetric Bento Showcase (7/5 + 5/7)** có 4 mô phỏng giao diện thật: Video 16:9 + Infographic song song, Thẻ lật 3D tương tác tại chỗ, Bục Top 3 Đấu trường XP và Bài đăng Diễn đàn ẩn danh kèm 5 biểu cảm.
    4. **Khối Thương hiệu TOÁN THẦY TÙNG** & hướng dẫn 3 bước vào lớp.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `4.80s`), Playwright E2E (`e2e-cloudflare-fullstack.mjs` -> `ok: true`, `homeVisualAuditOk: true`, `forumUpgradeTested: true`, `mobileNoOverflow: true`) và xác thực live trên `https://toan.thaytung.workers.dev/` (Version ID `6552447c-babc-4bda-86e8-5c1d26e5b6f6`, `0` lỗi console/network).
- [x] Cập nhật 2026-12-18 (**Color-Banded Sections v7.1 — Phân vùng rõ rệt & Hệ màu nhận diện theo khối lớp**):
  - Nâng cấp `web/src/App.tsx`: viền header xanh ngọc đậm và **5 màu riêng biệt cho 5 tab điều hướng** (`Trang chủ`: Teal, `Học sinh`: Sky, `Trò chơi`: Amber, `Diễn đàn`: Indigo, `Giáo viên`: Slate).
  - Nâng cấp `web/src/components/HomeLanding.tsx`: phân tách 4 vùng nền rõ rệt theo nhịp **Xanh Ngọc Sâu (Vùng 1 Hero ↔ Hộp Thử Giải Nhanh nền trắng) → Xanh Băng Dịu (`#EBF6F5` Vùng 2 — đổi màu động 6 khối lớp Sky/Emerald/Teal/Amber/Indigo/Rose) → Kem Vàng Ấm (`#FDF7EB` Vùng 3 — 4 thẻ Bento có dải màu đỉnh 4px riêng) → Xanh Đêm Sâu (Vùng 4 Thương hiệu)**.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `5.14s`), `e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `40cf2842-b397-40de-a72a-e62680431a48`).
- [x] Cập nhật 2026-12-18 (**Full-Site Vibrant Color Zoning v7.2 — Màu sắc rực rỡ & phân vùng rõ ràng xuyên suốt 5 khu vực web**):
  - **Trang chủ (`HomeLanding.tsx`)**: Vùng 2 đổi màu nền toàn khối theo 6 khối lớp (`Sky / Emerald / Teal / Amber / Indigo / Rose`); 4 thẻ Bento ở Vùng 3 phủ nền pastel gradient rực rỡ + viền đậm theo màu từng tính năng.
  - **Học sinh (`StudentPortal.tsx`)**: Thanh lọc khóa học Xanh Lam rực rỡ, khung Bình luận Xanh Lam dịu, thanh bên phải đổi màu động giữa **Mục lục bài giảng (Xanh Băng)** và **Infographic (Vàng Kem Ấm)**.
  - **Trò chơi (`GameView.tsx`)**: 3 tab điều hướng 3 màu riêng (`Teal / Amber / Violet`), tách rõ **Vùng Học kỳ I (Xanh Lam)** và **Vùng Học kỳ II (Tím Oải Hương)**, Bục Top 3 phủ nền Vàng Kim nổi bật.
  - **Diễn đàn (`ForumView.tsx`)**: Sidebar lọc chủ đề phủ nền Tím Chàm dịu (`#EEF2FF`), khung đăng bài viền đỉnh Chàm nổi bật, tách rõ màu thẻ bài **Giáo viên (Xanh Ngọc)**, **Ẩn danh (Tím Chàm)** và **Học sinh (Xanh Lam)**.
  - **Giáo viên (`AdminDashboard.tsx`)**: Menu trái chuyển nền **Xanh Đêm Sâu (`#072327`)** với 8 mục phát sáng 8 màu riêng; tách rõ vùng Chọn lớp (**Xanh Băng**), vùng Thêm YouTube (**Xanh Lá**) và vùng Infographic (**Vàng Kem**).
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `7.26s`), `e2e-cloudflare-fullstack.mjs` (`ok: true`, `homeVisualAuditOk: true`, `mobileNoOverflow: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `506b2b14-e06c-4033-a3f8-1e9fc8986467`).
- [x] Big Update 2026-12-18 (**v8.0 — Sửa triệt để Dark Mode 3 lớp, Trang Home dải màu đậm & Cổng Web Game Toán học 4 chế độ hoàn chỉnh**):
  - Tạo & áp dụng migration `0017_game_portal_v8.sql` lên D1 `--local` & `--remote` (`best_tower_floor`, `bosses_defeated`, `daily_streak`, `last_play_date`, `daily_claimed_json`).
  - Nâng cấp backend `web/worker/index.mjs`: hỗ trợ chế độ `tower` (Leo Tháp 3 Tim), `boss` (Đấu Boss HP), vật phẩm trợ giúp `heal` (`Hồi 1 Tim`), tính chuỗi ngày (`daily_streak`), API nhận thưởng Nhiệm vụ Hàng ngày (`POST /api/game/daily-claim`) và trả kỷ lục 3 hạng mục trên `/api/game/hub`.
  - Sửa triệt để lỗi Dark Mode bị chìm nền trong `web/src/index.css` & `web/src/App.tsx` (hệ 3 lớp tương phản cao chuẩn WCAG: nền `#0B1120`, thẻ `#162033`, khung con `#1E293B`, viền `#334155`, chữ `#F8FAFC`) và nâng tương phản Trang Home (`web/src/components/HomeLanding.tsx`) với dải Header màu đậm chữ trắng riêng cho từng vùng & từng khối lớp.
  - Nâng cấp `web/src/components/GameView.tsx` & `web/src/lib/api.ts` thành **Cổng Web Game Toán học hoàn chỉnh**: chế độ Toàn màn hình Game, 4 chế độ chơi (**Đấu trường Chặng**, **Siêu tốc 60 giây**, **Leo Tháp 3 Tim**, **Đấu Boss Chương**), **Nhiệm vụ Hàng ngày**, **Vật phẩm trợ giúp bằng Kim cương** (`50/50`, `Gợi ý`, `+15s`, `Hồi 1 Tim`), **Bảng xếp hạng 3 hạng mục** và **Phòng Truyền Thống 9 Huy hiệu**.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `9.87s`), Playwright E2E (`ok: true`, `homeVisualAuditOk: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`) và xác thực ảnh chụp cả Light & Dark Mode trên `https://toan.thaytung.workers.dev/` (Version ID `8f51ec42-ec71-4d6c-a7be-44aa35005f3e`).
- [x] Big Update 2026-12-18 (**v9.0 — Siêu Trò Chơi Liên Hoàn 3 Vòng, Sổ Tay Hướng Dẫn Chơi & Sân Khấu Hoạt Ảnh Đấu Boss 2D**):
  - Tạo `web/src/components/GameGuideModal.tsx`: **Sổ Tay Hướng Dẫn Chơi Trực Quan** giải thích vòng lặp liên kết 3 vòng, cơ chế trả lời Đúng/Sai khi Đấu Boss và luật công bằng Kim cương ảo.
  - Tạo `web/src/components/GameBattleStage.tsx`: **Sân Khấu Hoạt Ảnh Chiến Đấu 2D (`Motion`)** gồm trận đối kháng Chiến Binh ⚔️ Đại Boss (phóng Tia Sét ⚡ `-15 HP` / `CRIT -25 HP! 🔥`, Boss rung lắc khi trúng đòn, Boss phản đòn Cầu Lửa 🔥 `-1 ❤️` khi sai, Boss tan biến khi HP = 0%), cùng thanh hoạt ảnh `+3 GIÂY! ⚡` cho Siêu tốc 60s, tầng tháp cho Leo Tháp 3 Tim và thanh tiến độ cột mốc cho Đấu trường Chặng.
  - Tích hợp toàn diện vào `web/src/components/GameView.tsx` (nút `Hướng dẫn chơi` trên HUD, thanh Hành trình Liên kết 3 Vòng, hỗ trợ vật phẩm `Hồi 1 Tim` trong cả Đấu Boss & Leo Tháp).
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `5.45s`), Playwright E2E (`ok: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `6119a45c-4727-4f48-8f03-8a20a8818ad4`).
- [x] Big Update 2026-12-18 (**v10.0 — Vương Quốc Toán Học: Siêu Trò Chơi Liên Hoàn 4 Ải Khóa/Mở Theo Chương & Kho Báu Đổi Quà**):
  - Tạo & áp dụng migration `0018_campaign_4_stages_rewards.sql` lên D1 `--local` & `--remote` (`game_campaign_progress`, `game_reward_redemptions`, `vip_title`, `unlocked_titles`, `chapter_medals`).
  - Xây dựng API chiến dịch 4 Ải trong `web/worker/index.mjs`: `GET /api/game/campaign/stage` (khóa/mở bắt buộc Ải 1 → 2 → 3 → 4, trộn `chapter_flashcards` Ghép cặp + Đúng/Sai + Trắc nghiệm từ 1.605 câu), `POST /api/game/campaign/complete` (thưởng XP/Kim cương Lần 1 + Huy Chương Vàng Chương), vật phẩm `shield` (`Khiên Bảo Vệ`) & `double_dmg` (`Chí Mạng x2`), `POST /api/game/shop/title` và `POST /api/game/shop/redeem` (sinh mã phiếu `QUAT-XXXXXX`).
  - Xây dựng `web/src/components/GameCampaignPlayer.tsx` và nâng cấp `GameView.tsx`, `GameGuideModal.tsx`, `api.ts`: thay 4 ô chế độ rời rạc bằng **Bản đồ 4 Ải Liên Hoàn** (Ải 1 Khai Phá Lý Thuyết → Ải 2 Đường Đua Tia Chớp 60s → Ải 3 Tháp Thử Thách 3 Tim → Ải 4 Đại Chiến Boss 2D), **8 Khung Avatar**, **3 Danh Hiệu VIP**, **15 Huy hiệu** và **3 Phiếu Đổi Quà Thực Tế trên lớp**.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `5.06s`), Playwright E2E (`ok: true`, `homeVisualAuditOk: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `cd664dff-924d-416b-bbe5-d82f46178cfc`).
- [x] Cập nhật 2026-12-18 (**v10.1 — Bổ sung Hoạt Ảnh Nhân Vật Vượt Chặng Đua, Leo Tháp & Ăn Mừng Chiến Thắng**):
  - Nâng cấp `web/src/components/GameBattleStage.tsx`: thêm hoạt ảnh **Nhân vật chạy/nhún nhảy tiến về Cờ Đích 🏁** trên đường đua Chặng (Ải 1 / Đấu trường), **Đường đua Turbo Tia Chớp ⚡** (Ải 2 / Siêu tốc 60s), **Sơ đồ Tháp 6 Tầng** có nhân vật nhảy từng bậc lên tầng hiện tại + Chìa khóa Boss 🗝️ (Ải 3 / Leo Tháp), và xuất component **`GameVictoryCelebration`** (nhân vật nhảy ăn mừng đội vương miện/cúp vàng, 16 hạt pháo giấy bung tỏa, ngôi sao bật nảy, ổ khóa mở Ải kế tiếp `🔒 → 🔓`).
  - Tích hợp `GameVictoryCelebration` vào màn hình kết quả của cả `web/src/components/GameCampaignPlayer.tsx` (kèm thanh nhân vật thu thập Ngọc Kiến Thức ở Phần 1 Ghép cặp Ải 1) và `web/src/components/GameView.tsx`.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `5.38s`), Playwright E2E (`ok: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `5a673864-087c-4746-828a-40640ddac853`).
- [x] Cập nhật 2026-12-18 (**v10.2 — Sân Khấu Hoạt Ảnh 2D Vượt Chướng Ngại Vật Đặt Bên Phải Khung Câu Hỏi**):
  - Tái bố cục màn hình chơi game của `GameCampaignPlayer.tsx` & `GameView.tsx` sang **2 cột rộng (`max-w-6xl`, `lg:grid-cols-[minmax(0,1fr)_370px]`)**: Cột Trái là khung Câu hỏi / Ghép cặp / Vật phẩm, Cột Phải cố định (`lg:sticky lg:top-24`) là **Sân khấu Hoạt ảnh 2D Vượt Chướng Ngại Vật** phản ứng tức thì theo từng câu Đúng / Sai.
  - Nâng cấp `GameBattleStage.tsx` với 4 kịch bản 2D thật sự bằng SVG + Motion: **Xe đua vượt rào chắn / đụng cột 🚧💥** (Ải 1 & Đấu trường Chặng), **Phi thuyền né & bắn vỡ thiên thạch ☄️⚡** (Ải 2 Siêu tốc 60s), **Tòa tháp 6 tầng dựng dọc né bẫy đá rơi 🪨 / Khiên đỡ đòn 🛡️** (Ải 3 Leo Tháp 3 Tim), và **Sàn đấu dọc Đại Chiến Boss 2D** (Ải 4 Đấu Boss).
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `6.22s`), Playwright E2E (`ok: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `e08f1c1e-bee1-4ad5-a202-395033cbeacd`).
- [x] Big Update 2026-12-18 (**v11.0 — Hệ thống Level 1–100, Kho Báu Lấp Lánh 1.000–2.500 💎, Bỏ Gợi Ý, Kho 2.073 Câu Hỏi & Nút `× Reset` Thành Tích**):
  - Tạo & áp dụng migration `0019_game_v11_pets_levels.sql` (`active_pet`, `unlocked_pets`) và nạp thêm **+468 câu hỏi mới** (`0020_game_extra_questions_v11.sql`, kiểm duyệt KaTeX strict 100%, 12 câu mới/chương × 39 chương) lên D1 Remote → Tổng kho trò chơi đạt **`2.073` câu** (`Toán 6`: 480, `Toán 7`: 523, `Toán 8`: 532, `Toán 9`: 538).
  - Nâng cấp `web/src/lib/api.ts`, `web/worker/index.mjs`, `web/src/components/GameView.tsx`, `GameCampaignPlayer.tsx`, `GameGuideModal.tsx`: tích lũy **Level 1 → 100 (`300 XP/Level`)** kèm 10 bậc danh hiệu, **12 Khung Avatar (`0 → 2.500 💎`)** có **hào quang & ngôi sao lấp lánh** cho mốc `≥ 1.000 💎`, **6 Danh hiệu VIP (`400 → 2.000 💎`)**, **4 Linh vật đồng hành (`500 → 1.800 💎`)**, **5 Phiếu Đổi Quà Thực Tế (`600 → 2.500 💎`)** và **loại bỏ hoàn toàn chức năng `Gợi ý`**.
  - Nâng cấp tab **Giáo viên → Đấu trường XP** (`AdminDashboard.tsx` & `POST /api/admin/arena/reset-student`): bổ sung cột Cấp độ / Kim cương và nút đỏ **`× Reset`** để xóa sạch toàn bộ XP, Level, Kim cương, Sao, Huy chương và loại học sinh khỏi Bảng Thành Tích (giữ nguyên tài khoản đăng nhập).
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `6.47s`), Playwright E2E (`ok: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `e729ab77-356f-453f-9ca7-f5255d62be06`).
- [x] Cập nhật 2026-12-18 (**v11.1 — Nâng Cấp Phần Thưởng Cao Cấp Trong Game: Nền Hồ Sơ Hoàng Gia & Tủ Bảo Vật Huyền Thoại 1.000–3.500 💎**):
  - Tạo & áp dụng migration `0021_game_luxury_rewards.sql` (`active_banner`, `unlocked_banners`) lên D1 `--local` & `--remote`.
  - Loại bỏ mục "Phiếu Đổi Quà Thực Tế trên lớp" cũ, thay bằng **2 bộ phần thưởng cao cấp thuần game** trong `api.ts`, `worker/index.mjs`, `GameView.tsx`: **6 Giao Diện Nền Hồ Sơ Cao Cấp (`0 → 3.000 💎`, đổi trực tiếp nền HUD có hiệu ứng sao lấp lánh)** và **5 Bảo Vật Huyền Thoại Toán Học (`1.000 → 3.500 💎`, cấp mã `BV-XXXXXX`, trưng bày vĩnh viễn trên HUD & Tủ Bảo Vật)**.
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `5.25s`), Playwright E2E (`ok: true`, `vioEduGameTested: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `f02fe6ca-76fb-4f4e-9187-ab5a9824d325`).
- [x] Big Update 2026-12-18 (**v12.0 — Thông Báo Ghim Lớp, Chuyên Cần Học Sinh, Giải Đấu Tuần, Thẻ Chiến Binh, Ghim Lời Giải Chuẩn & PWA**):
  - Tạo & áp dụng migration `0022_big_update_v12.sql` (`pinned_comment_id`, `last_seen_at`, `class_announcements`) lên D1 `--local` & `--remote`.
  - **Gói 1 & 2 (Thông báo lớp + Chuyên cần — bỏ Sổ tay ghi chú theo duyệt của thầy)**: Thầy đăng/xóa thông báo ghim (`AdminDashboard.tsx`) hiển thị đầu Trang chủ (`HomeLanding.tsx`) & Cổng Học sinh (`StudentPortal.tsx`); bảng chuyên cần theo dõi % video đã học, XP Game, lần hoạt động gần nhất (`✓ Chăm chỉ` / `Cần nhắc nhở`).
  - **Gói 3 (Trò chơi `GameView.tsx`, `GameCampaignPlayer.tsx`)**: Banner **Giải Đấu Tuần (`x1.5 💎`)** tự động luân phiên hàng tuần, **Popup chúc mừng Lên Cấp (`LV. UP!`)** và **Thẻ Chiến Binh Công Khai** (click tên bạn trên Bảng Vàng xem Nền Hồ sơ, Khung lấp lánh, Linh vật & Tủ Bảo Vật Huyền Thoại).
  - **Gói 4 (Diễn đàn `ForumView.tsx`)**: Bộ lọc **`Chưa có lời giải`** & nút **`Ghim Lời Giải Chuẩn`** dành riêng cho Giáo viên (`POST /api/forum/posts/:id/pin-comment`).
  - **Gói 5 (PWA & Tốc độ)**: `web/public/sw.js` (stale-while-revalidate `/assets/*`) + nút **`Cài App`** trên Header (`App.tsx`).
  - Kiểm thử `npm run check` (`5/5` unit test + `vite build` `4.88s`), Playwright E2E (`ok: true`, `vioEduGameTested: true`, `forumUpgradeTested: true`, `mobileNoOverflow: true`, `homeVisualAuditOk: true`) và triển khai production lên `https://toan.thaytung.workers.dev/` (Version ID `d384ff24-bc75-4f6b-9106-777787af1875`).
