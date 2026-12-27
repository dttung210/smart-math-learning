import { memo, useEffect, useRef, useState } from 'react';
import { PlayCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface YTPlayerInstance {
  destroy: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState?: () => number;
}

interface YTPlayerEvent {
  data: number;
  target: YTPlayerInstance;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      width: string;
      height: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: YTPlayerEvent) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytIframeApiPromise: Promise<YTNamespace | null> | null = null;

export function loadYouTubeIframeApi(): Promise<YTNamespace | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (ytIframeApiPromise) return ytIframeApiPromise;

  ytIframeApiPromise = new Promise<YTNamespace | null>((resolve) => {
    let settled = false;
    const finish = (yt: YTNamespace | null) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeoutId);
      if (!yt) ytIframeApiPromise = null;
      resolve(yt);
    };

    const timeoutId = window.setTimeout(() => {
      finish(window.YT && typeof window.YT.Player === 'function' ? window.YT : null);
    }, 6000);

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try {
        prevReady?.();
      } catch {
        // ignore previous callback error
      }
      finish(window.YT && typeof window.YT.Player === 'function' ? window.YT : null);
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => finish(null);
      document.head.appendChild(script);
    } else if (window.YT && typeof window.YT.Player === 'function') {
      finish(window.YT);
    }
  });

  return ytIframeApiPromise;
}

export function VideoWatchProgressPill({
  isWatched,
  isYouTube,
  ytFallback,
  watchPct,
}: {
  isWatched: boolean;
  isYouTube: boolean;
  ytFallback: boolean;
  watchPct: number;
}) {
  if (isWatched) {
    return (
      <span
        data-testid="video-auto-status-pill"
        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/75 bg-emerald-500/15 px-3 py-1 text-xs font-extrabold text-emerald-800 dark:border-emerald-600/70 dark:bg-emerald-500/20 dark:text-emerald-200"
      >
        ✓ Đã hoàn thành 100%
      </span>
    );
  }
  if (isYouTube && !ytFallback) {
    return (
      <span
        data-testid="video-auto-status-pill"
        className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/80 bg-sky-500/10 px-3 py-1 text-xs font-extrabold tabular-nums text-sky-800 dark:border-cyan-500/40 dark:bg-cyan-500/15 dark:text-cyan-200"
      >
        🔄 Tự động đánh dấu khi xem hết ({watchPct}%)
      </span>
    );
  }
  return null;
}

export interface ClassroomVideoStageProps {
  videoId: string;
  videoTitle: string;
  youtubeId: string | null;
  embedUrl: string;
  isWatched: boolean;
  smoothMode: boolean;
  onAutoComplete: (videoId: string) => void;
  onFallbackIframeError?: () => void;
}

