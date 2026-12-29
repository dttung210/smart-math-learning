import { useEffect, useState } from 'react';
import { Loader2, Trophy } from 'lucide-react';
import { getPublicLeaderboard, type PublicLeaderboardEntry } from '@/lib/api';
import { getSupercarImageSrc } from '@/lib/wardrobeStudioAssets';
import { getWardrobeItem } from '@/lib/wardrobeCatalog';
import AnimeHero2DRig from '@/components/avatar/AnimeHero2DRig';
import { cn } from '@/lib/utils';

const SCOPE_TABS = [
  { grade: 0, label: '🏫 Toàn Trường' },
  { grade: 6, label: 'Toán 6' },
  { grade: 7, label: 'Toán 7' },
  { grade: 8, label: 'Toán 8' },
  { grade: 9, label: 'Toán 9' },
] as const;

export function HomeLeaderboardSection({ onOpenArena }: { onOpenArena?: () => void }) {
  const [grade, setGrade] = useState<number>(0);
  const [rows, setRows] = useState<PublicLeaderboardEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getPublicLeaderboard(grade)
      .then((res) => {
        if (!active) return;
        setRows((res.leaderboard || []).slice(0, 10));
      })
      .catch(() => {
        if (active) setRows([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [grade]);

  return (
    <section
      id="home-leaderboard"
      aria-label="Bảng Xếp Hạng Học Sinh"
      className="teal-glass-card overflow-hidden rounded-3xl border-2 border-[#C89B3C]/55 p-5 shadow-lg sm:p-6"
    >
      <div className="flex flex-col gap-3 border-b border-[#C89B3C]/35 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B1E2B] to-[#C89B3C] text-white shadow-md">
            <Trophy className="h-5 w-5" />
          </span>
          <div>
            <div className="text-[11px] font-black uppercase tracking-wider text-[#8B1E2B] dark:text-amber-300">
              Vinh Danh Học Viện Toán Thầy Tùng
            </div>
            <h2 className="font-display text-xl font-black text-foreground sm:text-2xl">
              🏆 Bảng Xếp Hạng Học Sinh {grade === 0 ? 'Toàn Trường' : `Khối Toán ${grade}`}
            </h2>
          </div>
        </div>

        {onOpenArena && (
          <button
            type="button"
            onClick={onOpenArena}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B1E2B] to-[#C89B3C] px-4 py-2 text-xs font-black text-white shadow-md transition hover:brightness-110"
          >
            ⚔️ Vào Đấu Trường đua Top →
          </button>
        )}
      </div>

      {/* 5-Mode Clear Filter Pills */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {SCOPE_TABS.map((tab) => {
          const active = grade === tab.grade;
          return (
            <button
              key={tab.grade}
              type="button"
              onClick={() => setGrade(tab.grade)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-extrabold transition-all duration-200',
                active
                  ? 'border-[#C89B3C] bg-[#8B1E2B] text-white shadow-md scale-[1.02]'
                  : 'border-[#C89B3C]/40 bg-white/80 text-slate-800 hover:border-[#8B1E2B]/60 dark:bg-slate-900/70 dark:text-slate-200'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Leaderboard List */}
      <div className="mt-4">
        {loading ? (
          <div className="flex items-center justify-center py-10 text-xs font-bold text-muted-foreground">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#8B1E2B]" /> Đang tải Bảng Xếp Hạng...
          </div>
        ) : rows.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#C89B3C]/45 bg-[#FAF6EE]/70 py-8 text-center text-xs font-bold text-muted-foreground dark:bg-slate-900/50">
            Chưa có học sinh nào ghi danh ở {grade === 0 ? 'Toàn Trường' : `Khối Toán ${grade}`}. Hãy vào Đấu trường để lên Top 1!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            {rows.map((row) => {
              const carSrc = getSupercarImageSrc(row.wardrobe?.supercarId);
              const carMeta = row.wardrobe?.supercarId ? getWardrobeItem(row.wardrobe.supercarId) : null;
              const isTop3 = row.rank <= 3;
              const medal = row.rank === 1 ? '🥇' : row.rank === 2 ? '🥈' : row.rank === 3 ? '🥉' : `#${row.rank}`;
              return (
                <div
                  key={row.user_id}
                  className={cn(
                    'flex items-center justify-between gap-3 rounded-2xl border p-3 transition hover:-translate-y-0.5',
                    row.rank === 1
                      ? 'border-amber-400 bg-gradient-to-r from-amber-50 via-[#FFFDF9] to-rose-50/60 shadow-sm dark:from-amber-950/40 dark:via-slate-900 dark:to-rose-950/30'
                      : row.rank === 2
                        ? 'border-sky-300 bg-gradient-to-r from-sky-50/70 to-[#FFFDF9] dark:from-sky-950/35 dark:to-slate-900'
                        : row.rank === 3
                          ? 'border-orange-300 bg-gradient-to-r from-orange-50/70 to-[#FFFDF9] dark:from-orange-950/35 dark:to-slate-900'
                          : 'border-[#C89B3C]/30 bg-white/90 dark:border-slate-700 dark:bg-slate-900/75'
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black',
                        isTop3
                          ? 'bg-gradient-to-br from-[#8B1E2B] to-[#C89B3C] text-base text-white shadow'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      )}
                    >
                      {medal}
                    </span>

                    {/* Avatar Frame + 2D Anime Supercar Parked Right Next to Avatar */}
                    <div className="flex shrink-0 items-end gap-1.5">
                      <div className="relative flex h-12 w-12 items-end justify-center overflow-hidden rounded-xl border-2 border-[#C89B3C]/70 bg-[#0B1020]">
                        <AnimeHero2DRig
                          wardrobe={{
                            gender: row.wardrobe?.gender || 'boy',
                            genderLocked: true,
                            hatId: 'hat_none',
                            outfitId: row.wardrobe?.outfitId || 'outfit_boy_uniform',
                            weaponId: 'weapon_wood_sword',
                            wingId: row.wardrobe?.wingId || 'wing_none',
                            petId: row.wardrobe?.petId || 'pet_none',
                            supercarId: row.wardrobe?.supercarId || 'car_none',
                            auraId: row.wardrobe?.auraId || 'aura_none',
                            ownedItems: [],
                          }}
                          action="idle"
                          compact
                          className="h-11 w-10"
                        />
                      </div>
                      {carSrc && (
                        <div
                          title={carMeta?.name || 'Siêu Xe 2D Anime'}
                          className="flex h-11 w-20 items-center justify-center rounded-xl border border-amber-400/70 bg-gradient-to-b from-slate-900 to-slate-950 px-1 shadow-sm"
                        >
                          <img
                            src={carSrc}
                            alt={carMeta?.name || 'Siêu Xe'}
                            className="max-h-9 w-full object-contain drop-shadow-[0_2px_6px_rgba(251,191,36,0.55)]"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="truncate text-sm font-black text-foreground">{row.full_name}</div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                        <span className="font-mono">{row.code}</span>
                        {row.class_label && (
                          <span className="rounded bg-[#8B1E2B]/10 px-1.5 py-0.5 text-[10px] font-extrabold text-[#8B1E2B] dark:bg-amber-400/15 dark:text-amber-300">
                            {row.class_label}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="font-display text-sm font-black tabular-nums text-[#8B1E2B] dark:text-amber-300">
                      🏆 {row.ranked_score.toLocaleString('vi-VN')} đ
                    </div>
                    <div className="text-[11px] font-bold tabular-nums text-muted-foreground">
                      ⚡ {row.total_xp.toLocaleString('vi-VN')} XP • ⭐ {row.total_stars}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
