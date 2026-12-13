import { useState } from 'react';
import type { ReactNode } from 'react';
import type { Lang, L10n } from '../types';
import CodeBlock from './CodeBlock';

const L = (ru: string, en: string): L10n => ({ ru, en });

const code = (s: string): ReactNode[] =>
  s.split('`').map((part, i) => (i % 2 ? <code key={i} className="inline-code">{part}</code> : <span key={i}>{part}</span>));

const TOPIC1 = L(
  'Grid layout (CSS Grid) — это система вёрстки в CSS, которая делит контейнер на строки и колонки и позволяет размещать элементы по получившейся сетке сразу в двух направлениях: по горизонтали и по вертикали. Структуру сетки вы описываете в одном месте — у родительского элемента, — а браузер сам расставляет по ней дочерние элементы; при желании любой из них можно закрепить за конкретными ячейками. Так несколько строк CSS заменяют сложную раскладку, которая раньше требовала много кода. Flexbox, в отличие от Grid, раскладывает элементы вдоль одной оси, поэтому они не конкурируют, а дополняют друг друга и часто живут в одном проекте.',
  'Grid layout (CSS Grid) is a CSS layout system that divides a container into rows and columns and lets you place elements on the resulting grid in both directions at once: horizontally and vertically. You describe the grid structure in one place — on the parent element — and the browser lays out the children for you; when needed, any child can be pinned to specific cells. A few lines of CSS replace a complex layout that used to take a lot of code. Unlike Grid, Flexbox lays items out along a single axis, so the two do not compete — they complement each other and often live in the same project.',
);

const INTRO2 = L(
  'Разберём основные понятия. Выберите термин и покликайте по схеме.',
  'Let’s go through the key terms. Pick a term and click around the diagram.',
);

type Mode = 'container' | 'items' | 'lines' | 'cell' | 'track' | 'area';

const TERMS: { mode: Mode; term: L10n; def: L10n }[] = [
  {
    mode: 'container',
    term: L('Grid-контейнер', 'Grid container'),
    def: L(
      'Grid-контейнер — это элемент, к которому применено свойство `display` со значением `grid` или `inline-grid`.',
      'A grid container is an element with the `display` property set to `grid` or `inline-grid`.',
    ),
  },
  {
    mode: 'items',
    term: L('Grid-элементы', 'Grid items'),
    def: L(
      'Grid-элементы — это прямые дочерние элементы grid-контейнера, на которые будут действовать правила grid-layout’а.',
      'Grid items are the direct children of a grid container, which the grid layout rules apply to.',
    ),
  },
  {
    mode: 'lines',
    term: L('Grid-линии', 'Grid lines'),
    def: L(
      'Grid-линии — это горизонтальные и вертикальные разделительные линии, формирующие структуру grid-layout’а.',
      'Grid lines are the horizontal and vertical dividing lines that form the structure of the grid layout.',
    ),
  },
  {
    mode: 'cell',
    term: L('Grid-ячейка', 'Grid cell'),
    def: L(
      'Grid-ячейка — это пространство между соседствующими grid-линиями.',
      'A grid cell is the space between adjacent grid lines.',
    ),
  },
  {
    mode: 'track',
    term: L('Grid-полоса', 'Grid track'),
    def: L(
      'Grid-полоса — это пространство, ограниченное двумя соседними горизонтальными или двумя вертикальными grid-линиями.',
      'A grid track is the space between two adjacent horizontal or two adjacent vertical grid lines.',
    ),
  },
  {
    mode: 'area',
    term: L('Grid-область', 'Grid area'),
    def: L(
      'Grid-область — это пространство, ограниченное четырьмя grid-линиями.',
      'A grid area is the space bounded by four grid lines.',
    ),
  },
];

const N = 3; // columns and rows in the demo grid
const ROW_H = 64;
const LINES = [1, 2, 3, 4];

interface Sel {
  r1: number;
  c1: number;
  r2: number;
  c2: number;
}

