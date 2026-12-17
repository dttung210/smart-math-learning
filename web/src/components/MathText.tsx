import katex from 'katex';
import 'katex/dist/katex.min.css';

export function MathFormula({ tex, className = '' }: { tex: string; className?: string }) {
  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: false,
  });
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * Renders Vietnamese prose mixed with inline `$...$` LaTeX math via KaTeX.
 * Safely escapes unescaped prose and never throws on malformed math.
 */
export function RichMathText({ text, className = '' }: { text: string; className?: string }) {
  const str = String(text || '');
  const parts = str.split(/(\$[^$]+\$)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          const tex = part.slice(1, -1);
          const html = katex.renderToString(tex, {
            throwOnError: false,
            displayMode: false,
          });
          return <span key={idx} className="inline-block align-middle" dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <span key={idx}>{part}</span>;
      })}
    </span>
  );
}
