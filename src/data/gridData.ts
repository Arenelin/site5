import type { PropDef } from '../types';
import { L, makeStage, parseGap } from './utils';

const GAP: [string, string] = ['gap', '8px'];
const COLS3: [string, string] = ['grid-template-columns', 'repeat(3, 1fr)'];

export const gridProps: PropDef[] = [
  // ───────────── Container ─────────────
  {
    id: 'display',
    name: 'display',
    group: 'container',
    scope: 'all',
    initial: 'grid',
    defaultLabel: 'grid',
    options: ['grid', 'inline-grid'],
    desc: L(
      'Включает grid: превращает элемент в сеточный контейнер, а его детей — в элементы сетки.',
      'Turns on grid: makes an element a grid container and its children grid items.',
    ),
    explain: {
      grid: L(
        'Блочный grid-контейнер: занимает всю ширину и начинается с новой строки.',
        'Block-level grid container: takes the full width and starts on a new line.',
      ),
      'inline-grid': L(
        'Строчный grid-контейнер: ширина по содержимому, стоит в одной строке с текстом.',
        'Inline-level grid container: shrinks to its content and sits in line with the text.',
      ),
    },
    stage: (v) =>
      makeStage({
        container: [['display', v], ['grid-template-columns', 'repeat(2, 64px)'], GAP],
        item: [['height', '40px']],
        count: 4,
        preText: true,
      }),
  },
  {
    id: 'grid-template-columns',
    name: 'grid-template-columns',
    group: 'container',
    scope: 'container',
    initial: 'auto',
    defaultLabel: 'auto',
    options: [
      'auto',
      '150px 150px 150px',
      'repeat(3, 150px)',
      'repeat(2, 150px) repeat(3, 50px)',
      'repeat(3, 1fr)',
      '1fr 1fr 100px',
      '2fr 1fr 100px',
      'minmax(200px, 350px) 1fr 150px',
    ],
    wide: true,
    desc: L(
      'Определяет количество и ширину колонок сетки.',
      'Defines the number and width of the grid columns.',
    ),
    explain: {
      auto: L('Одна колонка во всю ширину контейнера (поведение по умолчанию): элементы идут друг под другом.', 'A single column spanning the container’s full width (the default behavior): items stack one under another.'),
      '150px 150px 150px': L('Три колонки фиксированной ширины 150px.', 'Three columns of a fixed 150px width.'),
      'repeat(3, 150px)': L('Короткая запись предыдущего варианта: repeat(3, 150px) — три колонки по 150px.', 'A shorthand for the previous one: repeat(3, 150px) — three 150px columns.'),
      'repeat(2, 150px) repeat(3, 50px)': L('Цепочка repeat(): две колонки по 150px, затем три по 50px.', 'Chained repeat(): two 150px columns followed by three 50px columns.'),
      'repeat(3, 1fr)': L('Три колонки равной ширины: свободное место делится поровну (fr).', 'Three equal columns: free space is split evenly (fr).'),
      '1fr 1fr 100px': L('Смесь fr и px: 100px фиксированы, остаток делится между двумя колонками поровну.', 'Mixed fr and px: 100px is fixed, the rest is split evenly between the two other columns.'),
      '2fr 1fr 100px': L('Смесь fr и px: 100px фиксированы, остаток делится 2:1.', 'Mixed fr and px: 100px is fixed, the rest is split 2:1.'),
      'minmax(200px, 350px) 1fr 150px': L('minmax(): первая колонка от 200px до 350px, вторая занимает остаток, третья — 150px.', 'minmax(): the first column is 200–350px, the second takes the remainder, the third is 150px.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'grid'], ['grid-template-columns', v], GAP],
        item: [['height', '44px']],
        count: 6,
        scrollX: true,
      }),
  },
  {
    id: 'grid-template-rows',
    name: 'grid-template-rows',
    group: 'container',
    scope: 'container',
    initial: 'auto',
    defaultLabel: 'auto',
    options: ['auto', '60px 110px', 'repeat(2, 90px)'],
    desc: L('Определяет количество и высоту строк сетки.', 'Defines the number and height of the grid rows.'),
    explain: {
      auto: L('Высота строк подстраивается под содержимое.', 'Row height adapts to the content.'),
      '60px 110px': L('Две явные строки: первая 60px, вторая 110px.', 'Two explicit rows: the first is 60px, the second 110px.'),
      'repeat(2, 90px)': L('Две строки одинаковой высоты 90px.', 'Two rows of equal 90px height.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'grid'], COLS3, ['grid-template-rows', v], GAP],
        count: 6,
      }),
  },
  {
    id: 'gap',
    name: 'gap',
    group: 'container',
    scope: 'container',
    initial: 'normal',
    defaultLabel: 'normal',
    options: ['normal', '12px', '24px', '12px 32px'],
    desc: L('Задаёт промежутки между строками и колонками сетки.', 'Sets the spacing between grid rows and columns.'),
    explain: {
      normal: L('Промежутков нет (для grid normal равно 0).', 'No spacing (for grid, normal equals 0).'),
      '12px': L('Одинаковый промежуток 12px по строкам и колонкам.', 'An equal 12px gap between rows and columns.'),
      '24px': L('Одинаковый промежуток 24px в обе стороны.', 'An equal 24px gap in both directions.'),
      '12px 32px': L('Первое значение — row-gap (12px), второе — column-gap (32px).', 'The first value is row-gap (12px), the second is column-gap (32px).'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'grid'], ['grid-template-columns', 'repeat(2, 1fr)'], ['gap', v]],
        item: [['height', '48px']],
        count: 4,
        gap: parseGap(v),
      }),
  },
  {
    id: 'justify-content',
    name: 'justify-content',
    group: 'container',
    scope: 'container',
    initial: 'normal',
    defaultLabel: 'normal',
    options: ['normal', 'start', 'end', 'center', 'space-between', 'space-around', 'space-evenly'],
    desc: L(
      'Выравнивает всю сетку колонок по горизонтали внутри контейнера, когда есть свободное место.',
      'Aligns the whole column track set horizontally inside the container when there is free space.',
    ),
    explain: {
      normal: L('Ведёт себя как start: колонки прижаты влево.', 'Behaves like start: columns are packed to the left.'),
      start: L('Колонки прижаты к началу строки.', 'Columns are packed at the start of the row.'),
      end: L('Колонки прижаты к концу строки.', 'Columns are packed at the end of the row.'),
      center: L('Вся сетка колонок по центру.', 'The whole column set is centered.'),
      'space-between': L('Первая и последняя колонки у краёв, остальное место между колонками.', 'First and last columns at the edges, free space between columns.'),
      'space-around': L('Одинаковое место вокруг каждой колонки; у краёв вдвое меньше.', 'Equal space around each column; edge space is half as big.'),
      'space-evenly': L('Все промежутки, включая крайние, одинаковые.', 'All gaps, including the edge ones, are equal.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'grid'], ['grid-template-columns', 'repeat(3, 72px)'], ['justify-content', v], GAP],
        item: [['height', '40px']],
        count: 6,
      }),
  },
  {
    id: 'align-items',
    name: 'align-items',
    group: 'container',
    scope: 'container',
    initial: 'normal',
    defaultLabel: 'normal',
    options: ['normal', 'start', 'end', 'center'],
    desc: L(
      'Выравнивает элементы по вертикали внутри их ячеек.',
      'Aligns items vertically inside their cells.',
    ),
    explain: {
      normal: L('Ведёт себя как stretch: элемент заполняет всю высоту ячейки.', 'Behaves like stretch: the item fills the full cell height.'),
      start: L('Элемент прижат к верху ячейки.', 'The item sits at the top of its cell.'),
      end: L('Элемент прижат к низу ячейки.', 'The item sits at the bottom of its cell.'),
      center: L('Элемент по центру ячейки по вертикали.', 'The item is vertically centered in its cell.'),
    },
    stage: (v) =>
      makeStage({
        container: [COLS3, ['grid-template-rows', 'repeat(2, 95px)'], ['display', 'grid'], ['align-items', v], GAP],
        count: 6,
        alwaysCells: true,
      }),
  },

  // ───────────── Items ─────────────
  {
    id: 'grid-column',
    name: 'grid-column',
    group: 'item',
    scope: 'item',
    initial: 'auto',
    defaultLabel: 'auto',
    options: ['auto', '2 / 4', '1 / 4'],
    overlayDefault: true,
    desc: L(
      'Растягивает элемент по колонкам: от одной линии сетки до другой.',
      'Makes an item span columns: from one grid line to another.',
    ),
    explain: {
      auto: L('Элемент занимает одну колонку и размещается автоматически.', 'The item takes one column and is placed automatically.'),
      '2 / 4': L('Элемент идёт от линии 2 до линии 4 — занимает две колонки (2 и 3).', 'The item runs from line 2 to line 4 — spanning two columns (2 and 3).'),
      '1 / 4': L('От линии 1 до линии 4 — на всю ширину сетки.', 'From line 1 to line 4 — the full width of the grid.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'grid'], COLS3, GAP],
        item: [['height', '44px']],
        item3: [['grid-column', v]],
        count: 5,
      }),
  },
  {
    id: 'grid-row',
    name: 'grid-row',
    group: 'item',
    scope: 'item',
    initial: 'auto',
    defaultLabel: 'auto',
    options: ['auto', '1 / 3', '2 / 4'],
    overlayDefault: true,
    desc: L(
      'Растягивает элемент по строкам: от одной горизонтальной линии до другой.',
      'Makes an item span rows: from one horizontal grid line to another.',
    ),
    explain: {
      auto: L('Элемент занимает одну строку и размещается автоматически.', 'The item takes one row and is placed automatically.'),
      '1 / 3': L('От линии 1 до линии 3 — две строки (1 и 2).', 'From line 1 to line 3 — two rows (1 and 2).'),
      '2 / 4': L('От линии 2 до линии 4 — две строки (2 и 3).', 'From line 2 to line 4 — two rows (2 and 3).'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'grid'], COLS3, ['grid-template-rows', 'repeat(3, 56px)'], GAP],
        item3: [['grid-row', v]],
        count: 6,
      }),
  },
  {
    id: 'order',
    name: 'order',
    group: 'item',
    scope: 'item',
    initial: '0',
    defaultLabel: '0',
    options: ['-1', '0', '1'],
    desc: L(
      'Меняет порядок автоматического размещения элемента в сетке.',
      'Changes the auto-placement order of an item in the grid.',
    ),
    explain: {
      '-1': L('Элемент встаёт в самую первую ячейку.', 'The item moves into the very first cell.'),
      '0': L('Значение по умолчанию: порядок как в HTML.', 'The default: source order.'),
      '1': L('Элемент уходит в самую последнюю ячейку.', 'The item moves to the very last cell.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'grid'], COLS3, GAP],
        item: [['height', '44px']],
        item3: [['order', v]],
        count: 4,
      }),
  },
];
