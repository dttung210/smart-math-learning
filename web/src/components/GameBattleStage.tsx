import { AnimatePresence, motion } from 'motion/react';
import { Flame, Heart, Shield, Sparkles, Swords, Zap } from 'lucide-react';

export type BattleFxState = 'idle' | 'hero-attack' | 'hero-crit' | 'boss-attack' | 'boss-defeated' | 'hero-defeated';

interface GameBattleStageProps {
  mode: 'arena' | 'practice' | 'blitz' | 'tower' | 'boss';
  grade: number;
  heroName: string;
  heroEmoji: string;
  heroRing: string;
  bossHp: number;
  hearts: number;
  liveCombo: number;
  currentIdx: number;
  totalQuestions: number;
  battleFx: BattleFxState;
  lastDamage: number;
  floatingTimeBonus: boolean;
}

const BOSS_PROFILES: Record<number, { name: string; emoji: string; aura: string }> = {
  6: { name: 'Rồng Số Học (Toán 6)', emoji: '🐉', aura: 'from-sky-600 to-indigo-700' },
  7: { name: 'Thiết Giáp Tỉ Lệ (Toán 7)', emoji: '🦾', aura: 'from-emerald-600 to-teal-700' },
  8: { name: 'Phù Thủy Đa Thức (Toán 8)', emoji: '🧙‍♂️', aura: 'from-purple-600 to-indigo-800' },
  9: { name: 'Chúa Tể Viète (Toán 9)', emoji: '👹', aura: 'from-rose-600 to-orange-700' },
};