export const ClassroomVideoStage = memo(function ClassroomVideoStage({
  videoId,
  videoTitle,
  youtubeId,
  embedUrl,
  isWatched,
  smoothMode,
  onAutoComplete,
  onFallbackIframeError,
}: ClassroomVideoStageProps) {
  const [watchPct, setWatchPct] = useState(isWatched ? 100 : 0);
  const [ytFallback, setYtFallback] = useState(false);
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytPollRef = useRef<number | null>(null);
  const completedSetRef = useRef<Set<string>>(new Set());
  const onAutoCompleteRef = useRef(onAutoComplete);
  const onFallbackErrorRef = useRef(onFallbackIframeError);

  useEffect(() => {
    onAutoCompleteRef.current = onAutoComplete;
  }, [onAutoComplete]);

  useEffect(() => {
    onFallbackErrorRef.current = onFallbackIframeError;
  }, [onFallbackIframeError]);

  useEffect(() => {
    if (isWatched) {
      setWatchPct(100);
    }
  }, [isWatched]);

  useEffect(() => {
    const clearPoll = () => {
      if (ytPollRef.current !== null) {
        window.clearInterval(ytPollRef.current);
        ytPollRef.current = null;
      }
    };
    const destroyPlayer = () => {
      clearPoll();
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore destroy error on detached iframe
        }
        ytPlayerRef.current = null;
      }
      if (ytHostRef.current) {
        ytHostRef.current.innerHTML = '';
      }
    };

    setWatchPct(isWatched ? 100 : 0);
    setYtFallback(false);

    if (!youtubeId || !videoId) {
      destroyPlayer();
      return;
    }

    let alive = true;

    const triggerComplete = (id: string) => {
      if (completedSetRef.current.has(id)) return;
      completedSetRef.current.add(id);
      setWatchPct(100);
      onAutoCompleteRef.current(id);
    };

    loadYouTubeIframeApi().then((YT) => {
      if (!alive) return;
      if (!YT || !ytHostRef.current) {
        setYtFallback(true);
        onFallbackErrorRef.current?.();
        return;
      }

      destroyPlayer();
      const mountEl = document.createElement('div');
      mountEl.className = 'h-full w-full';
      ytHostRef.current.appendChild(mountEl);

      const checkPlaybackProgress = (player: YTPlayerInstance | null) => {
        if (!player) return;
        try {
          const cur = typeof player.getCurrentTime === 'function' ? player.getCurrentTime() : 0;
          const dur = typeof player.getDuration === 'function' ? player.getDuration() : 0;
          if (dur > 0) {
            const pct = Math.min(100, Math.max(0, Math.round((cur / dur) * 100)));
            setWatchPct((prev) => (pct > prev ? pct : prev));
            if (cur / dur >= 0.9) {
              clearPoll();
              triggerComplete(videoId);
            }
          }
        } catch {
          // ignore transient YT player read errors
        }
      };

      try {
        ytPlayerRef.current = new YT.Player(mountEl, {
          width: '100%',
          height: '100%',
          videoId: youtubeId,
          playerVars: {
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onStateChange: (event) => {
              if (!alive) return;
              const state = event.data;
              if (state === 0) {
                clearPoll();
                triggerComplete(videoId);
              } else if (state === 1) {
                clearPoll();
                checkPlaybackProgress(ytPlayerRef.current || event.target);
                ytPollRef.current = window.setInterval(() => {
                  checkPlaybackProgress(ytPlayerRef.current || event.target);
                }, 1000);
              } else {
                clearPoll();
              }
            },
            onError: () => {
              if (!alive) return;
              destroyPlayer();
              setYtFallback(true);
              onFallbackErrorRef.current?.();
            },
          },
        });
      } catch {
        destroyPlayer();
        setYtFallback(true);
        onFallbackErrorRef.current?.();
      }
    });

    return () => {
      alive = false;
      destroyPlayer();
    };
  }, [youtubeId, videoId]);

  const effectivePct = isWatched ? 100 : watchPct;

  return (
    <div className={cn('w-full', smoothMode && 'shadow-none')}>
      <div className="video-stage-isolated relative aspect-video w-full bg-slate-950">
        {videoId ? (
          youtubeId && !ytFallback ? (
            <div
              ref={ytHostRef}
              data-testid="youtube-player-host"
              aria-label={videoTitle}
              className="h-full w-full"
            />
          ) : (
            <iframe
              src={embedUrl}
              title={videoTitle}
              loading="eager"
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              onError={() => onFallbackErrorRef.current?.()}
            />
          )
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <PlayCircle className="mb-2 h-12 w-12 text-teal-300" />
            <p className="text-sm">Chọn một video ở danh mục bên cạnh để bắt đầu học.</p>
          </div>
        )}
      </div>

      {/* Compact bottom progress bar & status pill (isolated from parent re-renders) */}
      {videoId && (isWatched || (Boolean(youtubeId) && !ytFallback)) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50/90 px-4 py-2 dark:border-slate-800 dark:bg-slate-900/90">
          <div className="h-1.5 min-w-[120px] flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className={cn(
                'h-full rounded-full transition-[width] duration-300',
                isWatched ? 'bg-emerald-500' : 'bg-gradient-to-r from-sky-500 to-cyan-500'
              )}
              style={{ width: `${effectivePct}%` }}
            />
          </div>
          <VideoWatchProgressPill
            isWatched={isWatched}
            isYouTube={Boolean(youtubeId)}
            ytFallback={ytFallback}
            watchPct={effectivePct}
          />
        </div>
      )}
    </div>
  );
});
