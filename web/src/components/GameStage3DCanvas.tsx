import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Flame } from 'lucide-react';
import { RPG_HEROES } from './game3d/rpgHero';
import type { Stage3DAction, Stage3DProps } from './game3d/types';
import type { StudentWardrobeState } from '@/lib/wardrobeCatalog';

export interface GameStage3DCanvasProps extends Stage3DProps {
  wardrobe?: StudentWardrobeState | null;
  gradeNum?: number;
  studentName?: string;
}

const KnightArenaStageWebGL = lazy(() => import('./game3d/KnightArenaStageWebGL'));

const SOUND_STORAGE_KEY = 'sml_game3d_sound';

const STAGE_3D_LABELS: Record<1 | 2 | 3 | 4, { name: string; accent: string }> = {
  1: { name: '🌉 Cầu Pha Lê Tri Thức', accent: 'from-teal-500/90 to-cyan-600/90' },
  2: { name: '⚡ Hành Lang Chớp Nhoáng', accent: 'from-amber-500/90 to-orange-600/90' },
  3: { name: '🗼 Tháp Ánh Sáng Thử Thách', accent: 'from-violet-500/90 to-indigo-600/90' },
  4: { name: '⚔️ Đấu Trường Trùm Cuối', accent: 'from-rose-600/90 to-orange-600/90' },
};

const TIER_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Cấp 1',
  2: '⚡ Cấp 2',
  3: '🔥 Cấp 3',
};

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!sharedAudioCtx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      sharedAudioCtx = new Ctor();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function playGame3DSfx(action: Stage3DAction, combo: number): void {
  if (action === 'idle') return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    if (action === 'correct') {
      const pitchBoost = Math.min(combo, 6) * 28;
      const freqs = [523.25 + pitchBoost, 659.25 + pitchBoost, 783.99 + pitchBoost];
      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 2 ? 'sine' : 'triangle';
        const start = now + idx * 0.055;
        osc.frequency.setValueAtTime(freq, start);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.04, start + 0.14);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.24);
      });
      return;
    }

    if (action === 'wrong') {
      const thudOsc = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thudOsc.type = 'sine';
      thudOsc.frequency.setValueAtTime(150, now);
      thudOsc.frequency.exponentialRampToValueAtTime(52, now + 0.2);
      thudGain.gain.setValueAtTime(0.0001, now);
      thudGain.gain.linearRampToValueAtTime(0.16, now + 0.012);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      thudOsc.connect(thudGain);
      thudGain.connect(ctx.destination);
      thudOsc.start(now);
      thudOsc.stop(now + 0.24);

      const buzzOsc = ctx.createOscillator();
      const buzzGain = ctx.createGain();
      buzzOsc.type = 'sawtooth';
      buzzOsc.frequency.setValueAtTime(195, now + 0.02);
      buzzOsc.frequency.linearRampToValueAtTime(118, now + 0.24);
      buzzGain.gain.setValueAtTime(0.0001, now + 0.02);
      buzzGain.gain.linearRampToValueAtTime(0.06, now + 0.04);
      buzzGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      buzzOsc.connect(buzzGain);
      buzzGain.connect(ctx.destination);
      buzzOsc.start(now + 0.02);
      buzzOsc.stop(now + 0.28);
      return;
    }

    if (action === 'victory') {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === notes.length - 1 ? 'triangle' : 'sine';
        const start = now + idx * 0.09;
        const dur = idx === notes.length - 1 ? 0.55 : 0.24;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.13, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      });
      return;
    }

    if (action === 'defeat') {
      const notes = [392.0, 349.23, 311.13, 261.63];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const start = now + idx * 0.11;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.09, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.28);
      });
    }
  } catch {
    // Gracefully ignore audio errors when blocked by browser autoplay policy
  }
}

function readInitialSoundPref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === '0' || raw === 'false' || raw === 'off') return false;
    return true;
  } catch {
    return true;
  }
}

export function GameStage3DCanvas(props: GameStage3DCanvasProps) {
  const lastSeqRef = useRef<number>(props.eventSeq);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(readInitialSoundPref);
  const soundEnabledRef = useRef<boolean>(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? '1' : '0');
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (props.eventSeq !== lastSeqRef.current) {
      lastSeqRef.current = props.eventSeq;
      if (soundEnabledRef.current && props.eventSeq > 0) {
        playGame3DSfx(props.lastEvent, props.combo);
      }
    }
  }, [props.eventSeq, props.lastEvent, props.combo]);

  const stageMeta = STAGE_3D_LABELS[props.stageNum];
  const hero = RPG_HEROES[props.heroClass || 'knight'];
  const tier = props.tier || 1;

  return (
    <div
      data-testid="game-stage-3d-canvas"
      className="relative h-[235px] w-full overflow-hidden rounded-3xl border-2 border-slate-700/80 bg-[#070B19] shadow-xl sm:h-[260px] lg:h-[275px]"
    >
      <Suspense
        fallback={
          <div className="flex h-full w-full items-center justify-center bg-[#070B19] text-xs font-bold text-teal-200">
            Đang tải Sân Khấu 3D Game Studio...
          </div>
        }
      >
        <KnightArenaStageWebGL {...props} />
      </Suspense>

      {/* Top-right HUD: Hero Badge + Sound Toggle */}
      <div className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1.5">
        <span className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-white/20 bg-slate-950/75 px-2.5 py-1 text-[11px] font-extrabold text-teal-100 backdrop-blur-md">
          {hero.icon} {hero.shortName}
        </span>
        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          aria-label={soundEnabled ? 'Tắt âm thanh hiệu ứng 3D' : 'Bật âm thanh hiệu ứng 3D'}
          title={soundEnabled ? 'Âm thanh đang BẬT (bấm để tắt)' : 'Âm thanh đang TẮT (bấm để bật)'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-slate-950/75 text-sm text-white backdrop-blur-md transition hover:scale-105 hover:bg-slate-900/90 active:scale-95"
        >
          <span aria-hidden="true">{soundEnabled ? '🔊' : '🔇'}</span>
        </button>
      </div>

      {/* Compact Bottom Status Overlay Badge */}
      <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 z-10 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-xl bg-gradient-to-r px-2.5 py-1 text-[11px] font-extrabold text-white shadow-md backdrop-blur-md ${stageMeta.accent}`}
          >
            {hero.icon} {hero.shortName} • {stageMeta.name}
          </span>
          <span className="inline-flex items-center rounded-xl border border-white/20 bg-slate-950/75 px-2 py-1 text-[11px] font-bold text-slate-100 backdrop-blur-md">
            {TIER_LABELS[tier]}
          </span>
        </div>

        {props.combo >= 3 && (
          <span className="inline-flex items-center gap-1 rounded-xl border border-amber-300/60 bg-gradient-to-r from-orange-500 to-amber-500 px-2.5 py-1 text-[11px] font-black text-slate-950 shadow-lg">
            <Flame className="h-3.5 w-3.5 fill-rose-600 text-rose-700" />
            Combo x{props.combo}
          </span>
        )}
      </div>
    </div>
  );
}