export function GameBattleStage({
  mode,
  grade,
  heroName,
  heroEmoji,
  heroRing,
  bossHp,
  hearts,
  liveCombo,
  currentIdx,
  totalQuestions,
  battleFx,
  lastDamage,
  floatingTimeBonus,
}: GameBattleStageProps) {
  const boss = BOSS_PROFILES[grade] || BOSS_PROFILES[9];

  // ==========================
  // 1. BOSS BATTLE 2D ANIMATED STAGE
  // ==========================
  if (mode === 'boss') {
    const heroAttacking = battleFx === 'hero-attack' || battleFx === 'hero-crit';
    const bossAttacking = battleFx === 'boss-attack';
    const isCrit = battleFx === 'hero-crit';

    return (
      <div className="relative overflow-hidden rounded-3xl border-2 border-rose-500/80 bg-gradient-to-br from-[#0F172A] via-[#1E1433] to-[#2A1021] p-4 text-white shadow-xl sm:p-5">
        {/* Background subtle battle grid */}
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-40" />

        {/* Top Battle Title Bar */}
        <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/90 px-3 py-1 text-white shadow">
            <Swords className="h-3.5 w-3.5 text-amber-300" /> SÂN KHẤU KHIÊU CHIẾN ĐẠI BOSS
          </span>
          <div className="flex items-center gap-2">
            {liveCombo >= 2 && (
              <motion.span
                key={liveCombo}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-0.5 text-white"
              >
                <Flame className="h-3.5 w-3.5" /> Combo x{liveCombo} {liveCombo >= 3 ? '(CRIT!)' : ''}
              </motion.span>
            )}
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-amber-200">
              Đúng: Trừ HP • Sai: Mất 1 ❤️
            </span>
          </div>
        </div>

        {/* 2D Arena Fighters Row */}
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-2 sm:gap-6">
          {/* LEFT: HERO FIGHTER */}
          <motion.div
            animate={
              heroAttacking
                ? { x: [0, 34, 0], scale: [1, 1.12, 1] }
                : bossAttacking
                  ? { x: [0, -10, 10, -8, 8, 0] }
                  : { y: [0, -3, 0] }
            }
            transition={{ duration: heroAttacking || bossAttacking ? 0.45 : 2.2, repeat: heroAttacking || bossAttacking ? 0 : Infinity }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-lg sm:h-20 sm:w-20 sm:text-4xl ${heroRing} ${
                  bossAttacking ? 'ring-4 ring-rose-500 brightness-125' : ''
                }`}
              >
                {heroEmoji}
              </div>
              <AnimatePresence>
                {bossAttacking && (
                  <motion.div
                    initial={{ opacity: 1, y: 0, scale: 0.9 }}
                    animate={{ opacity: 0, y: -32, scale: 1.25 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-rose-600 px-2 py-0.5 text-xs font-black text-white shadow"
                  >
                    -1 ❤️
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-2 max-w-[130px] truncate text-xs font-extrabold text-teal-200 sm:text-sm">
              {heroName}
            </div>
            <div className="mt-1 flex items-center gap-1">
              {[1, 2, 3].map((h) => (
                <Heart
                  key={h}
                  className={`h-4 w-4 transition-transform ${
                    h <= hearts ? 'scale-100 fill-rose-500 text-rose-500' : 'scale-75 text-slate-600'
                  }`}
                />
              ))}
            </div>
          </motion.div>

          {/* CENTER: PROJECTILE & VS CLASH */}
          <div className="relative flex h-16 w-20 items-center justify-center sm:w-32">
            <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-black tracking-widest text-amber-300">
              VS
            </span>

            {/* Hero Energy Bolt -> Boss */}
            <AnimatePresence>
              {heroAttacking && (
                <motion.div
                  initial={{ x: -55, opacity: 1, scale: 0.8 }}
                  animate={{ x: 55, opacity: 1, scale: isCrit ? 1.5 : 1.15 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className={`pointer-events-none absolute flex h-10 w-10 items-center justify-center rounded-full shadow-lg ${
                    isCrit ? 'bg-amber-400 text-slate-950' : 'bg-teal-400 text-slate-950'
                  }`}
                >
                  <Zap className="h-5 w-5 fill-current" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Boss Fireball -> Hero */}
            <AnimatePresence>
              {bossAttacking && (
                <motion.div
                  initial={{ x: 55, opacity: 1, scale: 0.9 }}
                  animate={{ x: -55, opacity: 1, scale: 1.3 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none absolute flex h-10 w-10 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg"
                >
                  <Flame className="h-5 w-5 fill-amber-300" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: BOSS MONSTER */}
          <motion.div
            animate={
              bossHp <= 0
                ? { scale: [1, 1.2, 0], opacity: [1, 0.8, 0], rotate: [0, 18, -18] }
                : heroAttacking
                  ? { x: [0, 12, -12, 9, -9, 0], scale: [1, 0.92, 1] }
                  : bossAttacking
                    ? { x: [0, -30, 0], scale: [1, 1.15, 1] }
                    : { y: [0, -4, 0] }
            }
            transition={{ duration: heroAttacking || bossAttacking || bossHp <= 0 ? 0.5 : 2.4, repeat: heroAttacking || bossAttacking || bossHp <= 0 ? 0 : Infinity }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${boss.aura} text-3xl shadow-xl ring-2 ring-amber-400/70 sm:h-20 sm:w-20 sm:text-4xl ${
                  heroAttacking ? 'ring-4 ring-yellow-300 brightness-150' : ''
                }`}
              >
                {boss.emoji}
              </div>
              <AnimatePresence>
                {heroAttacking && (
                  <motion.div
                    initial={{ opacity: 1, y: 0, scale: 0.8 }}
                    animate={{ opacity: 0, y: -38, scale: isCrit ? 1.45 : 1.15 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75 }}
                    className={`pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-black shadow-lg ${
                      isCrit ? 'bg-amber-400 text-slate-950' : 'bg-teal-400 text-slate-950'
                    }`}
                  >
                    {isCrit ? `CRIT -${lastDamage} HP! 🔥` : `-${lastDamage} HP`}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="mt-2 max-w-[155px] truncate text-xs font-extrabold text-rose-200 sm:text-sm">
              {boss.name}
            </div>
            <div className="mt-1.5 w-full max-w-[160px]">
              <div className="mb-0.5 flex justify-between text-[10px] font-extrabold text-amber-200">
                <span>HP BOSS</span>
                <span>{bossHp}%</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800 ring-1 ring-white/15">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 via-orange-500 to-amber-400 transition-all duration-500"
                  style={{ width: `${bossHp}%` }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ==========================
  // 2. SPEED BLITZ 60S LIVE COMBO BAR
  // ==========================
  if (mode === 'blitz') {
    return (
      <div className="relative flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-2xl border-2 border-amber-400/80 bg-gradient-to-r from-[#1E170A] via-[#2B1F0B] to-[#17212B] px-4 py-3 text-white shadow-md">
        <div className="flex items-center gap-2.5 text-xs font-extrabold">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
            <Zap className="h-4 w-4 fill-current" />
          </span>
          <div>
            <div className="text-amber-300">ĐUA TỐC ĐỘ 60 GIÂY • TOÁN {grade}</div>
            <div className="text-[11px] font-medium text-slate-300">Đúng liên tiếp 3 câu tự động thưởng +3 giây!</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <AnimatePresence>
            {floatingTimeBonus && (
              <motion.span
                initial={{ opacity: 1, y: 8, scale: 0.9 }}
                animate={{ opacity: 0, y: -22, scale: 1.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
                className="rounded-full bg-emerald-400 px-2.5 py-0.5 text-xs font-black text-slate-950 shadow"
              >
                +3 GIÂY! ⚡
              </motion.span>
            )}
          </AnimatePresence>
          <span className="inline-flex items-center gap-1 rounded-xl bg-orange-500 px-3 py-1 text-xs font-extrabold text-white">
            <Flame className="h-3.5 w-3.5" /> Combo x{liveCombo}
          </span>
        </div>
      </div>
    );
  }

  // ==========================
  // 3. SURVIVAL TOWER FLOOR TRACKER
  // ==========================
  if (mode === 'tower') {
    const currentFloor = currentIdx + 1;
    return (
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-sky-400/80 bg-gradient-to-r from-[#0C1D2E] via-[#13293D] to-[#171E32] px-4 py-3 text-white shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500 text-lg font-black text-white shadow">
            🏰
          </span>
          <div>
            <div className="text-xs font-extrabold text-sky-300">
              LEO THÁP SINH TỒN • ĐANG Ở TẦNG {currentFloor}
            </div>
            <div className="text-[11px] font-medium text-slate-300">
              Vượt Tầng 5 nhận thưởng +15 💎 — Sai mất 1 trái tim!
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl bg-slate-900/70 px-3 py-1.5">
          {[1, 2, 3].map((h) => (
            <motion.div key={h} animate={h > hearts ? { scale: 0.7, opacity: 0.35 } : { scale: 1, opacity: 1 }}>
              <Heart className={`h-4 w-4 ${h <= hearts ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`} />
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // ==========================
  // 4. ARENA STAGE MILESTONE RUNNER
  // ==========================
  const pct = totalQuestions > 0 ? Math.round(((currentIdx + 1) / totalQuestions) * 100) : 0;
  return (
    <div className="rounded-2xl border-2 border-teal-500/70 bg-gradient-to-r from-[#0B2229] to-[#142336] px-4 py-3 text-white shadow-sm">
      <div className="mb-1.5 flex items-center justify-between text-[11px] font-extrabold text-teal-200">
        <span className="inline-flex items-center gap-1.5">
          <Shield className="h-3.5 w-3.5 text-amber-300" /> Hành trình Chặng đua ({currentIdx + 1}/{totalQuestions})
        </span>
        <span className="inline-flex items-center gap-1 text-amber-300">
          <Sparkles className="h-3.5 w-3.5" /> {pct}%
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-amber-400"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}
