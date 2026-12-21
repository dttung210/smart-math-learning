import { useState } from 'react';
import { AppWindow, Calculator, Delete, ExternalLink, History, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

type CalcMode = 'basic' | 'quad' | 'sys2' | 'gcd';

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

function primeFactors(n: number): string {
  let num = Math.abs(Math.trunc(n));
  if (num < 2) return String(num);
  const parts: string[] = [];
  for (let p = 2; p * p <= num; p++) {
    let exp = 0;
    while (num % p === 0) {
      num = Math.floor(num / p);
      exp++;
    }
    if (exp > 0) parts.push(exp > 1 ? `${p}^${exp}` : `${p}`);
  }
  if (num > 1) parts.push(`${num}`);
  return parts.join(' × ');
}

function toFractionString(val: number): string {
  if (!Number.isFinite(val)) return 'Lỗi phép tính';
  if (Number.isInteger(val)) return String(val);
  const sign = val < 0 ? '-' : '';
  const abs = Math.abs(val);
  let bestNum = 1;
  let bestDen = 1;
  let bestErr = Math.abs(abs - 1);
  for (let den = 1; den <= 1000; den++) {
    const num = Math.round(abs * den);
    const err = Math.abs(abs - num / den);
    if (err < bestErr) {
      bestErr = err;
      bestNum = num;
      bestDen = den;
      if (err < 1e-9) break;
    }
  }
  if (bestErr > 1e-6) return String(Number(val.toFixed(8)));
  const g = gcd(bestNum, bestDen);
  const n = bestNum / g;
  const d = bestDen / g;
  return d === 1 ? `${sign}${n}` : `${sign}${n}/${d}`;
}

/** Safe math expression evaluator (no arbitrary JS execution) */
function evaluateMathExpression(raw: string, isDeg: boolean): number {
  let expr = raw
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/π/g, `(${Math.PI})`)
    .replace(/\s+/g, '');

  if (!expr) return 0;
  // Allow only digits, operators, decimal point, parens, and whitelisted math function names
  const stripped = expr.replace(/sqrt|sin|cos|tan|abs|log|ln/g, '');
  if (/[^0-9+\-*/^().%]/.test(stripped)) {
    throw new Error('Ký tự không hợp lệ');
  }

  // Handle percentage: 50% -> (50/100)
  expr = expr.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
  // Power operator ^ -> **
  expr = expr.replace(/\^/g, '**');
  // Implicit multiplication: 2(3), (2)(3), 2sqrt(4)
  expr = expr.replace(/(\d)(\()/g, '$1*(').replace(/(\))(\d)/g, ')*$2').replace(/(\))(\()/g, ')*(');
  expr = expr.replace(/(\d)(sqrt|sin|cos|tan|abs|log|ln)/g, '$1*$2');

  const toRad = isDeg ? (x: number) => (x * Math.PI) / 180 : (x: number) => x;
  const fn = new Function(
    'sqrt',
    'sin',
    'cos',
    'tan',
    'abs',
    'log',
    'ln',
    `"use strict"; return (${expr});`
  );
  const res = fn(
    Math.sqrt,
    (x: number) => Math.sin(toRad(x)),
    (x: number) => Math.cos(toRad(x)),
    (x: number) => Math.tan(toRad(x)),
    Math.abs,
    Math.log10,
    Math.log
  );
  if (typeof res !== 'number' || !Number.isFinite(res)) {
    throw new Error('Không xác định');
  }
  return Math.abs(res) < 1e-12 ? 0 : Number(res.toPrecision(12));
}

