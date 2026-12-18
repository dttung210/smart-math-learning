import { AnimatePresence, motion } from 'motion/react';
import { Flame, Heart, Shield, Sparkles, Star, Swords, Trophy, Unlock, Zap } from 'lucide-react';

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

const CONFETTI_BURST = [
  { x: -135, y: -70, r: -45, color: 'bg-amber-400', shape: 'h-2.5 w-2.5 rounded-sm', delay: 0.02 },
  { x: -105, y: -95, r: 30, color: 'bg-teal-400', shape: 'h-2 w-3.5 rounded-full', delay: 0.08 },
  { x: -75, y: -108, r: -25, color: 'bg-rose-400', shape: 'h-2.5 w-2.5 rounded-full', delay: 0.05 },
  { x: -42, y: -115, r: 65, color: 'bg-sky-400', shape: 'h-3 w-2 rounded-sm', delay: 0.1 },
  { x: -12, y: -118, r: -50, color: 'bg-yellow-300', shape: 'h-2.5 w-2.5 rounded-full', delay: 0.04 },
  { x: 22, y: -115, r: 40, color: 'bg-emerald-400', shape: 'h-2 w-3.5 rounded-sm', delay: 0.09 },
  { x: 56, y: -108, r: -60, color: 'bg-fuchsia-400', shape: 'h-2.5 w-2.5 rounded-full', delay: 0.06 },
  { x: 92, y: -92, r: 28, color: 'bg-amber-300', shape: 'h-3 w-2 rounded-sm', delay: 0.12 },
  { x: 128, y: -68, r: 55, color: 'bg-cyan-400', shape: 'h-2.5 w-2.5 rounded-full', delay: 0.03 },
  { x: -120, y: -25, r: -80, color: 'bg-orange-400', shape: 'h-2 w-3 rounded-sm', delay: 0.14 },
  { x: 118, y: -28, r: 75, color: 'bg-lime-400', shape: 'h-2 w-3 rounded-sm', delay: 0.11 },
  { x: -85, y: -55, r: 20, color: 'bg-yellow-400', shape: 'h-2 w-2 rounded-full', delay: 0.16 },
  { x: 85, y: -55, r: -20, color: 'bg-pink-400', shape: 'h-2 w-2 rounded-full', delay: 0.15 },
  { x: -35, y: -78, r: 45, color: 'bg-teal-300', shape: 'h-2.5 w-1.5 rounded-full', delay: 0.13 },
  { x: 38, y: -78, r: -45, color: 'bg-amber-500', shape: 'h-2.5 w-1.5 rounded-full', delay: 0.07 },
  { x: 0, y: -96, r: 90, color: 'bg-white', shape: 'h-2 w-2 rounded-full', delay: 0.18 },
];

export interface GameVictoryCelebrationProps {
  passed: boolean;
  heroName: string;
  heroEmoji: string;
  heroRing: string;
  modeLabel?: string;
  stageNum?: number;
  bossDefeated?: boolean;
  stars?: number;
  earnedMedal?: boolean;
  unlockedNextStage?: number | null;
}

