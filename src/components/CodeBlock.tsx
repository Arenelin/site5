import type { ReactNode } from 'react';

function highlight(line: string): ReactNode {
  if (!line.trim()) return ' ';
  const sel = line.match(/^(\s*)(.+?)(\s*\{)$/);
  if (sel) {
    return (
      <>
        {sel[1]}
        <span className="tk-sel">{sel[2]}</span>
        <span className="tk-pun">{sel[3]}</span>
      </>
    );
  }
  const decl = line.match(/^(\s*)([a-z-]+)(:\s*)(.+?)(;)$/);
  if (decl) {
    const cls = /\d/.test(decl[4]) ? 'tk-num' : 'tk-kw';
    return (
      <>
        {decl[1]}
        <span className="tk-prop">{decl[2]}</span>
        <span className="tk-pun">{decl[3]}</span>
        <span className={cls}>{decl[4]}</span>
        <span className="tk-pun">{decl[5]}</span>
      </>
    );
  }
  return <span className="tk-pun">{line}</span>;
}

export default function CodeBlock({ lines }: { lines: string[] }) {
  return (
    <div className="code" role="region" aria-label="CSS">
      {lines.map((l, i) => (
        <div className="cl" key={i}>
          <span className="ln">{i + 1}</span>
          <span>{highlight(l)}</span>
        </div>
      ))}
    </div>
  );
}
