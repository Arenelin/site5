import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { Lang, Stage, Tab } from '../types';
import { t } from '../i18n';
import { toStyle } from '../data/utils';

interface Props {
  stage: Stage;
  tab: Tab;
  overlay: boolean;
  isItem: boolean;
  lang: Lang;
}

interface Tracks {
  cols: string;
  rows: string;
  nc: number;
  nr: number;
  cg: string;
  rg: string;
  jc: string;
  ac: string;
  pad: string;
  pt: number;
  pl: number;
}

const decl = (s: Stage, prop: string) => s.container.find(([k]) => k === prop)?.[1];

function Axes({ stage, lang, mid }: { stage: Stage; lang: Lang; mid: string }) {
  const dir = decl(stage, 'flex-direction') ?? 'row';
  const wrap = decl(stage, 'flex-wrap') ?? 'nowrap';
  const horiz = dir.startsWith('row');
  const mainRev = dir.endsWith('reverse');
  const crossRev = wrap === 'wrap-reverse';
  const a = (rev: boolean) => (rev ? ['96%', '4%'] : ['4%', '96%']);
  const [m1, m2] = a(mainRev);
  const [c1, c2] = a(crossRev);

  const main = horiz ? { x1: m1, x2: m2, y1: 16, y2: 16 } : { x1: 16, x2: 16, y1: m1, y2: m2 };
  const cross = horiz ? { x1: 36, x2: 36, y1: c1, y2: c2 } : { x1: c1, x2: c2, y1: 36, y2: 36 };

  return (
    <>
      <svg className="axes" aria-hidden="true">
        <defs>
          <marker id={`${mid}m`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" fill="#4f46e5" />
          </marker>
          <marker id={`${mid}c`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" fill="#d97706" />
          </marker>
        </defs>
        <line {...main} stroke="#4f46e5" strokeWidth="2.5" markerEnd={`url(#${mid}m)`} />
        <line {...cross} stroke="#d97706" strokeWidth="2.5" markerEnd={`url(#${mid}c)`} strokeDasharray="6 4" />
      </svg>
      <span
        className="ax-label ax-main"
        style={
          horiz
            ? { top: 26, ...(mainRev ? { left: 12 } : { right: 12 }) }
            : { left: 26, ...(mainRev ? { top: 12 } : { bottom: 12 }) }
        }
      >
        {t('mainAxis', lang)}
      </span>
      <span
        className="ax-label ax-cross"
        style={
          horiz
            ? { left: 46, ...(crossRev ? { top: 12 } : { bottom: 12 }) }
            : { top: 46, ...(crossRev ? { left: 12 } : { right: 12 }) }
        }
      >
        {t('crossAxis', lang)}
      </span>
    </>
  );
}

export default function VisualStage({ stage, tab, overlay, isItem, lang }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [tr, setTr] = useState<Tracks | null>(null);
  const mid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const isGrid = tab === 'grid';
  const needGrid = isGrid && (overlay || !!stage.alwaysCells);
  const cssKey = stage.css.join('|');

  // Mirror the container's resolved tracks so the overlay lines up exactly.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!needGrid || !el) {
      setTr(null);
      return;
    }
    const measure = () => {
      const cs = getComputedStyle(el);
      const cols = cs.gridTemplateColumns;
      const rows = cs.gridTemplateRows;
      if (!cols || cols === 'none') return;
      const next: Tracks = {
        cols,
        rows: rows === 'none' ? 'auto' : rows,
        nc: cols.trim().split(/\s+/).length,
        nr: rows === 'none' ? 1 : rows.trim().split(/\s+/).length,
        cg: cs.columnGap,
        rg: cs.rowGap,
        jc: cs.justifyContent,
        ac: cs.alignContent,
        pad: `${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`,
        pt: parseFloat(cs.paddingTop) || 0,
        pl: parseFloat(cs.paddingLeft) || 0,
      };
      setTr((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [needGrid, cssKey]);

  const items = Array.from({ length: stage.count }, (_, i) => {
    const n = i + 1;
    const style = {
      ...toStyle(stage.item),
      ...(stage.fonts ? { fontSize: stage.fonts[i] } : {}),
      ...(n === 3 ? toStyle(stage.item3) : {}),
    };
    return (
      <div key={n} className={'item' + (isItem && n === 3 ? ' item-hl' : '')} style={style}>
        {n}
      </div>
    );
  });

  const gridOverlay = tr && (
    <div
      className="grid-overlay"
      aria-hidden="true"
      style={{
        gridTemplateColumns: tr.cols,
        gridTemplateRows: tr.rows,
        columnGap: tr.cg,
        rowGap: tr.rg,
        justifyContent: tr.jc,
        alignContent: tr.ac,
        padding: tr.pad,
      }}
    >
      {Array.from({ length: tr.nr }, (_, r) =>
        Array.from({ length: tr.nc }, (_, c) => (
          <div key={`${r}-${c}`} className="gcell" style={{ gridColumn: c + 1, gridRow: r + 1 }} />
        )),
      )}
      {overlay &&
        Array.from({ length: tr.nc + 1 }, (_, i) => (
          <div
            key={`c${i}`}
            className="gl-anchor"
            style={{ gridColumn: Math.min(i + 1, tr.nc), gridRow: 1, justifySelf: i < tr.nc ? 'start' : 'end', alignSelf: 'start' }}
          >
            <span className="gl-badge" style={{ left: 0, top: -(tr.pt + 8), transform: 'translate(-50%,-100%)' }}>
              {i + 1}
            </span>
          </div>
        ))}
      {overlay &&
        Array.from({ length: tr.nr + 1 }, (_, i) => (
          <div
            key={`r${i}`}
            className="gl-anchor"
            style={{ gridColumn: 1, gridRow: Math.min(i + 1, tr.nr), alignSelf: i < tr.nr ? 'start' : 'end', justifySelf: 'start' }}
          >
            <span className="gl-badge" style={{ top: 0, left: -(tr.pl + 8), transform: 'translate(-100%,-50%)' }}>
              {i + 1}
            </span>
          </div>
        ))}
    </div>
  );

  return (
    <>
      <div className={'canvas' + (isGrid ? ' canvas-grid' : '')}>
        <div className="stage-flow">
          {stage.preText && <span className="pretext">{t('textBefore', lang)} </span>}
          <div ref={ref} className="stage-container" style={toStyle(stage.container)}>
            {items}
            {!isGrid && overlay && <Axes stage={stage} lang={lang} mid={mid} />}
            {gridOverlay}
          </div>
        </div>
      </div>
      {isItem && (
        <div className="caption">
          <span className="dot" /> {t('changingItem3', lang)}
        </div>
      )}
      {stage.gap && (
        <div className="caption">
          <span className="chip">↕ row-gap: {stage.gap.row}</span>
          <span>({t('betweenRows', lang)})</span>
          <span className="chip">↔ column-gap: {stage.gap.col}</span>
          <span>({t(isGrid ? 'betweenCols' : 'betweenItems', lang)})</span>
        </div>
      )}
    </>
  );
}
