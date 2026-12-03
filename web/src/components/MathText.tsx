import katex from 'katex';
import 'katex/dist/katex.min.css';

export function MathFormula({ tex, className = '' }: { tex: string; className?: string }) {
  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: false,
  });
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
