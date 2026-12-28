import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Box, Flame, Layers } from 'lucide-react';
import { renderStage1Bridge3D } from './game3d/stage1Bridge3D';
import { renderStage2Race3D } from './game3d/stage2Race3D';
import { renderStage3Tower3D } from './game3d/stage3Tower3D';
import { renderStage4Boss3D } from './game3d/stage4Boss3D';
import { drawSkillOverlays3D } from './game3d/fx3dHelpers';
import { RPG_HEROES } from './game3d/rpgHero';
import { useGraphicsMode } from './game3d/useGraphicsMode';
import type { SceneRenderState, Stage3DAction, Stage3DProps } from './game3d/types';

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
      // Crisp ascending chime + subtle harmonic shimmer scaled by combo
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
      // Low thud + short descending buzz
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
      // Bright victory fanfare arpeggio (C5 - E5 - G5 - C6)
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
      // Soft descending minor cadence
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

export function GameStage3DCanvas(props: Stage3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const propsRef = useRef<Stage3DProps>(props);
  const lastSeqRef = useRef<number>(props.eventSeq);
  const actionTypeRef = useRef<Stage3DAction>(props.lastEvent);
  const actionAgeRef = useRef<number>(props.eventSeq > 0 ? 0 : 99);
  const cameraZoomRef = useRef<number>(1);
  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pointerCurrentRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 360,
    height: 220,
    dpr: 1,
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(readInitialSoundPref);
  const soundEnabledRef = useRef<boolean>(soundEnabled);
  const { mode, toggleMode, webglSupported } = useGraphicsMode();
  const isWebGLActive = mode === '3d' && webglSupported;

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? '1' : '0');
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    propsRef.current = props;
    if (props.eventSeq !== lastSeqRef.current) {
      lastSeqRef.current = props.eventSeq;
      actionTypeRef.current = props.lastEvent;
      actionAgeRef.current = 0;
      if (soundEnabledRef.current && props.eventSeq > 0) {
        playGame3DSfx(props.lastEvent, props.combo);
      }
    }
  }, [props]);

  useEffect(() => {
    if (isWebGLActive) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(160, Math.round(rect.width));
      const height = Math.max(140, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { width, height, dpr };
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    updateCanvasSize();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateCanvasSize);
      ro.observe(container);
    }
    window.addEventListener('resize', updateCanvasSize);

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTargetRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerTargetRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 0;

    const renderFrame = (ts: number) => {
      const rawDt = (ts - lastTs) / 1000;
      lastTs = ts;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      elapsed += dt;
      actionAgeRef.current += dt;

      const { width, height, dpr } = sizeRef.current;
      const currentProps = propsRef.current;
      const actionType = actionTypeRef.current;
      const actionAge = actionAgeRef.current;

      // Smooth cinematic camera zoom (nudges to 1.045 on correct, 1.06 on victory, eases smoothly back to 1.0)
      let targetZoom = 1.0;
      if (actionType === 'correct' && actionAge < 0.35) {
        targetZoom = 1.045;
      } else if (actionType === 'victory' && actionAge < 1.15) {
        targetZoom = 1.06;
      }
      const zoomSpeed = targetZoom > cameraZoomRef.current ? 14 : 4.2;
      cameraZoomRef.current += (targetZoom - cameraZoomRef.current) * (1 - Math.exp(-dt * zoomSpeed));
      const cameraZoom = cameraZoomRef.current;

      // Smooth desktop pointer parallax + subtle organic 3D breathing sway
      const parallaxLerp = 1 - Math.exp(-dt * 5.5);
      pointerCurrentRef.current.x +=
        (pointerTargetRef.current.x - pointerCurrentRef.current.x) * parallaxLerp;
      pointerCurrentRef.current.y +=
        (pointerTargetRef.current.y - pointerCurrentRef.current.y) * parallaxLerp;
      const parallaxX = pointerCurrentRef.current.x * 0.85 + Math.sin(elapsed * 0.7) * 0.16;
      const parallaxY = pointerCurrentRef.current.y * 0.85 + Math.cos(elapsed * 0.55) * 0.14;

      // Smooth camera shake on wrong action (decays smoothly to 0 over 0.45s)
      let shakeX = 0;
      let shakeY = 0;
      if (actionType === 'wrong' && actionAge < 0.45) {
        const decay = 1 - actionAge / 0.45;
        const amplitude = 8.5 * decay * decay;
        shakeX = Math.sin(actionAge * 72) * amplitude;
        shakeY = Math.cos(actionAge * 58) * amplitude * 0.65;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const renderState: SceneRenderState = {
        ctx,
        width,
        height,
        time: elapsed,
        dt,
        props: currentProps,
        actionAge,
        actionType,
        shakeX,
        shakeY,
        cameraZoom,
        parallaxX,
        parallaxY,
      };

      ctx.save();
      if (Math.abs(cameraZoom - 1) > 0.0004) {
        ctx.translate(width / 2, height / 2);
        ctx.scale(cameraZoom, cameraZoom);
        ctx.translate(-width / 2, -height / 2);
      }
      if (currentProps.stageNum === 1) {
        renderStage1Bridge3D(renderState);
      } else if (currentProps.stageNum === 2) {
        renderStage2Race3D(renderState);
      } else if (currentProps.stageNum === 3) {
        renderStage3Tower3D(renderState);
      } else {
        renderStage4Boss3D(renderState);
      }
      ctx.restore();

      // Tactical skill overlays (Shield / Freeze / x2) rendered crisply on top of all 4 3D stages
      drawSkillOverlays3D(ctx, width, height, elapsed, currentProps);

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateCanvasSize);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      if (ro) ro.disconnect();
    };
  }, [isWebGLActive]);

  const stageMeta = STAGE_3D_LABELS[props.stageNum];
  const hero = RPG_HEROES[props.heroClass || 'knight'];
  const tier = props.tier || 1;

  return (
    <div
      ref={containerRef}
      data-testid="game-stage-3d-canvas"
      className="relative h-[170px] w-full overflow-hidden rounded-3xl border-2 border-slate-700/80 bg-[#070B19] shadow-xl sm:h-[235px]"
    >
      {isWebGLActive ? (
        <Suspense
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-[#070B19] text-xs font-bold text-teal-200">
              Đang tải Sân Khấu 3D WebGL...
            </div>
          }
        >
          <KnightArenaStageWebGL {...props} />
        </Suspense>
      ) : (
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label={`Sân khấu 3D ${stageMeta.name}`}
        />
      )}

      {/* Top-right HUD: Hero Badge + 3D WebGL <-> 2D Toggle + Sound Toggle */}
      <div className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1.5">
        <span className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-white/20 bg-slate-950/75 px-2.5 py-1 text-[11px] font-extrabold text-teal-100 backdrop-blur-md">
          {hero.icon} {hero.shortName}
        </span>
        <button
          type="button"
          onClick={toggleMode}
          disabled={!webglSupported && mode === '2d'}
          title={
            !webglSupported
              ? 'Thiết bị không hỗ trợ WebGL — đang dùng 2D mượt'
              : isWebGLActive
                ? 'Đang chạy: 3D WebGL (bấm để chuyển sang 2D Mượt)'
                : 'Đang chạy: 2D Mượt (bấm để chuyển sang 3D WebGL)'
          }
          className="inline-flex h-8 items-center gap-1 rounded-xl border border-teal-400/45 bg-gradient-to-r from-[#0F766E]/90 to-[#0891B2]/90 px-2.5 text-[11px] font-extrabold text-white shadow-sm backdrop-blur-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isWebGLActive ? <Layers className="h-3.5 w-3.5" /> : <Box className="h-3.5 w-3.5" />}
          <span>{isWebGLActive ? '3D WebGL ↔ 2D' : '2D ↔ 3D'}</span>
        </button>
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