export default function GridIntro({ lang }: { lang: Lang }) {
  const tx = (ru: string, en: string) => (lang === 'ru' ? ru : en);

  const [mode, setMode] = useState<Mode>('container');
  const [line, setLine] = useState<{ axis: 'v' | 'h'; n: number }>({ axis: 'v', n: 2 });
  const [cell, setCell] = useState({ r: 2, c: 2 });
  const [trackAxis, setTrackAxis] = useState<'col' | 'row'>('col');
  const [track, setTrack] = useState(2);
  const [area, setArea] = useState<Sel>({ r1: 1, c1: 2, r2: 3, c2: 4 });
  const [anchor, setAnchor] = useState<{ r: number; c: number } | null>(null);
  const [selItem, setSelItem] = useState<number | null>(null);

  const term = TERMS.find((x) => x.mode === mode)!;

  // ── click on a cell of the overlay ──
  const onCell = (r: number, c: number) => {
    if (mode === 'cell') setCell({ r, c });
    else if (mode === 'track') setTrack(trackAxis === 'col' ? c : r);
    else if (mode === 'area') {
      if (!anchor) {
        setAnchor({ r, c });
        setArea({ r1: r, c1: c, r2: r + 1, c2: c + 1 });
      } else {
        setArea({
          r1: Math.min(anchor.r, r),
          c1: Math.min(anchor.c, c),
          r2: Math.max(anchor.r, r) + 1,
          c2: Math.max(anchor.c, c) + 1,
        });
        setAnchor(null);
      }
    }
  };

  // ── what to highlight ──
  let sel: (Sel & { label: string }) | null = null;
  const hiV = new Set<number>();
  const hiH = new Set<number>();
  if (mode === 'lines') {
    (line.axis === 'v' ? hiV : hiH).add(line.n);
  } else if (mode === 'cell') {
    sel = { r1: cell.r, c1: cell.c, r2: cell.r + 1, c2: cell.c + 1, label: tx('ячейка', 'cell') };
    hiV.add(cell.c).add(cell.c + 1);
    hiH.add(cell.r).add(cell.r + 1);
  } else if (mode === 'track') {
    if (trackAxis === 'col') {
      sel = { r1: 1, c1: track, r2: N + 1, c2: track + 1, label: tx('полоса', 'track') };
      hiV.add(track).add(track + 1);
    } else {
      sel = { r1: track, c1: 1, r2: track + 1, c2: N + 1, label: tx('полоса', 'track') };
      hiH.add(track).add(track + 1);
    }
  } else if (mode === 'area') {
    sel = { ...area, label: tx('область', 'area') };
    hiV.add(area.c1).add(area.c2);
    hiH.add(area.r1).add(area.r2);
  }
  const showLines = mode !== 'container' && mode !== 'items';
  const clickLines = mode === 'lines';
  const clickCells = mode === 'cell' || mode === 'track' || mode === 'area';

  // ── info panel ──
  const lineText = (axis: 'v' | 'h', n: number) => {
    const v = axis === 'v';
    const edge =
      n === 1
        ? v ? tx('левый край сетки', 'the left edge of the grid') : tx('верхний край сетки', 'the top edge of the grid')
        : n === N + 1
          ? v ? tx('правый край сетки', 'the right edge of the grid') : tx('нижний край сетки', 'the bottom edge of the grid')
          : v
            ? tx(`граница между колонками ${n - 1} и ${n}`, `the border between columns ${n - 1} and ${n}`)
            : tx(`граница между строками ${n - 1} и ${n}`, `the border between rows ${n - 1} and ${n}`);
    const name = v ? tx('Вертикальная линия', 'Vertical line') : tx('Горизонтальная линия', 'Horizontal line');
    return `${name} ${n} — ${edge}.`;
  };

  let live = '';
  let hint = '';
  let codeLines: string[] = [];

  if (mode === 'container') {
    live = tx(
      'Пунктирная рамка — это grid-контейнер. Всё, что лежит внутри на один уровень глубже, становится grid-элементом.',
      'The dashed frame is the grid container. Everything one level inside it becomes a grid item.',
    );
    hint = tx('Здесь нечего кликать — просто смотрите на выделенную рамку.', 'Nothing to click here — just look at the highlighted frame.');
    codeLines = ['.container {', '  display: grid;', `  grid-template-columns: repeat(${N}, 1fr);`, `  grid-template-rows: repeat(${N}, ${ROW_H}px);`, '}'];
  } else if (mode === 'items') {
    if (selItem) {
      const r = Math.floor((selItem - 1) / N) + 1;
      const c = ((selItem - 1) % N) + 1;
      live = tx(`Элемент ${selItem} встал сам: строка ${r}, колонка ${c}.`, `Item ${selItem} placed itself: row ${r}, column ${c}.`);
    } else {
      live = tx(
        'Шесть прямых детей контейнера — это grid-элементы: именно на них действуют правила сетки.',
        'The six direct children of the container are grid items: these are the elements the grid rules apply to.',
      );
    }
    hint = tx('Кликните по элементу, чтобы увидеть, куда он попал.', 'Click an item to see where it landed.');
    codeLines = ['<div class="container">', '  <div>1</div>', '  <div>2</div>', '  <div>3</div>', '  …', '  <div>6</div>', '</div>'];
  } else if (mode === 'lines') {
    live = lineText(line.axis, line.n);
    hint = tx(
      `Кликните по номеру линии. ${N} колонки → ${N + 1} вертикальные линии, нумерация с 1.`,
      `Click a line number. ${N} columns → ${N + 1} vertical lines, numbering starts at 1.`,
    );
    const p = line.axis === 'v' ? 'column' : 'row';
    codeLines = [
      '.item {',
      line.n <= N ? `  grid-${p}-start: ${line.n};` : `  grid-${p}-end: ${line.n};`,
      '}',
    ];
  } else if (mode === 'cell') {
    live = tx(
      `Ячейка: строка ${cell.r}, колонка ${cell.c}. Её ограничивают вертикальные линии ${cell.c} и ${cell.c + 1} и горизонтальные линии ${cell.r} и ${cell.r + 1}.`,
      `Cell: row ${cell.r}, column ${cell.c}. It sits between vertical lines ${cell.c} and ${cell.c + 1} and horizontal lines ${cell.r} and ${cell.r + 1}.`,
    );
    hint = tx('Кликните по любой ячейке.', 'Click any cell.');
    codeLines = ['.item {', `  grid-column: ${cell.c} / ${cell.c + 1};`, `  grid-row: ${cell.r} / ${cell.r + 1};`, '}'];
  } else if (mode === 'track') {
    const col = trackAxis === 'col';
    live = col
      ? tx(`Колонка ${track} — полоса между вертикальными линиями ${track} и ${track + 1}.`, `Column ${track} is the track between vertical lines ${track} and ${track + 1}.`)
      : tx(`Строка ${track} — полоса между горизонтальными линиями ${track} и ${track + 1}.`, `Row ${track} is the track between horizontal lines ${track} and ${track + 1}.`);
    hint = tx('Переключите «Колонка / Строка» и кликните по ячейке нужной полосы.', 'Switch “Column / Row” and click a cell in the track you want.');
    codeLines = col
      ? ['.container {', `  grid-template-columns: repeat(${N}, 1fr);  /* ${N} ${tx('колонки', 'columns')} */`, '}', '', '.item {', `  grid-column: ${track};`, '}']
      : ['.container {', `  grid-template-rows: repeat(${N}, ${ROW_H}px);  /* ${N} ${tx('строки', 'rows')} */`, '}', '', '.item {', `  grid-row: ${track};`, '}'];
  } else {
    live = tx(
      `Область ограничена четырьмя линиями: горизонтальными ${area.r1} и ${area.r2}, вертикальными ${area.c1} и ${area.c2}. Внутри — ${area.r2 - area.r1} × ${area.c2 - area.c1} ячеек.`,
      `The area is bounded by four lines: horizontal ${area.r1} and ${area.r2}, vertical ${area.c1} and ${area.c2}. It contains ${area.r2 - area.r1} × ${area.c2 - area.c1} cells.`,
    );
    hint = anchor
      ? tx('Теперь кликните по противоположной ячейке.', 'Now click the opposite cell.')
      : tx('Кликните по двум ячейкам — они станут противоположными углами области.', 'Click two cells — they become opposite corners of the area.');
    codeLines = ['.item {', `  grid-area: ${area.r1} / ${area.c1} / ${area.r2} / ${area.c2};`, '}', '', `/* = grid-row: ${area.r1} / ${area.r2}; */`, `/* = grid-column: ${area.c1} / ${area.c2}; */`];
  }

  // ── render ──
  const tpl = { gridTemplateColumns: `repeat(${N}, 1fr)`, gridTemplateRows: `repeat(${N}, ${ROW_H}px)` };

  return (
    <section className="intro" aria-label={tx('Введение', 'Introduction')}>
      <div className="intro-block">
        <h2 className="intro-h">{tx('Что такое Grid layout', 'What is Grid layout')}</h2>
        <p>{TOPIC1[lang]}</p>
      </div>

      <div className="intro-block">
        <h2 className="intro-h">{tx('Основные понятия', 'Key terms')}</h2>
        <p>{INTRO2[lang]}</p>

        <div className="pills tg-tabs" role="tablist">
          {TERMS.map((x) => (
            <button key={x.mode} type="button" role="tab" aria-selected={mode === x.mode} className={'pill' + (mode === x.mode ? ' on' : '')} onClick={() => setMode(x.mode)}>
              {x.term[lang]}
            </button>
          ))}
        </div>

        <div className="workspace tg-work">
          {/* diagram */}
          <section className="panel">
            <div className="panel-bar">
              <span className="lbl">
                <span className="dot" /> {tx('Схема', 'Diagram')}
              </span>
              {mode === 'track' && (
                <span className="pills tg-seg">
                  {(['col', 'row'] as const).map((a) => (
                    <button key={a} type="button" className={'pill' + (trackAxis === a ? ' on' : '')} onClick={() => setTrackAxis(a)}>
                      {a === 'col' ? tx('Колонка', 'Column') : tx('Строка', 'Row')}
                    </button>
                  ))}
                </span>
              )}
            </div>
            <div className="canvas canvas-grid">
              <div className={'tg-wrap' + (mode === 'container' ? ' hl' : '') + (mode === 'items' ? ' items-mode' : '')}>
                {mode === 'container' && <span className="tg-tag">grid-{tx('контейнер', 'container')} · display: grid</span>}

                <div className="tg" style={tpl}>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <div
                      key={n}
                      className={'item' + (mode === 'items' ? ' tg-item-hl' : '') + (selItem === n && mode === 'items' ? ' tg-item-sel' : '')}
                      onClick={() => mode === 'items' && setSelItem(n)}
                      style={{ cursor: mode === 'items' ? 'pointer' : 'default' }}
                    >
                      {n}
                    </div>
                  ))}
                </div>

                {/* clickable cells + selected region */}
                <div className="tg-ov" style={{ ...tpl, pointerEvents: clickCells ? 'auto' : 'none' }}>
                  {sel && (
                    <div className="tg-sel" style={{ gridRow: `${sel.r1} / ${sel.r2}`, gridColumn: `${sel.c1} / ${sel.c2}` }}>
                      <span>{sel.label}</span>
                    </div>
                  )}
                  {clickCells &&
                    Array.from({ length: N * N }, (_, i) => {
                      const r = Math.floor(i / N) + 1;
                      const c = (i % N) + 1;
                      return (
                        <button
                          key={i}
                          type="button"
                          className={'tg-cell' + (anchor && anchor.r === r && anchor.c === c ? ' anchor' : '')}
                          style={{ gridRow: r, gridColumn: c }}
                          aria-label={`${tx('строка', 'row')} ${r}, ${tx('колонка', 'column')} ${c}`}
                          onClick={() => onCell(r, c)}
                        />
                      );
                    })}
                </div>

                {/* lines + numbered badges */}
                {showLines && (
                  <div className="tg-lines">
                    {LINES.map((n) => (
                      <div key={`v${n}`} className={'tg-line v' + (hiV.has(n) ? ' on' : '')} style={{ left: `${((n - 1) / N) * 100}%` }}>
                        <button type="button" disabled={!clickLines} className={'tg-badge top' + (hiV.has(n) ? ' on' : '')} onClick={() => setLine({ axis: 'v', n })} aria-label={`${tx('вертикальная линия', 'vertical line')} ${n}`}>
                          {n}
                        </button>
                      </div>
                    ))}
                    {LINES.map((n) => (
                      <div key={`h${n}`} className={'tg-line h' + (hiH.has(n) ? ' on' : '')} style={{ top: `${((n - 1) / N) * 100}%` }}>
                        <button type="button" disabled={!clickLines} className={'tg-badge left' + (hiH.has(n) ? ' on' : '')} onClick={() => setLine({ axis: 'h', n })} aria-label={`${tx('горизонтальная линия', 'horizontal line')} ${n}`}>
                          {n}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* explanation */}
          <div className="tg-side">
            <div className="tg-info">
              <h3 className="mono">{term.term[lang]}</h3>
              <p className="tg-def">{code(term.def[lang])}</p>
              <p className="tg-live">{live}</p>
              <p className="tg-hint">☝ {hint}</p>
            </div>
            <section className="panel code-panel">
              <div className="panel-bar code-bar">
                <span className="lbl mono">{'</>'} {mode === 'items' ? 'index.html' : 'styles.css'}</span>
              </div>
              <CodeBlock lines={codeLines} />
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
