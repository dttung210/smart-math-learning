import { AnimatePresence, motion } from 'motion/react';
import { Flame, Heart, Shield, Sparkles, Star, Swords, Trophy, Unlock, Zap } from 'lucide-react';

export type BattleFxState =
  | 'idle'
  | 'clear'
  | 'crash'
  | 'shield-block'
  | 'hero-attack'
  | 'hero-crit'
  | 'boss-attack'
  | 'boss-defeated'
  | 'hero-defeated';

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
  shieldCharges?: number;
  stageLabel?: string;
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
      <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-35" />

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

      {modeLabel && (
        <div className="relative mb-3 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-extrabold tracking-wide text-amber-200 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" /> {modeLabel}
          </span>
        </div>
      )}

      <div className="relative flex flex-col items-center justify-center py-2">
        <div className="relative flex items-end justify-center gap-5 sm:gap-8">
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

          <div className="relative flex flex-col items-center">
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

            <motion.div
              animate={passed ? { scaleX: [1, 0.72, 1], opacity: [0.55, 0.28, 0.55] } : { scaleX: 1, opacity: 0.4 }}
              transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-2 h-2.5 w-16 rounded-full bg-black/50 blur-[2px]"
            />

            <div className="mt-1.5 rounded-full bg-white/15 px-3 py-0.5 text-xs font-extrabold text-teal-100">
              {heroName}
            </div>
          </div>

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
  shieldCharges = 0,
  stageLabel,
}: GameBattleStageProps) {
  const boss = BOSS_PROFILES[grade] || BOSS_PROFILES[9];
  const isClear = battleFx === 'clear';
  const isCrash = battleFx === 'crash';
  const isShieldBlock = battleFx === 'shield-block';

  // ==========================
  // 1. BOSS BATTLE 2D SIDE ARENA (VERTICAL CLASH)
  // ==========================
  if (mode === 'boss') {
    const heroAttacking = battleFx === 'hero-attack' || battleFx === 'hero-crit';
    const bossAttacking = battleFx === 'boss-attack';
    const isCrit = battleFx === 'hero-crit';

    return (
      <motion.div
        animate={bossAttacking ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl border-2 border-rose-500/85 bg-gradient-to-b from-[#230E24] via-[#171230] to-[#0C1628] p-4 text-white shadow-xl"
      >
        <div aria-hidden="true" className="math-grid-bg pointer-events-none absolute inset-0 opacity-35" />

        {/* Header */}
        <div className="relative mb-3 flex items-center justify-between gap-2 text-[11px] font-extrabold">
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-1 text-white shadow">
            <Swords className="h-3.5 w-3.5 text-amber-300" /> ĐẠI CHIẾN BOSS
          </span>
          {liveCombo >= 2 && (
            <motion.span
              key={liveCombo}
              initial={{ scale: 0.75 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-0.5 text-white"
            >
              <Flame className="h-3 w-3" /> x{liveCombo} {liveCombo >= 3 ? 'CRIT!' : ''}
            </motion.span>
          )}
        </div>

        {/* TOP: BOSS ZONE */}
        <div className="relative flex flex-col items-center rounded-2xl border border-rose-400/30 bg-black/25 px-3 py-4">
          <motion.div
            animate={
              bossHp <= 0
                ? { scale: [1, 1.3, 0], opacity: [1, 0.8, 0], rotate: [0, 22, -22] }
                : heroAttacking
                  ? { x: [0, 12, -12, 8, -8, 0], scale: [1, 0.9, 1] }
                  : bossAttacking
                    ? { y: [0, 18, 0], scale: [1, 1.15, 1] }
                    : { y: [0, -4, 0] }
            }
            transition={{
              duration: heroAttacking || bossAttacking || bossHp <= 0 ? 0.5 : 2.3,
              repeat: heroAttacking || bossAttacking || bossHp <= 0 ? 0 : Infinity,
            }}
            className="relative"
          >
            <div
              className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${boss.aura} text-4xl shadow-xl ring-2 ring-amber-400/75 ${
                heroAttacking ? 'ring-4 ring-yellow-300 brightness-150' : ''
              }`}
            >
              {boss.emoji}
            </div>
            <AnimatePresence>
              {heroAttacking && (
                <motion.div
                  initial={{ opacity: 1, y: 0, scale: 0.8 }}
                  animate={{ opacity: 0, y: -32, scale: isCrit ? 1.35 : 1.15 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className={`pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-black shadow-lg ${
                    isCrit ? 'bg-amber-400 text-slate-950' : 'bg-teal-400 text-slate-950'
                  }`}
                >
                  {isCrit ? `CRIT -${lastDamage} HP! 🔥` : `-${lastDamage} HP`}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="mt-2 text-xs font-extrabold text-rose-200">{boss.name}</div>
          <div className="mt-1.5 w-full">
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
        </div>

        {/* CENTER CLASH CORRIDOR */}
        <div className="relative flex h-16 items-center justify-center">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-0.5 text-[11px] font-black tracking-widest text-amber-300">
            VS
          </span>

          <AnimatePresence>
            {heroAttacking && (
              <motion.div
                initial={{ y: 34, opacity: 1, scale: 0.8 }}
                animate={{ y: -34, opacity: 1, scale: isCrit ? 1.5 : 1.2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.36 }}
                className={`pointer-events-none absolute flex h-10 w-10 items-center justify-center rounded-full shadow-lg ${
                  isCrit ? 'bg-amber-400 text-slate-950' : 'bg-teal-400 text-slate-950'
                }`}
              >
                <Zap className="h-5 w-5 fill-current" />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {(bossAttacking || isShieldBlock) && (
              <motion.div
                initial={{ y: -34, opacity: 1, scale: 0.9 }}
                animate={{ y: isShieldBlock ? 10 : 34, opacity: 1, scale: 1.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.38 }}
                className="pointer-events-none absolute flex h-10 w-10 items-center justify-center rounded-full bg-rose-500 text-white shadow-lg"
              >
                <Flame className="h-5 w-5 fill-amber-300" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* BOTTOM: HERO ZONE */}
        <div className="relative flex items-center justify-between gap-3 rounded-2xl border border-teal-400/30 bg-black/25 px-3.5 py-3">
          <motion.div
            animate={
              heroAttacking
                ? { y: [0, -14, 0], scale: [1, 1.1, 1] }
                : bossAttacking
                  ? { x: [0, -8, 8, -6, 6, 0] }
                  : { y: [0, -2, 0] }
            }
            transition={{ duration: heroAttacking || bossAttacking ? 0.45 : 2, repeat: heroAttacking || bossAttacking ? 0 : Infinity }}
            className="relative"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl shadow-lg ${heroRing} ${
                bossAttacking ? 'ring-4 ring-rose-500 brightness-125' : ''
              } ${isShieldBlock ? 'ring-4 ring-cyan-400' : ''}`}
            >
              {heroEmoji}
            </div>
            <AnimatePresence>
              {bossAttacking && (
                <motion.span
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 0, y: -24 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-black text-white"
                >
                  -1 ❤️
                </motion.span>
              )}
              {isShieldBlock && (
                <motion.span
                  initial={{ opacity: 1, scale: 0.8 }}
                  animate={{ opacity: 0, y: -24, scale: 1.2 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cyan-400 px-2 py-0.5 text-[10px] font-black text-slate-950"
                >
                  🛡️ ĐỠ ĐÒN!
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-extrabold text-teal-200">{heroName}</div>
            <div className="mt-1 flex items-center gap-1">
              {[1, 2, 3].map((h) => (
                <Heart
                  key={h}
                  className={`h-4 w-4 transition-transform ${
                    h <= hearts ? 'scale-100 fill-rose-500 text-rose-500' : 'scale-75 text-slate-600'
                  }`}
                />
              ))}
              {shieldCharges > 0 && (
                <span className="ml-1.5 rounded-md bg-cyan-500/25 px-1.5 py-0.5 text-[10px] font-extrabold text-cyan-200">
                  🛡️ x{shieldCharges}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-3 text-center text-[11px] font-semibold text-slate-300">
          Đúng: Phóng tia sét trừ HP Boss • Sai: Boss phun cầu lửa
        </div>
      </motion.div>
    );
  }

  // ==========================
  // 2. SPEED BLITZ 60S — SPACESHIP DODGING METEORS 2D STAGE
  // ==========================
  if (mode === 'blitz') {
    const pct = totalQuestions > 0 ? Math.min(100, Math.round(((currentIdx + 1) / totalQuestions) * 100)) : 10;

    return (
      <motion.div
        animate={isCrash ? { x: [0, -9, 9, -6, 6, 0] } : { x: 0 }}
        transition={{ duration: 0.42 }}
        className="relative overflow-hidden rounded-3xl border-2 border-amber-400/85 bg-gradient-to-b from-[#0E1329] via-[#181B38] to-[#1F172A] p-4 text-white shadow-xl"
      >
        <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-extrabold">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-slate-950 shadow">
            <Zap className="h-3.5 w-3.5 fill-current" /> PHI THUYỀN NÉ THIÊN THẠCH
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-0.5 text-white">
            <Flame className="h-3 w-3" /> x{liveCombo}
          </span>
        </div>

        {/* 2D Space Viewport */}
        <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-amber-300/25 bg-[#070B19]">
          {/* Animated warp star streaks */}
          {[14, 34, 56, 76, 88].map((topPct, i) => (
            <motion.div
              key={topPct}
              animate={{ x: [280, -80] }}
              transition={{ duration: 0.9 + i * 0.22, repeat: Infinity, ease: 'linear', delay: i * 0.15 }}
              style={{ top: `${topPct}%` }}
              className="pointer-events-none absolute h-0.5 w-10 rounded-full bg-gradient-to-r from-amber-300/80 to-transparent"
            />
          ))}

          {/* Floating +3s Hyperdrive Bonus */}
          <AnimatePresence>
            {floatingTimeBonus && (
              <motion.div
                initial={{ opacity: 1, y: 12, scale: 0.85 }}
                animate={{ opacity: 0, y: -28, scale: 1.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
                className="pointer-events-none absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded-full bg-emerald-400 px-3 py-1 text-xs font-black text-slate-950 shadow-lg"
              >
                +3 GIÂY SIÊU TỐC! ⚡
              </motion.div>
            )}
          </AnimatePresence>

          {/* Status Popups */}
          <AnimatePresence>
            {isClear && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="pointer-events-none absolute left-1/2 top-3 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-teal-400 px-3 py-1 text-xs font-black text-slate-950 shadow-lg"
              >
                BẮN TAN THIÊN THẠCH! ⚡
              </motion.div>
            )}
            {isCrash && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1.1 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute left-1/2 top-3 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-rose-600 px-3 py-1 text-xs font-black text-white shadow-lg"
              >
                VA THIÊN THẠCH! 💥
              </motion.div>
            )}
          </AnimatePresence>

          {/* HERO SPACESHIP (LEFT) */}
          <motion.div
            animate={
              isClear
                ? { y: [0, -34, 0], x: [0, 22, 0], rotate: [0, -10, 0] }
                : isCrash
                  ? { x: [0, 28, -14, 0], rotate: [0, 18, -14, 0] }
                  : { y: [0, -6, 0] }
            }
            transition={{ duration: isClear || isCrash ? 0.65 : 1.7, repeat: isClear || isCrash ? 0 : Infinity }}
            className="absolute left-6 top-1/2 z-10 -translate-y-1/2"
          >
            <div className="relative flex items-center">
              {/* Thruster flame */}
              <motion.div
                animate={{ scaleX: isClear ? [1.2, 2, 1.2] : [0.8, 1.3, 0.8] }}
                transition={{ duration: 0.25, repeat: Infinity }}
                className="mr-0.5 h-3.5 w-6 origin-right rounded-l-full bg-gradient-to-l from-amber-300 via-orange-500 to-transparent"
              />
              {/* Ship SVG + Hero Avatar */}
              <div className="relative flex h-12 w-16 items-center justify-center rounded-2xl border-2 border-cyan-300 bg-gradient-to-r from-sky-600 to-indigo-700 shadow-[0_0_18px_rgba(56,189,248,0.55)]">
                <span className="text-xl">{heroEmoji}</span>
                <span className="absolute -right-2.5 h-0 w-0 border-y-[10px] border-l-[12px] border-y-transparent border-l-cyan-300" />
              </div>
            </div>
          </motion.div>

          {/* Laser beam on CLEAR */}
          <AnimatePresence>
            {isClear && (
              <motion.div
                initial={{ width: 0, opacity: 1 }}
                animate={{ width: 120, opacity: [1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-none absolute left-24 top-1/2 z-10 h-2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-300 to-amber-300 shadow-[0_0_12px_#38bdf8]"
              />
            )}
          </AnimatePresence>

          {/* INCOMING METEOR OBSTACLE (RIGHT) */}
          <motion.div
            animate={
              isClear
                ? { x: [0, -18, 20], scale: [1, 1.35, 0], opacity: [1, 0.8, 0], rotate: [0, 90] }
                : isCrash
                  ? { x: [0, -95, -80], scale: [1, 1.25, 1], rotate: [0, -40, 0] }
                  : { x: [0, -10, 0], rotate: [0, 12, -12, 0] }
            }
            transition={{ duration: isClear || isCrash ? 0.6 : 2.2, repeat: isClear || isCrash ? 0 : Infinity }}
            className="absolute right-7 top-1/2 z-10 -translate-y-1/2 text-4xl drop-shadow-[0_0_10px_rgba(251,146,60,0.7)]"
          >
            {isCrash ? '💥' : '☄️'}
          </motion.div>
        </div>

        {/* Footer Progress */}
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-bold text-amber-200">
            <span>Tiến độ câu ({currentIdx + 1}/{totalQuestions})</span>
            <span>{pct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400"
              animate={{ width: `${pct}%` }}
            />
          </div>
          <div className="text-center text-[11px] text-slate-300">
            Đúng: Bắn vỡ thiên thạch • Chuỗi 3 câu +3 giây!
          </div>
        </div>
      </motion.div>
    );
  }

  // ==========================
  // 3. SURVIVAL TOWER — VERTICAL 6-FLOOR CLIMBER WITH TRAPS
  // ==========================
  if (mode === 'tower') {
    const floorCount = Math.min(6, Math.max(4, totalQuestions || 6));
    const currentFloor = Math.min(floorCount, currentIdx + 1);
    const floorsTopDown = Array.from({ length: floorCount }, (_, i) => floorCount - i);

    return (
      <motion.div
        animate={isCrash ? { x: [0, -9, 9, -6, 6, 0] } : { x: 0 }}
        transition={{ duration: 0.42 }}
        className="relative overflow-hidden rounded-3xl border-2 border-sky-400/85 bg-gradient-to-b from-[#0A192F] via-[#10253B] to-[#171E32] p-4 text-white shadow-xl"
      >
        <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-extrabold">
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-2.5 py-1 text-white shadow">
            🏰 THÁP {floorCount} TẦNG
          </span>
          <div className="flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1">
            {[1, 2, 3].map((h) => (
              <Heart
                key={h}
                className={`h-3.5 w-3.5 ${h <= hearts ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`}
              />
            ))}
          </div>
        </div>

        {/* Status Toast inside Tower */}
        <AnimatePresence>
          {isClear && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-2 rounded-xl bg-emerald-400 px-3 py-1 text-center text-xs font-black text-slate-950"
            >
              NHẢY LÊN TẦNG AN TOÀN! ⬆️✨
            </motion.div>
          )}
          {isCrash && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mb-2 rounded-xl bg-rose-600 px-3 py-1 text-center text-xs font-black text-white"
            >
              🪨 DÍNH BẪY ĐÁ RƠI! (-1 ❤️)
            </motion.div>
          )}
          {isShieldBlock && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mb-2 rounded-xl bg-cyan-400 px-3 py-1 text-center text-xs font-black text-slate-950"
            >
              🛡️ KHIÊN BẢO VỆ ĐỠ ĐÁ RƠI!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Vertical Tower Floors (Top 6 -> Bottom 1) */}
        <div className="space-y-1.5">
          {floorsTopDown.map((floorNum) => {
            const passedFloor = floorNum < currentFloor;
            const isHere = floorNum === currentFloor;
            const isTop = floorNum === floorCount;
            return (
              <div
                key={floorNum}
                className={`relative flex h-11 items-center justify-between rounded-2xl border-2 px-3 transition ${
                  isHere
                    ? isCrash
                      ? 'border-rose-500 bg-rose-950/70'
                      : 'border-amber-400 bg-sky-500/25 shadow-[0_0_14px_rgba(56,189,248,0.35)]'
                    : passedFloor
                      ? 'border-emerald-400/60 bg-emerald-500/15'
                      : 'border-white/10 bg-slate-900/65'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-extrabold">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-lg text-[11px] ${
                      isHere
                        ? 'bg-amber-400 text-slate-950'
                        : passedFloor
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {passedFloor ? '✓' : floorNum}
                  </span>
                  <span className={isHere ? 'text-amber-300' : passedFloor ? 'text-emerald-200' : 'text-slate-400'}>
                    Tầng {floorNum} {isTop ? '• Đỉnh Tháp' : ''}
                  </span>
                </div>

                {/* Right side of each floor: Hero, Falling Rock, or Boss Key */}
                <div className="relative flex items-center gap-2">
                  {isHere && (
                    <motion.div
                      layoutId="vertical-tower-hero"
                      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                      className="relative flex items-center"
                    >
                      <motion.span
                        animate={
                          isClear
                            ? { y: [0, -14, 0], scale: [1, 1.18, 1] }
                            : isCrash
                              ? { rotate: [-15, 15, -10, 0] }
                              : { y: [0, -3, 0] }
                        }
                        transition={{ duration: isClear || isCrash ? 0.55 : 1.1, repeat: isClear || isCrash ? 0 : Infinity }}
                        className={`flex h-8 w-8 items-center justify-center rounded-xl text-base shadow-lg ${heroRing} ${
                          isShieldBlock ? 'ring-4 ring-cyan-400' : ''
                        }`}
                      >
                        {heroEmoji}
                      </motion.span>

                      {/* Falling rock trap on crash */}
                      <AnimatePresence>
                        {isCrash && (
                          <motion.span
                            initial={{ y: -26, opacity: 1, scale: 0.9 }}
                            animate={{ y: 2, opacity: 1, scale: 1.25 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="pointer-events-none absolute -top-2 right-0 text-xl"
                          >
                            🪨
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}
                  {!isHere && isTop && <span className="text-lg">🗝️</span>}
                  {!isHere && !isTop && !passedFloor && <span className="text-xs opacity-45">🪨</span>}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 text-center text-[11px] text-slate-300">
          Đúng: Nhảy lên tầng trên • Sai: Cạm bẫy đá rơi (-1 ❤️)
        </div>
      </motion.div>
    );
  }

  // ==========================
  // 4. ARENA / PRACTICE / STAGE 1 — RACING CAR OBSTACLE COURSE 2D STAGE
  // ==========================
  const pct = totalQuestions > 0 ? Math.min(100, Math.round(((currentIdx + 1) / totalQuestions) * 100)) : 0;

  return (
    <motion.div
      animate={isCrash ? { x: [0, -10, 10, -7, 7, 0] } : { x: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-3xl border-2 border-teal-500/85 bg-gradient-to-b from-[#082026] via-[#0E2934] to-[#111C2D] p-4 text-white shadow-xl"
    >
      {/* Top Header */}
      <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-extrabold">
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-500 px-2.5 py-1 text-slate-950 shadow">
          🏎️ {stageLabel || 'ĐƯỜNG ĐUA VƯỢT CHƯỚNG NGẠI'}
        </span>
        {liveCombo >= 2 ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2.5 py-0.5 text-white">
            <Flame className="h-3 w-3" /> Combo x{liveCombo}
          </span>
        ) : (
          <span className="text-amber-300">{pct}%</span>
        )}
      </div>

      {/* 2D ROAD & OBSTACLE SCENE */}
      <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-teal-300/25 bg-gradient-to-b from-[#0C1D36] via-[#133247] to-[#1B3A4B]">
        {/* Distant Moon & Twinkling Stars */}
        <div aria-hidden="true" className="pointer-events-none absolute right-5 top-4 h-7 w-7 rounded-full bg-amber-200/85 shadow-[0_0_20px_rgba(253,230,138,0.7)]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-8 top-6 h-1.5 w-1.5 rounded-full bg-white/80" />
        <div aria-hidden="true" className="pointer-events-none absolute left-28 top-10 h-1 w-1 rounded-full bg-teal-200/80" />
        <div aria-hidden="true" className="pointer-events-none absolute right-24 top-8 h-1.5 w-1.5 rounded-full bg-white/70" />

        {/* Subtle Mountains Silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 360 90"
          className="pointer-events-none absolute bottom-14 left-0 w-full opacity-35"
          preserveAspectRatio="none"
        >
          <path d="M0 90 L55 38 L115 90 Z" fill="#0F766E" />
          <path d="M85 90 L165 22 L245 90 Z" fill="#115E59" />
          <path d="M210 90 L290 42 L360 90 Z" fill="#0D9488" />
        </svg>

        {/* Action Banner Popup (CLEAR / CRASH) */}
        <AnimatePresence>
          {isClear && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="pointer-events-none absolute left-1/2 top-3 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-400 px-3 py-1 text-xs font-black text-slate-950 shadow-lg"
            >
              VƯỢT RÀO THÀNH CÔNG! ✨
            </motion.div>
          )}
          {isCrash && (
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1.12 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute left-1/2 top-3 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-rose-600 px-3 py-1 text-xs font-black text-white shadow-lg"
            >
              ĐỤNG CỘT RÀO CHẮN! 💥
            </motion.div>
          )}
        </AnimatePresence>

        {/* Asphalt Road Surface */}
        <div className="absolute bottom-0 left-0 right-0 h-16 border-t-2 border-teal-300/40 bg-slate-900">
          {/* Moving dashed road lines */}
          <motion.div
            animate={{ x: isCrash ? 0 : [0, -48] }}
            transition={{ duration: isClear ? 0.25 : 0.65, repeat: Infinity, ease: 'linear' }}
            className="mt-7 flex w-[140%] gap-6"
          >
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="h-1.5 w-6 shrink-0 rounded-full bg-amber-300/70" />
            ))}
          </motion.div>
        </div>

        {/* HERO RACING CAR (SVG + AVATAR) */}
        <motion.div
          animate={
            isClear
              ? { y: [0, -64, -64, 0], x: [0, 38, 72, 0], rotate: [0, -14, 8, 0] }
              : isCrash
                ? { x: [0, 52, 22, 34, 0], rotate: [0, 6, -12, 0] }
                : { y: [0, -2, 0] }
          }
          transition={{ duration: isClear ? 0.75 : isCrash ? 0.55 : 0.45, repeat: isClear || isCrash ? 0 : Infinity }}
          className="absolute bottom-8 left-6 z-20"
        >
          <div className="relative flex items-end">
            {/* Nitro Exhaust Flame when jumping / clearing */}
            <AnimatePresence>
              {isClear && (
                <motion.div
                  initial={{ scaleX: 0.4, opacity: 0 }}
                  animate={{ scaleX: [0.8, 1.8, 1], opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mb-3 -mr-1 h-4 w-9 origin-right rounded-l-full bg-gradient-to-l from-yellow-300 via-orange-500 to-transparent"
                />
              )}
            </AnimatePresence>

            {/* Car Body SVG */}
            <div className="relative">
              {/* Driver Avatar sticking out of cockpit */}
              <div
                className={`absolute -top-5 left-5 z-10 flex h-8 w-8 items-center justify-center rounded-full text-base shadow ${heroRing}`}
              >
                {heroEmoji}
              </div>

              <svg width="86" height="40" viewBox="0 0 86 40" fill="none" aria-label="Xe đua nhân vật">
                {/* Car chassis */}
                <path
                  d="M6 25 L14 13 L48 11 L66 19 L80 21 C83 22 84 25 83 28 L80 31 L8 31 C5 31 4 28 6 25 Z"
                  fill="url(#carBody)"
                  stroke="#5EEAD4"
                  strokeWidth="2"
                />
                {/* Windshield */}
                <path d="M44 13 L61 20 L44 20 Z" fill="#E0F2FE" fillOpacity="0.85" />
                {/* Headlight */}
                <ellipse cx="80" cy="24" rx="3" ry="2.2" fill="#FDE047" />
                {/* Rear Wheel */}
                <circle cx="22" cy="31" r="7.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2.5" />
                <circle cx="22" cy="31" r="2.5" fill="#2DD4BF" />
                {/* Front Wheel */}
                <circle cx="65" cy="31" r="7.5" fill="#0F172A" stroke="#F8FAFC" strokeWidth="2.5" />
                <circle cx="65" cy="31" r="2.5" fill="#2DD4BF" />
                <defs>
                  <linearGradient id="carBody" x1="6" y1="11" x2="83" y2="31" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#0D9488" />
                    <stop offset="1" stopColor="#0284C7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </motion.div>

        {/* OBSTACLE BARRIER / COLUMN ON ROAD */}
        <motion.div
          animate={
            isClear
              ? { x: [0, -145], opacity: [1, 1, 0] }
              : isCrash
                ? { rotate: [0, 22, -16, 10, 0], x: [0, 8, -4, 0] }
                : { x: 0 }
          }
          transition={{ duration: isClear ? 0.72 : 0.45 }}
          className="absolute bottom-9 right-14 z-10 origin-bottom"
        >
          {/* Yellow-Black Warning Post / Barrier SVG */}
          <div className="relative flex flex-col items-center">
            <AnimatePresence>
              {isCrash && (
                <motion.span
                  initial={{ scale: 0.4, opacity: 1 }}
                  animate={{ scale: 1.6, opacity: [1, 1, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="pointer-events-none absolute -left-5 -top-5 text-3xl"
                >
                  💥
                </motion.span>
              )}
            </AnimatePresence>
            <svg width="34" height="46" viewBox="0 0 34 46" fill="none" aria-label="Cột chướng ngại vật">
              <rect x="6" y="4" width="22" height="36" rx="4" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2" />
              <path d="M7 13 L27 7 M7 23 L27 17 M7 33 L27 27" stroke="#0F172A" strokeWidth="4" />
              <rect x="2" y="38" width="30" height="6" rx="2" fill="#475569" />
            </svg>
          </div>
        </motion.div>

        {/* Distant Finish Flag */}
        <span aria-hidden="true" className="pointer-events-none absolute bottom-12 right-2.5 text-xl opacity-85">
          🏁
        </span>
      </div>

      {/* Bottom Road Progress Bar */}
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-teal-200">
          <span className="inline-flex items-center gap-1 truncate">
            <Shield className="h-3.5 w-3.5 text-amber-300" /> {heroName} ({currentIdx + 1}/{totalQuestions})
          </span>
          <span className="text-amber-300">{pct}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-amber-400"
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          />
        </div>
        <div className="text-center text-[11px] text-slate-300">
          Đúng: Bật Nitro nhảy vượt rào chắn • Sai: Đụng cột 🚧💥
        </div>
      </div>
    </motion.div>
  );
}