export function GameVictoryCelebration({
  passed,
  heroName,
  heroEmoji,
  heroRing,
  modeLabel,
  stageNum,
  bossDefeated,
  stars,
  earnedMedal,
  unlockedNextStage,
}: GameVictoryCelebrationProps) {
  return (
    <div
      className={`relative mx-auto mb-5 overflow-hidden rounded-3xl border-2 px-4 py-6 text-white shadow-xl sm:px-6 ${
        passed
          ? bossDefeated || stageNum === 4
            ? 'border-amber-400/90 bg-gradient-to-br from-[#1C1236] via-[#2B1230] to-[#0E2433]'
            : 'border-teal-400/90 bg-gradient-to-br from-[#0A252C] via-[#0F3138] to-[#17253B]'
          : 'border-slate-500/80 bg-gradient-to-br from-[#162033] via-[#1E293B] to-[#0F172A]'
      }`}
    >
      {/* Subtle math grid backdrop */}
      <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-35" />

      {/* Confetti & Firework Sparkles on Victory */}
      {passed && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {CONFETTI_BURST.map((p, idx) => (
            <motion.span
              key={idx}
              initial={{ x: 0, y: 12, opacity: 0, scale: 0.3, rotate: 0 }}
              animate={{
                x: [0, p.x * 0.7, p.x],
                y: [12, p.y, p.y + 38],
                opacity: [0, 1, 0],
                scale: [0.4, 1.15, 0.7],
                rotate: [0, p.r, p.r * 2],
              }}
              transition={{
                duration: 1.9,
                delay: p.delay,
                repeat: Infinity,
                repeatDelay: 1.2,
                ease: 'easeOut',
              }}
              className={`absolute ${p.color} ${p.shape} shadow`}
            />
          ))}
        </div>
      )}

      {/* Top Tag */}
      {modeLabel && (
        <div className="relative mb-3 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-extrabold tracking-wide text-amber-200 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" /> {modeLabel}
          </span>
        </div>
      )}

      {/* Center Animated Character Stage */}
      <div className="relative flex flex-col items-center justify-center py-2">
        {/* Track / Podium Ribbon */}
        <div className="relative flex items-end justify-center gap-5 sm:gap-8">
          {/* Left Flag or Defeated Boss */}
          {passed && (
            <motion.div
              initial={{ opacity: 0, x: -24, rotate: -18 }}
              animate={{ opacity: 1, x: 0, rotate: [-8, 8, -8] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden flex-col items-center sm:flex"
            >
              <span className="text-3xl drop-shadow">{bossDefeated || stageNum === 4 ? '🎁' : '🏁'}</span>
              <span className="mt-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-extrabold text-amber-200">
                {bossDefeated || stageNum === 4 ? 'Rương Báu' : 'Cán Đích'}
              </span>
            </motion.div>
          )}

          {/* HERO AVATAR JUMPING / CHEERING */}
          <div className="relative flex flex-col items-center">
            {/* Glowing Aura Ring */}
            <motion.div
              animate={
                passed
                  ? { scale: [1, 1.18, 1], opacity: [0.45, 0.85, 0.45] }
                  : { scale: [1, 1.06, 1], opacity: [0.25, 0.45, 0.25] }
              }
              transition={{ duration: 1.8, repeat: Infinity }}
              className={`absolute -inset-2 rounded-3xl blur-md ${
                passed ? 'bg-gradient-to-tr from-amber-400 via-teal-400 to-emerald-400' : 'bg-sky-500/40'
              }`}
            />

            {/* Floating Crown / Trophy above Hero */}
            <motion.div
              initial={{ y: -12, opacity: 0, scale: 0.6 }}
              animate={
                passed
                  ? { y: [-4, -12, -4], opacity: 1, scale: 1, rotate: [-6, 6, -6] }
                  : { y: [0, -4, 0], opacity: 1, scale: 1 }
              }
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 -mb-2 text-3xl drop-shadow-lg"
            >
              {passed ? (bossDefeated || stageNum === 4 ? '👑' : '🏆') : '💪'}
            </motion.div>

            {/* Jumping Character Box */}
            <motion.div
              initial={{ scale: 0.7, y: 18 }}
              animate={
                passed
                  ? { scale: [1, 1.08, 1], y: [0, -12, 0], rotate: [-3, 3, -3] }
                  : { scale: 1, y: [0, -4, 0] }
              }
              transition={{ duration: passed ? 1.15 : 2, repeat: Infinity, ease: 'easeInOut' }}
              className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-3xl text-4xl shadow-2xl sm:h-24 sm:w-24 sm:text-5xl ${heroRing}`}
            >
              {heroEmoji}
            </motion.div>

            {/* Podium shadow */}
            <motion.div
              animate={passed ? { scaleX: [1, 0.72, 1], opacity: [0.55, 0.28, 0.55] } : { scaleX: 1, opacity: 0.4 }}
              transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-2 h-2.5 w-16 rounded-full bg-black/50 blur-[2px]"
            />

            <div className="mt-1.5 rounded-full bg-white/15 px-3 py-0.5 text-xs font-extrabold text-teal-100">
              {heroName}
            </div>
          </div>

          {/* Right Celebration Prop */}
          {passed && (
            <motion.div
              initial={{ opacity: 0, x: 24, scale: 0.7 }}
              animate={{ opacity: 1, x: 0, scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden flex-col items-center sm:flex"
            >
              <span className="text-3xl drop-shadow">{earnedMedal ? '🏅' : '🎉'}</span>
              <span className="mt-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-extrabold text-emerald-200">
                {earnedMedal ? 'Huy Chương' : 'Chiến Thắng'}
              </span>
            </motion.div>
          )}
        </div>

        {/* Animated Stars Row (when provided in Classic Arena/Arcade) */}
        {typeof stars === 'number' && (
          <div className="mt-4 flex items-center justify-center gap-2.5">
            {[1, 2, 3].map((starNum, i) => {
              const lit = starNum <= stars;
              return (
                <motion.div
                  key={starNum}
                  initial={{ scale: 0, rotate: -40 }}
                  animate={{ scale: lit ? [0.8, 1.25, 1] : 1, rotate: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 + i * 0.14 }}
                >
                  <Star
                    className={`h-10 w-10 transition-transform sm:h-11 sm:w-11 ${
                      lit ? 'fill-amber-400 text-amber-300 drop-shadow-[0_0_12px_rgba(251,191,36,0.75)]' : 'text-slate-600'
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Animated Padlock Unlock Banner (4-Stage Campaign) */}
        {passed && unlockedNextStage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 18 }}
            className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-emerald-300/60 bg-emerald-500/20 px-4 py-1.5 text-xs font-extrabold text-emerald-200 shadow"
          >
            <motion.span
              animate={{ rotate: [0, -18, 18, 0], scale: [1, 1.25, 1] }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-slate-950"
            >
              <Unlock className="h-3.5 w-3.5" />
            </motion.span>
            ĐÃ MỞ KHÓA ẢI {unlockedNextStage} TIẾP THEO!
          </motion.div>
        )}

        {/* Boss Defeated Banner */}
        {passed && (bossDefeated || stageNum === 4) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-2xl border border-amber-300/60 bg-amber-400/20 px-4 py-1.5 text-xs font-extrabold text-amber-200"
          >
            <Trophy className="h-4 w-4 text-amber-300" /> BOSS ĐÃ BỊ HẠ GỤC HOÀN TOÀN!
          </motion.div>
        )}
      </div>
    </div>
  );
}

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
            transition={{
              duration: heroAttacking || bossAttacking ? 0.45 : 2.2,
              repeat: heroAttacking || bossAttacking ? 0 : Infinity,
            }}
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
                ? { scale: [1, 1.25, 0], opacity: [1, 0.8, 0], rotate: [0, 22, -22] }
                : heroAttacking
                  ? { x: [0, 12, -12, 9, -9, 0], scale: [1, 0.92, 1] }
                  : bossAttacking
                    ? { x: [0, -30, 0], scale: [1, 1.15, 1] }
                    : { y: [0, -4, 0] }
            }
            transition={{
              duration: heroAttacking || bossAttacking || bossHp <= 0 ? 0.5 : 2.4,
              repeat: heroAttacking || bossAttacking || bossHp <= 0 ? 0 : Infinity,
            }}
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
  // 2. SPEED BLITZ 60S TURBO RACER TRACK
  // ==========================
  if (mode === 'blitz') {
    const blitzPct = totalQuestions > 0 ? Math.min(94, Math.max(8, Math.round(((currentIdx + 1) / totalQuestions) * 92))) : 10;
    return (
      <div className="relative overflow-hidden rounded-3xl border-2 border-amber-400/80 bg-gradient-to-r from-[#1E170A] via-[#2B1F0B] to-[#17212B] p-4 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 text-xs font-extrabold">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
              <Zap className="h-4 w-4 fill-current" />
            </span>
            <div>
              <div className="text-amber-300">ĐƯỜNG ĐUA TIA CHỚP 60S • TOÁN {grade}</div>
              <div className="text-[11px] font-medium text-slate-300">Đúng liên tiếp 3 câu tự động bứt tốc +3 giây!</div>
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
            <motion.span
              key={liveCombo}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-1 rounded-xl bg-orange-500 px-3 py-1 text-xs font-extrabold text-white shadow"
            >
              <Flame className="h-3.5 w-3.5" /> Combo x{liveCombo}
            </motion.span>
          </div>
        </div>

        {/* Turbo Racing Lane with Dashing Hero */}
        <div className="relative mt-4 pb-1 pt-5">
          <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-800/90 ring-1 ring-amber-400/30">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400"
              animate={{ width: `${blitzPct}%` }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            />
          </div>

          {/* Animated Dashing Hero Runner */}
          <motion.div
            animate={{ left: `${blitzPct}%` }}
            transition={{ type: 'spring', stiffness: 170, damping: 20 }}
            className="pointer-events-none absolute top-0 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, -4, 0], rotate: [2, 8, 2] }}
              transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex items-center"
            >
              {liveCombo >= 2 && (
                <span className="-mr-1 text-sm text-amber-300 drop-shadow">⚡</span>
              )}
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg shadow-lg ${heroRing}`}
              >
                {heroEmoji}
              </span>
            </motion.div>
          </motion.div>

          {/* Finish Line Flag */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0.5 text-lg drop-shadow"
          >
            🏁
          </span>
        </div>
      </div>
    );
  }

  // ==========================
  // 3. SURVIVAL TOWER VISUAL FLOOR CLIMBER
  // ==========================
  if (mode === 'tower') {
    const floorCount = Math.min(6, Math.max(4, totalQuestions || 6));
    const currentFloor = Math.min(floorCount, currentIdx + 1);
    return (
      <div className="rounded-3xl border-2 border-sky-400/80 bg-gradient-to-r from-[#0C1D2E] via-[#13293D] to-[#171E32] p-4 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500 text-lg font-black text-white shadow">
              🏰
            </span>
            <div>
              <div className="text-xs font-extrabold text-sky-300">
                LEO THÁP SINH TỒN • ĐANG Ở TẦNG {currentFloor}/{floorCount}
              </div>
              <div className="text-[11px] font-medium text-slate-300">
                Nhân vật leo lên từng tầng tháp — Sai mất 1 trái tim!
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-slate-900/70 px-3 py-1.5">
            {[1, 2, 3].map((h) => (
              <motion.div
                key={h}
                animate={h > hearts ? { scale: 0.7, opacity: 0.35 } : { scale: [1, 1.15, 1], opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                <Heart className={`h-4 w-4 ${h <= hearts ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stepped 6-Floor Climber Visual */}
        <div className="mt-4 grid grid-cols-6 gap-1.5 sm:gap-2">
          {Array.from({ length: floorCount }).map((_, i) => {
            const floorNum = i + 1;
            const passedFloor = floorNum < currentFloor;
            const isHere = floorNum === currentFloor;
            return (
              <div
                key={floorNum}
                className={`relative flex flex-col items-center justify-end rounded-xl border px-1 pb-1.5 pt-7 text-center transition ${
                  isHere
                    ? 'border-amber-400 bg-sky-500/30 shadow-[0_0_12px_rgba(56,189,248,0.45)]'
                    : passedFloor
                      ? 'border-emerald-400/60 bg-emerald-500/20'
                      : 'border-white/10 bg-slate-900/60'
                }`}
              >
                {isHere && (
                  <motion.div
                    layoutId="tower-hero-climber"
                    transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                    className="absolute -top-3.5"
                  >
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
                      className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg shadow-lg ${heroRing}`}
                    >
                      {heroEmoji}
                    </motion.div>
                  </motion.div>
                )}
                {!isHere && floorNum === floorCount && (
                  <span className="absolute -top-2.5 text-base">🗝️</span>
                )}
                {passedFloor && (
                  <span className="absolute top-1 text-[10px] font-black text-emerald-300">✓</span>
                )}
                <span className={`text-[10px] font-extrabold ${isHere ? 'text-amber-300' : 'text-slate-300'}`}>
                  Tầng {floorNum}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==========================
  // 4. ARENA STAGE ANIMATED CHARACTER RUNNER TRACK
  // ==========================
  const pct = totalQuestions > 0 ? Math.round(((currentIdx + 1) / totalQuestions) * 100) : 0;
  const runnerLeft = Math.min(94, Math.max(6, pct - 3));

  return (
    <div className="rounded-3xl border-2 border-teal-500/75 bg-gradient-to-r from-[#0B2229] via-[#102A34] to-[#142336] px-4 py-3.5 text-white shadow-md">
      <div className="mb-1 flex items-center justify-between text-[11px] font-extrabold text-teal-200">
        <span className="inline-flex items-center gap-1.5">
          <Shield className="h-3.5 w-3.5 text-amber-300" /> {heroName} đang vượt Chặng đua ({currentIdx + 1}/
          {totalQuestions})
        </span>
        <span className="inline-flex items-center gap-1 text-amber-300">
          <Sparkles className="h-3.5 w-3.5" /> {pct}%
        </span>
      </div>

      {/* Animated Race Track with Running Hero & Checkered Flag */}
      <div className="relative mt-3 pb-1 pt-6">
        <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-800/90 ring-1 ring-teal-400/25">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-amber-400"
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          />
        </div>

        {/* Running Hero Character */}
        <motion.div
          animate={{ left: `${runnerLeft}%` }}
          transition={{ type: 'spring', stiffness: 160, damping: 20 }}
          className="pointer-events-none absolute top-0.5 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, -5, 0], rotate: [-4, 4, -4] }}
            transition={{ duration: 0.55, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex items-center"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl text-lg shadow-lg ${heroRing}`}
            >
              {heroEmoji}
            </span>
          </motion.div>
        </motion.div>

        {/* Checkered Finish Flag */}
        <motion.span
          aria-hidden="true"
          animate={{ rotate: [-6, 8, -6] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-0 top-1 text-xl drop-shadow"
        >
          🏁
        </motion.span>
      </div>
    </div>
  );
}
