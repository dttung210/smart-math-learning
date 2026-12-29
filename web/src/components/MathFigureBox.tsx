import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

export type MathDiagramType =
  | 'right_triangle'
  | 'isosceles_triangle'
  | 'parallel_angles'
  | 'rectangle'
  | 'quadrilateral'
  | 'circle_tangent'
  | 'thales_similar'
  | 'parabola_line'
  | 'solid_3d'
  | 'bar_chart';

export interface MathDiagramSpec {
  type: MathDiagramType;
  caption?: string;
  labelA?: string;
  labelB?: string;
  labelC?: string;
}

function renderDiagramSvg(spec: MathDiagramSpec) {
  const strokeMain = '#0F172A';
  const strokeAccent = '#8B1E2B';
  const strokeBlue = '#1D4ED8';
  const fillSoft = '#FEF3C7';

  switch (spec.type) {
    case 'right_triangle':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full">
          <polygon points="60,165 60,35 255,165" fill="#EFF6FF" fillOpacity="0.65" stroke={strokeMain} strokeWidth="2.4" strokeLinejoin="round" />
          {/* Right angle square at A */}
          <polyline points="60,147 78,147 78,165" fill="none" stroke={strokeAccent} strokeWidth="2" />
          {/* Midsegment / altitude optional hint */}
          <line x1="60" y1="100" x2="157" y2="100" stroke={strokeBlue} strokeWidth="1.6" strokeDasharray="5 4" />
          <circle cx="60" cy="165" r="3" fill={strokeMain} />
          <circle cx="60" cy="35" r="3" fill={strokeMain} />
          <circle cx="255" cy="165" r="3" fill={strokeMain} />
          <text x="42" y="172" fontSize="14" fontWeight="800" fill={strokeMain}>A</text>
          <text x="42" y="34" fontSize="14" fontWeight="800" fill={strokeMain}>B</text>
          <text x="262" y="172" fontSize="14" fontWeight="800" fill={strokeMain}>C</text>
          {spec.labelA && <text x="16" y="106" fontSize="12" fontWeight="700" fill={strokeBlue}>{spec.labelA}</text>}
          {spec.labelB && <text x="142" y="185" fontSize="12" fontWeight="700" fill={strokeBlue}>{spec.labelB}</text>}
          {spec.labelC && <text x="166" y="92" fontSize="12" fontWeight="700" fill={strokeAccent}>{spec.labelC}</text>}
        </svg>
      );

    case 'isosceles_triangle':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full">
          <polygon points="160,26 65,168 255,168" fill="#FFFBEB" fillOpacity="0.7" stroke={strokeMain} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="160" y1="26" x2="160" y2="168" stroke={strokeBlue} strokeWidth="1.6" strokeDasharray="5 4" />
          <polyline points="160,154 174,154 174,168" fill="none" stroke={strokeAccent} strokeWidth="1.8" />
          {/* Equal side tick marks */}
          <line x1="106" y1="92" x2="118" y2="100" stroke={strokeAccent} strokeWidth="2.2" />
          <line x1="214" y1="92" x2="202" y2="100" stroke={strokeAccent} strokeWidth="2.2" />
          <text x="155" y="19" fontSize="14" fontWeight="800" fill={strokeMain}>A</text>
          <text x="48" y="174" fontSize="14" fontWeight="800" fill={strokeMain}>B</text>
          <text x="262" y="174" fontSize="14" fontWeight="800" fill={strokeMain}>C</text>
          <text x="155" y="186" fontSize="13" fontWeight="700" fill={strokeBlue}>H</text>
        </svg>
      );

    case 'parallel_angles':
      return (
        <svg viewBox="0 0 320 190" className="h-full w-full">
          <line x1="28" y1="58" x2="292" y2="58" stroke={strokeMain} strokeWidth="2.4" />
          <line x1="28" y1="136" x2="292" y2="136" stroke={strokeMain} strokeWidth="2.4" />
          <line x1="104" y1="16" x2="220" y2="176" stroke={strokeBlue} strokeWidth="2.2" />
          {/* Angle arcs */}
          <path d="M135 58 A22 22 0 0 1 148 76" fill="none" stroke={strokeAccent} strokeWidth="2.2" />
          <path d="M191 136 A22 22 0 0 0 178 118" fill="none" stroke={strokeAccent} strokeWidth="2.2" />
          <text x="296" y="62" fontSize="13" fontWeight="800" fill={strokeMain}>a</text>
          <text x="296" y="140" fontSize="13" fontWeight="800" fill={strokeMain}>b</text>
          <text x="92" y="24" fontSize="13" fontWeight="800" fill={strokeBlue}>c</text>
          <text x="118" y="50" fontSize="13" fontWeight="800" fill={strokeMain}>A</text>
          <text x="198" y="154" fontSize="13" fontWeight="800" fill={strokeMain}>B</text>
          <text x="148" y="76" fontSize="11" fontWeight="700" fill={strokeAccent}>{spec.labelA || 'α'}</text>
          <text x="160" y="128" fontSize="11" fontWeight="700" fill={strokeAccent}>{spec.labelB || 'β'}</text>
        </svg>
      );

    case 'rectangle':
      return (
        <svg viewBox="0 0 320 190" className="h-full w-full">
          <rect x="65" y="40" width="190" height="110" fill={fillSoft} fillOpacity="0.55" stroke={strokeMain} strokeWidth="2.4" />
          <line x1="65" y1="40" x2="255" y2="150" stroke={strokeBlue} strokeWidth="1.5" strokeDasharray="5 4" />
          <polyline points="65,54 79,54 79,40" fill="none" stroke={strokeAccent} strokeWidth="1.8" />
          <polyline points="241,150 241,136 255,136" fill="none" stroke={strokeAccent} strokeWidth="1.8" />
          <text x="48" y="42" fontSize="14" fontWeight="800" fill={strokeMain}>A</text>
          <text x="262" y="42" fontSize="14" fontWeight="800" fill={strokeMain}>B</text>
          <text x="262" y="158" fontSize="14" fontWeight="800" fill={strokeMain}>C</text>
          <text x="48" y="158" fontSize="14" fontWeight="800" fill={strokeMain}>D</text>
          {spec.labelA && <text x="144" y="32" fontSize="12" fontWeight="700" fill={strokeBlue}>{spec.labelA}</text>}
          {spec.labelB && <text x="264" y="100" fontSize="12" fontWeight="700" fill={strokeBlue}>{spec.labelB}</text>}
        </svg>
      );

    case 'quadrilateral':
      return (
        <svg viewBox="0 0 320 190" className="h-full w-full">
          <polygon points="88,42 252,42 222,152 58,152" fill="#ECFDF5" fillOpacity="0.7" stroke={strokeMain} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="88" y1="42" x2="222" y2="152" stroke={strokeBlue} strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="252" y1="42" x2="58" y2="152" stroke={strokeBlue} strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="155" cy="97" r="3" fill={strokeAccent} />
          <text x="72" y="38" fontSize="14" fontWeight="800" fill={strokeMain}>A</text>
          <text x="258" y="38" fontSize="14" fontWeight="800" fill={strokeMain}>B</text>
          <text x="228" y="162" fontSize="14" fontWeight="800" fill={strokeMain}>C</text>
          <text x="42" y="162" fontSize="14" fontWeight="800" fill={strokeMain}>D</text>
          <text x="152" y="88" fontSize="12" fontWeight="800" fill={strokeAccent}>O</text>
        </svg>
      );

    case 'circle_tangent':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full">
          <circle cx="115" cy="100" r="64" fill="#EFF6FF" fillOpacity="0.55" stroke={strokeMain} strokeWidth="2.4" />
          {/* External point M & Tangents MA, MB */}
          <line x1="268" y1="100" x2="147" y2="44" stroke={strokeAccent} strokeWidth="2.2" />
          <line x1="268" y1="100" x2="147" y2="156" stroke={strokeAccent} strokeWidth="2.2" />
          <line x1="115" y1="100" x2="268" y2="100" stroke={strokeBlue} strokeWidth="1.8" />
          <line x1="115" y1="100" x2="147" y2="44" stroke={strokeMain} strokeWidth="1.8" />
          <line x1="147" y1="44" x2="147" y2="156" stroke={strokeBlue} strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="115" cy="100" r="3.2" fill={strokeMain} />
          <circle cx="268" cy="100" r="3.2" fill={strokeAccent} />
          <circle cx="147" cy="44" r="3" fill={strokeMain} />
          <circle cx="147" cy="156" r="3" fill={strokeMain} />
          <text x="98" y="106" fontSize="14" fontWeight="800" fill={strokeMain}>O</text>
          <text x="275" y="105" fontSize="14" fontWeight="800" fill={strokeAccent}>M</text>
          <text x="144" y="34" fontSize="14" fontWeight="800" fill={strokeMain}>A</text>
          <text x="144" y="176" fontSize="14" fontWeight="800" fill={strokeMain}>B</text>
          <text x="152" y="95" fontSize="12" fontWeight="700" fill={strokeBlue}>H</text>
          <text x="115" y="72" fontSize="11" fontWeight="700" fill={strokeBlue}>{spec.labelA || 'R'}</text>
        </svg>
      );

    case 'thales_similar':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full">
          <polygon points="150,24 55,168 265,168" fill="#FEF3C7" fillOpacity="0.45" stroke={strokeMain} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="103" y1="95" x2="207" y2="95" stroke={strokeAccent} strokeWidth="2.4" />
          <circle cx="103" cy="95" r="3" fill={strokeAccent} />
          <circle cx="207" cy="95" r="3" fill={strokeAccent} />
          <text x="146" y="18" fontSize="14" fontWeight="800" fill={strokeMain}>A</text>
          <text x="38" y="174" fontSize="14" fontWeight="800" fill={strokeMain}>B</text>
          <text x="271" y="174" fontSize="14" fontWeight="800" fill={strokeMain}>C</text>
          <text x="82" y="97" fontSize="13" fontWeight="800" fill={strokeAccent}>M</text>
          <text x="215" y="97" fontSize="13" fontWeight="800" fill={strokeAccent}>N</text>
          <text x="128" y="186" fontSize="11" fontWeight="700" fill={strokeBlue}>MN // BC</text>
        </svg>
      );

    case 'parabola_line':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full">
          {/* Grid */}
          {[40, 80, 120, 160, 200, 240, 280].map((x) => (
            <line key={`gx-${x}`} x1={x} y1="12" x2={x} y2="188" stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {[35, 70, 105, 140, 175].map((y) => (
            <line key={`gy-${y}`} x1="20" y1={y} x2="300" y2={y} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {/* Axes Oxy */}
          <line x1="24" y1="140" x2="296" y2="140" stroke={strokeMain} strokeWidth="2" />
          <polygon points="296,140 288,136 288,144" fill={strokeMain} />
          <line x1="160" y1="186" x2="160" y2="16" stroke={strokeMain} strokeWidth="2" />
          <polygon points="160,14 156,22 164,22" fill={strokeMain} />
          {/* Parabola (P): y = ax^2 */}
          <path d="M80,26 Q160,254 240,26" fill="none" stroke={strokeBlue} strokeWidth="2.6" />
          {/* Line (d) */}
          <line x1="76" y1="126" x2="256" y2="34" stroke={strokeAccent} strokeWidth="2.2" />
          <text x="290" y="156" fontSize="13" fontWeight="800" fill={strokeMain}>x</text>
          <text x="168" y="24" fontSize="13" fontWeight="800" fill={strokeMain}>y</text>
          <text x="146" y="155" fontSize="12" fontWeight="800" fill={strokeMain}>O</text>
          <text x="64" y="34" fontSize="12" fontWeight="800" fill={strokeBlue}>(P)</text>
          <text x="252" y="30" fontSize="12" fontWeight="800" fill={strokeAccent}>(d)</text>
        </svg>
      );

    case 'solid_3d':
      return (
        <svg viewBox="0 0 320 200" className="h-full w-full">
          {/* Square Pyramid S.ABCD with hidden edges dashed */}
          <polygon points="160,24 72,148 196,174 252,130" fill="#EFF6FF" fillOpacity="0.45" stroke={strokeMain} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="160" y1="24" x2="196" y2="174" stroke={strokeMain} strokeWidth="2.2" />
          <line x1="72" y1="148" x2="132" y2="108" stroke={strokeMain} strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="132" y1="108" x2="252" y2="130" stroke={strokeMain} strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="160" y1="24" x2="132" y2="108" stroke={strokeMain} strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="160" y1="24" x2="162" y2="140" stroke={strokeAccent} strokeWidth="1.8" strokeDasharray="4 4" />
          <text x="155" y="18" fontSize="14" fontWeight="800" fill={strokeMain}>S</text>
          <text x="56" y="154" fontSize="13" fontWeight="800" fill={strokeMain}>A</text>
          <text x="194" y="190" fontSize="13" fontWeight="800" fill={strokeMain}>B</text>
          <text x="258" y="135" fontSize="13" fontWeight="800" fill={strokeMain}>C</text>
          <text x="118" y="104" fontSize="13" fontWeight="800" fill={strokeMain}>D</text>
          <text x="166" y="146" fontSize="12" fontWeight="800" fill={strokeAccent}>O</text>
        </svg>
      );

    case 'bar_chart':
    default:
      return (
        <svg viewBox="0 0 320 190" className="h-full w-full">
          <line x1="44" y1="158" x2="292" y2="158" stroke={strokeMain} strokeWidth="2.2" />
          <line x1="44" y1="158" x2="44" y2="24" stroke={strokeMain} strokeWidth="2.2" />
          <rect x="68" y="96" width="36" height="62" rx="4" fill="#3B82F6" />
          <rect x="122" y="54" width="36" height="104" rx="4" fill="#10B981" />
          <rect x="176" y="76" width="36" height="82" rx="4" fill="#F59E0B" />
          <rect x="230" y="42" width="36" height="116" rx="4" fill={strokeAccent} />
          <text x="86" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill={strokeMain}>Nhóm 1</text>
          <text x="140" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill={strokeMain}>Nhóm 2</text>
          <text x="194" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill={strokeMain}>Nhóm 3</text>
          <text x="248" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill={strokeMain}>Nhóm 4</text>
        </svg>
      );
  }
}

export function MathFigureBox({ diagram }: { diagram?: MathDiagramSpec | null }) {
  const [zoomed, setZoomed] = useState(false);
  if (!diagram || !diagram.type) return null;

  return (
    <>
      <div className="my-2.5 inline-flex max-w-full flex-col items-center rounded-xl border border-[#D3BC8E]/80 bg-white p-3 shadow-xs">
        <div
          role="button"
          tabIndex={0}
          onClick={() => setZoomed(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setZoomed(true);
            }
          }}
          title="Bấm để phóng to 200%"
          className="h-[150px] w-[260px] cursor-zoom-in sm:h-[168px] sm:w-[290px]"
        >
          {renderDiagramSvg(diagram)}
        </div>
        <div className="mt-1.5 flex w-full items-center justify-between gap-2 border-t border-slate-100 pt-1.5">
          <span className="truncate text-[11px] font-bold text-slate-600">
            {diagram.caption || 'Hình vẽ minh họa chuẩn SGK'}
          </span>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#8B1E2B]/30 bg-[#FAF6EE] px-2 py-0.5 text-[10px] font-extrabold text-[#8B1E2B] transition hover:bg-[#8B1E2B] hover:text-white"
          >
            <ZoomIn className="h-3 w-3" /> Phóng to 200%
          </button>
        </div>
      </div>

      {zoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Phóng to hình vẽ Toán học 200%"
          onClick={() => setZoomed(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border-2 border-[#D3BC8E] bg-white p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
              <span className="font-display text-sm font-black text-slate-900">
                📐 {diagram.caption || 'Hình vẽ minh họa phóng to 200%'}
              </span>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100"
                aria-label="Đóng phóng to"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mx-auto h-[340px] w-full max-w-[560px]">
              {renderDiagramSvg(diagram)}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