export function ScientificCalculator({
  vinacalUrl,
  onOpenPopup,
}: {
  vinacalUrl: string;
  onOpenPopup: () => void;
}) {
  const [mode, setMode] = useState<CalcMode>('basic');
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState<string>('0');
  const [lastNumeric, setLastNumeric] = useState<number | null>(null);
  const [asFraction, setAsFraction] = useState(false);
  const [isDeg, setIsDeg] = useState(true);
  const [history, setHistory] = useState<Array<{ expr: string; res: string }>>([]);

  // Quadratic ax^2 + bx + c = 0
  const [qa, setQa] = useState('1');
  const [qb, setQb] = useState('-5');
  const [qc, setQc] = useState('6');

  // 2x2 Linear system
  const [sA1, setSA1] = useState('2');
  const [sB1, setSB1] = useState('1');
  const [sC1, setSC1] = useState('5');
  const [sA2, setSA2] = useState('1');
  const [sB2, setSB2] = useState('-1');
  const [sC2, setSC2] = useState('1');

  // GCD / LCM
  const [gA, setGA] = useState('24');
  const [gB, setGB] = useState('36');

  function append(token: string) {
    setAsFraction(false);
    setExpr((prev) => prev + token);
  }

  function clearAll() {
    setExpr('');
    setResult('0');
    setLastNumeric(null);
    setAsFraction(false);
  }

  function backspace() {
    setExpr((prev) => prev.slice(0, -1));
  }

  function handleEquals() {
    if (!expr.trim()) return;
    try {
      const val = evaluateMathExpression(expr, isDeg);
      const formatted = String(val);
      setLastNumeric(val);
      setResult(formatted);
      setAsFraction(false);
      setHistory((prev) => [{ expr, res: formatted }, ...prev].slice(0, 6));
    } catch (e: any) {
      setResult(e?.message || 'Lỗi cú pháp');
      setLastNumeric(null);
    }
  }

  function toggleFraction() {
    if (lastNumeric === null) return;
    if (asFraction) {
      setResult(String(lastNumeric));
      setAsFraction(false);
    } else {
      setResult(toFractionString(lastNumeric));
      setAsFraction(true);
    }
  }

  // Quadratic solver output
  const quadOutput = (() => {
    const a = Number(qa);
    const b = Number(qb);
    const c = Number(qc);
    if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)) return null;
    if (a === 0) {
      if (b === 0) return { delta: null, summary: c === 0 ? 'Vô số nghiệm' : 'Phương trình vô nghiệm', viete: null };
      const x = -c / b;
      return { delta: null, summary: `Phương trình bậc nhất: x = ${toFractionString(x)} (${Number(x.toFixed(6))})`, viete: null };
    }
    const delta = b * b - 4 * a * c;
    if (delta < 0) {
      return { delta, summary: 'Δ < 0 ⇒ Phương trình vô nghiệm thực', viete: null };
    }
    if (delta === 0) {
      const x = -b / (2 * a);
      return {
        delta,
        summary: `Δ = 0 ⇒ Nghiệm kép x₁ = x₂ = ${toFractionString(x)} (${Number(x.toFixed(6))})`,
        viete: `S = x₁ + x₂ = ${toFractionString(-b / a)} • P = x₁·x₂ = ${toFractionString(c / a)}`,
      };
    }
    const x1 = (-b + Math.sqrt(delta)) / (2 * a);
    const x2 = (-b - Math.sqrt(delta)) / (2 * a);
    return {
      delta,
      summary: `x₁ = ${toFractionString(x1)} (${Number(x1.toFixed(5))})  |  x₂ = ${toFractionString(x2)} (${Number(x2.toFixed(5))})`,
      viete: `Viète: x₁ + x₂ = ${toFractionString(-b / a)}  •  x₁ · x₂ = ${toFractionString(c / a)}`,
    };
  })();

  // 2x2 Linear system output
  const sysOutput = (() => {
    const a1 = Number(sA1), b1 = Number(sB1), c1 = Number(sC1);
    const a2 = Number(sA2), b2 = Number(sB2), c2 = Number(sC2);
    if ([a1, b1, c1, a2, b2, c2].some((v) => !Number.isFinite(v))) return null;
    const D = a1 * b2 - a2 * b1;
    const Dx = c1 * b2 - c2 * b1;
    const Dy = a1 * c2 - a2 * c1;
    if (D === 0) {
      return Dx === 0 && Dy === 0 ? 'Hệ có vô số nghiệm' : 'Hệ phương trình vô nghiệm';
    }
    const x = Dx / D;
    const y = Dy / D;
    return `x = ${toFractionString(x)} (${Number(x.toFixed(5))})  |  y = ${toFractionString(y)} (${Number(y.toFixed(5))})`;
  })();

  // GCD/LCM output
  const gcdOutput = (() => {
    const a = Math.abs(Math.trunc(Number(gA)));
    const b = Math.abs(Math.trunc(Number(gB)));
    if (!a || !b) return null;
    const u = gcd(a, b);
    const bc = (a / u) * b;
    return {
      u,
      bc,
      fa: primeFactors(a),
      fb: primeFactors(b),
    };
  })();

  return (
    <div className="flex h-full flex-col justify-between gap-4 bg-gradient-to-br from-slate-950 via-[#0d1c2e] to-slate-900 p-4 text-white sm:p-6">
      {/* Top Mode Switcher + External Vinacal Launcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'basic' as const, label: '🧮 Máy tính Khoa học' },
            { id: 'quad' as const, label: '📐 Giải PT Bậc 2' },
            { id: 'sys2' as const, label: '📊 Giải Hệ 2 Ẩn' },
            { id: 'gcd' as const, label: '🔢 ƯCLN • BCNN' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={cn(
                'rounded-full px-3 py-1.5 text-xs font-extrabold transition',
                mode === m.id
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              )}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenPopup}
            className="inline-flex h-8 items-center gap-1 rounded-full border border-amber-400/50 bg-amber-400/15 px-3 text-[11px] font-extrabold text-amber-200 transition hover:bg-amber-400/25"
          >
            <AppWindow className="h-3.5 w-3.5" /> Vinacal cửa sổ nổi
          </button>
          <a
            href={vinacalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 text-[11px] font-bold text-white transition hover:bg-white/20"
          >
            Vinacal tab mới <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* MODE 1: SCIENTIFIC CALCULATOR */}
      {mode === 'basic' && (
        <div className="grid flex-1 gap-4 lg:grid-cols-12">
          <div className="mx-auto flex w-full max-w-md flex-col justify-between rounded-3xl border-2 border-cyan-400/40 bg-[#0a1524] p-4 shadow-2xl lg:col-span-7 lg:max-w-none">
            {/* LCD Screen */}
            <div className="mb-3 rounded-2xl border-2 border-emerald-400/40 bg-[#d8f3dc] p-3.5 text-right font-mono text-slate-950 shadow-inner">
              <div className="flex items-center justify-between text-[10px] font-bold text-emerald-900">
                <span>TOÁN THẦY TÙNG • FX-580VN</span>
                <button
                  type="button"
                  onClick={() => setIsDeg((v) => !v)}
                  className="rounded bg-emerald-900 px-1.5 py-0.5 text-[10px] font-black text-emerald-100"
                >
                  {isDeg ? 'DEG' : 'RAD'}
                </button>
              </div>
              <div className="mt-1 min-h-[24px] truncate text-sm font-bold text-slate-700">
                {expr || 'Nhập phép tính...'}
              </div>
              <div className="mt-1 truncate text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                {result}
              </div>
            </div>

            {/* Scientific Function Row */}
            <div className="mb-2 grid grid-cols-5 gap-1.5">
              {[
                { label: '√(', val: 'sqrt(' },
                { label: 'x²', val: '^2' },
                { label: 'xʸ', val: '^' },
                { label: '(', val: '(' },
                { label: ')', val: ')' },
                { label: 'sin', val: 'sin(' },
                { label: 'cos', val: 'cos(' },
                { label: 'tan', val: 'tan(' },
                { label: 'π', val: 'π' },
                { label: 'S⇔D', action: toggleFraction },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => (btn.action ? btn.action() : append(btn.val!))}
                  className={cn(
                    'rounded-xl py-2 text-xs font-extrabold transition active:scale-95',
                    btn.label === 'S⇔D'
                      ? 'bg-violet-600 text-white hover:bg-violet-500'
                      : 'bg-slate-800 text-cyan-200 hover:bg-slate-700'
                  )}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Main Keypad */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: 'AC', action: clearAll, cls: 'bg-rose-600 text-white hover:bg-rose-500' },
                { label: 'DEL', action: backspace, cls: 'bg-amber-600 text-white hover:bg-amber-500' },
                { label: '%', val: '%', cls: 'bg-slate-700 text-white hover:bg-slate-600' },
                { label: '÷', val: '÷', cls: 'bg-cyan-600 text-white hover:bg-cyan-500 text-base' },
                { label: '7', val: '7' },
                { label: '8', val: '8' },
                { label: '9', val: '9' },
                { label: '×', val: '×', cls: 'bg-cyan-600 text-white hover:bg-cyan-500 text-base' },
                { label: '4', val: '4' },
                { label: '5', val: '5' },
                { label: '6', val: '6' },
                { label: '−', val: '−', cls: 'bg-cyan-600 text-white hover:bg-cyan-500 text-base' },
                { label: '1', val: '1' },
                { label: '2', val: '2' },
                { label: '3', val: '3' },
                { label: '+', val: '+', cls: 'bg-cyan-600 text-white hover:bg-cyan-500 text-base' },
                { label: '0', val: '0', cls: 'col-span-2' },
                { label: '.', val: '.' },
                { label: '=', action: handleEquals, cls: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 text-lg font-black' },
              ].map((k) => (
                <button
                  key={k.label}
                  type="button"
                  onClick={() => (k.action ? k.action() : append(k.val!))}
                  className={cn(
                    'flex h-11 items-center justify-center rounded-xl text-sm font-extrabold transition active:scale-95',
                    k.cls || 'bg-slate-800/95 text-white hover:bg-slate-700'
                  )}
                >
                  {k.label === 'DEL' ? <Delete className="h-4 w-4" /> : k.label}
                </button>
              ))}
            </div>
          </div>

          {/* History & Tips Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-white/[0.04] p-4 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-300">
                  <History className="h-4 w-4" /> Lịch sử phép tính
                </span>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setHistory([])}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" /> Xóa
                  </button>
                )}
              </div>
              <div className="mt-3 space-y-2">
                {history.length === 0 ? (
                  <p className="text-xs text-slate-400">
                    Bấm phím trên máy tính bên trái (VD: <code className="text-cyan-300">sqrt(49)+3^2</code>) rồi nhấn <strong className="text-emerald-300">=</strong>. Nhấn <strong className="text-violet-300">S⇔D</strong> để đổi thập phân sang phân số tối giản!
                  </p>
                ) : (
                  history.map((h, i) => (
                    <button
                      key={`${h.expr}-${i}`}
                      type="button"
                      onClick={() => {
                        setExpr(h.expr);
                        setResult(h.res);
                      }}
                      className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-xs transition hover:border-cyan-400/50"
                    >
                      <span className="truncate font-mono text-slate-300">{h.expr}</span>
                      <span className="ml-2 shrink-0 font-mono font-extrabold text-emerald-300">= {h.res}</span>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-100">
              <div className="flex items-center gap-1.5 font-extrabold text-amber-300">
                <Calculator className="h-3.5 w-3.5" /> Mẹo học Toán THCS
              </div>
              <p className="mt-1 leading-relaxed text-amber-100/85">
                Chuyển nhanh sang <strong>Giải PT Bậc 2</strong>, <strong>Giải Hệ 2 Ẩn</strong> hoặc <strong>ƯCLN • BCNN</strong> ở thanh trên để tự kiểm tra kết quả bài tập về nhà cực nhanh!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: QUADRATIC EQUATION SOLVER */}
      {mode === 'quad' && (
        <div className="mx-auto w-full max-w-xl space-y-4 rounded-3xl border-2 border-violet-400/40 bg-[#0d182b] p-5">
          <h3 className="text-base font-extrabold text-violet-200">Giải Phương Trình Bậc Hai: ax² + bx + c = 0</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Hệ số a', val: qa, set: setQa },
              { label: 'Hệ số b', val: qb, set: setQb },
              { label: 'Hệ số c', val: qc, set: setQc },
            ].map((f) => (
              <label key={f.label} className="space-y-1 text-xs font-bold text-slate-300">
                <span>{f.label}</span>
                <input
                  type="number"
                  step="any"
                  value={f.val}
                  onChange={(e) => f.set(e.target.value)}
                  className="w-full rounded-xl border border-violet-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white"
                />
              </label>
            ))}
          </div>
          {quadOutput && (
            <div className="space-y-2 rounded-2xl border border-emerald-400/40 bg-emerald-950/50 p-4 text-sm">
              {quadOutput.delta !== null && (
                <div className="font-mono text-xs font-bold text-cyan-300">
                  Biệt thức Δ = b² − 4ac = {Number(quadOutput.delta.toFixed(6))}
                </div>
              )}
              <div className="font-extrabold text-emerald-200">{quadOutput.summary}</div>
              {quadOutput.viete && <div className="text-xs font-bold text-amber-200">{quadOutput.viete}</div>}
            </div>
          )}
        </div>
      )}

      {/* MODE 3: 2x2 LINEAR SYSTEM */}
      {mode === 'sys2' && (
        <div className="mx-auto w-full max-w-xl space-y-4 rounded-3xl border-2 border-cyan-400/40 bg-[#0d182b] p-5">
          <h3 className="text-base font-extrabold text-cyan-200">Giải Hệ Phương Trình Bậc Nhất 2 Ẩn</h3>
          <div className="space-y-2.5 text-xs font-bold">
            <div className="grid grid-cols-3 gap-2">
              <input type="number" step="any" value={sA1} onChange={(e) => setSA1(e.target.value)} placeholder="a₁" className="rounded-xl border border-cyan-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white" />
              <input type="number" step="any" value={sB1} onChange={(e) => setSB1(e.target.value)} placeholder="b₁" className="rounded-xl border border-cyan-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white" />
              <input type="number" step="any" value={sC1} onChange={(e) => setSC1(e.target.value)} placeholder="c₁" className="rounded-xl border border-cyan-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <input type="number" step="any" value={sA2} onChange={(e) => setSA2(e.target.value)} placeholder="a₂" className="rounded-xl border border-cyan-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white" />
              <input type="number" step="any" value={sB2} onChange={(e) => setSB2(e.target.value)} placeholder="b₂" className="rounded-xl border border-cyan-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white" />
              <input type="number" step="any" value={sC2} onChange={(e) => setSC2(e.target.value)} placeholder="c₂" className="rounded-xl border border-cyan-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white" />
            </div>
          </div>
          {sysOutput && (
            <div className="rounded-2xl border border-emerald-400/40 bg-emerald-950/50 p-4 text-sm font-extrabold text-emerald-200">
              {sysOutput}
            </div>
          )}
        </div>
      )}

      {/* MODE 4: GCD / LCM */}
      {mode === 'gcd' && (
        <div className="mx-auto w-full max-w-xl space-y-4 rounded-3xl border-2 border-amber-400/40 bg-[#0d182b] p-5">
          <h3 className="text-base font-extrabold text-amber-200">Tìm ƯCLN, BCNN &amp; Phân Tích Thừa Số Nguyên Tố</h3>
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-xs font-bold text-slate-300">
              <span>Số tự nhiên a</span>
              <input type="number" value={gA} onChange={(e) => setGA(e.target.value)} className="w-full rounded-xl border border-amber-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white" />
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-300">
              <span>Số tự nhiên b</span>
              <input type="number" value={gB} onChange={(e) => setGB(e.target.value)} className="w-full rounded-xl border border-amber-400/40 bg-slate-900 px-3 py-2 text-sm font-extrabold text-white" />
            </label>
          </div>
          {gcdOutput && (
            <div className="space-y-1.5 rounded-2xl border border-emerald-400/40 bg-emerald-950/50 p-4 text-sm">
              <div className="font-extrabold text-emerald-200">
                ƯCLN({gA}, {gB}) = {gcdOutput.u} &nbsp;•&nbsp; BCNN({gA}, {gB}) = {gcdOutput.bc}
              </div>
              <div className="font-mono text-xs text-cyan-200">
                {gA} = {gcdOutput.fa} &nbsp;|&nbsp; {gB} = {gcdOutput.fb}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
