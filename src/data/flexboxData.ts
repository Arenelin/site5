import type { PropDef } from '../types';
import { L, makeStage, parseGap } from './utils';

const GAP: [string, string] = ['gap', '8px'];
const H220: [string, string] = ['height', '220px'];

export const flexboxProps: PropDef[] = [
  // ───────────── Container ─────────────
  {
    id: 'display',
    name: 'display',
    group: 'container',
    scope: 'all',
    initial: 'flex',
    defaultLabel: 'inline',
    options: ['flex', 'inline-flex'],
    desc: L(
      'Включает flexbox: превращает элемент во flex-контейнер, а его детей — во flex-элементы.',
      'Turns on flexbox: makes an element a flex container and its children flex items.',
    ),
    explain: {
      flex: L(
        'Блочный flex-контейнер: занимает всю доступную ширину и начинается с новой строки.',
        'Block-level flex container: takes the full available width and starts on a new line.',
      ),
      'inline-flex': L(
        'Строчный flex-контейнер: ширина по содержимому, стоит в одной строке с соседним текстом.',
        'Inline-level flex container: sized to its content and sits in line with surrounding text.',
      ),
    },
    stage: (v) =>
      makeStage({
        container: [['display', v], GAP],
        item: [['width', '44px']],
        count: 4,
        preText: true,
      }),
  },
  {
    id: 'flex-direction',
    name: 'flex-direction',
    group: 'container',
    scope: 'container',
    initial: 'row',
    defaultLabel: 'row',
    options: ['row', 'row-reverse', 'column', 'column-reverse'],
    overlayDefault: true,
    desc: L(
      'Задаёт направление главной оси — то есть в какую сторону выстраиваются элементы.',
      'Sets the direction of the main axis — the way items are laid out.',
    ),
    explain: {
      row: L('Главная ось горизонтальная: элементы идут слева направо.', 'The main axis is horizontal: items run left to right.'),
      'row-reverse': L('Горизонтально, но в обратном порядке: справа налево.', 'Horizontal, but reversed: right to left.'),
      column: L('Главная ось вертикальная: элементы идут сверху вниз.', 'The main axis is vertical: items run top to bottom.'),
      'column-reverse': L('Вертикально и в обратном порядке: снизу вверх.', 'Vertical and reversed: bottom to top.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'flex'], ['flex-direction', v], H220, GAP],
        count: 4,
      }),
  },
  {
    id: 'flex-wrap',
    name: 'flex-wrap',
    group: 'container',
    scope: 'container',
    initial: 'nowrap',
    defaultLabel: 'nowrap',
    options: ['nowrap', 'wrap', 'wrap-reverse'],
    desc: L(
      'Разрешает элементам переноситься на новые строки, если им не хватает места.',
      'Lets items wrap onto new lines when they run out of space.',
    ),
    explain: {
      nowrap: L(
        'Все элементы в одну линию. Если места мало и flex-shrink отключён, они вылезают за границы.',
        'All items stay on one line. If space runs out and flex-shrink is off, they overflow.',
      ),
      wrap: L('Лишние элементы переносятся на следующую строку (вниз).', 'Extra items wrap onto the next line (downwards).'),
      'wrap-reverse': L('Перенос в обратную сторону: новые строки появляются выше предыдущих.', 'Wrapping goes the other way: new lines appear above the previous ones.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'flex'], ['flex-wrap', v], ['height', '190px'], GAP],
        item: [['width', '40%'], ['flex-shrink', '0'], ['height', '52px']],
        count: 3,
        scrollX: true,
      }),
  },
  {
    id: 'gap',
    name: 'gap',
    group: 'container',
    scope: 'container',
    initial: 'normal',
    defaultLabel: 'normal',
    options: ['normal', '8px', '24px', '16px 48px'],
    desc: L(
      'Задаёт промежутки между элементами — между строками и между колонками.',
      'Sets the spacing between items — between rows and between columns.',
    ),
    explain: {
      normal: L('Промежутков нет (для flex normal равно 0).', 'No spacing (for flex, normal equals 0).'),
      '8px': L('Одинаковый промежуток 8px и по строкам, и по колонкам.', 'An equal 8px gap between rows and between columns.'),
      '24px': L('Одинаковый промежуток 24px в обе стороны.', 'An equal 24px gap in both directions.'),
      '16px 48px': L(
        'Два значения: первое — row-gap (16px), второе — column-gap (48px).',
        'Two values: the first is row-gap (16px), the second is column-gap (48px).',
      ),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'flex'], ['flex-wrap', 'wrap'], ['gap', v]],
        item: [['width', '40%'], ['height', '48px']],
        count: 4,
        gap: parseGap(v),
      }),
  },
  {
    id: 'justify-content',
    name: 'justify-content',
    group: 'container',
    scope: 'container',
    initial: 'flex-start',
    defaultLabel: 'flex-start',
    options: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'],
    desc: L(
      'Выравнивает элементы вдоль главной оси и распределяет свободное место.',
      'Aligns items along the main axis and distributes the free space.',
    ),
    explain: {
      'flex-start': L('Элементы прижаты к началу главной оси.', 'Items are packed toward the start of the main axis.'),
      'flex-end': L('Элементы прижаты к концу главной оси.', 'Items are packed toward the end of the main axis.'),
      center: L('Элементы собраны в центре.', 'Items are grouped in the center.'),
      'space-between': L('Первый и последний — у краёв, остальное место делится между элементами поровну.', 'First and last sit at the edges; the remaining space is split between items.'),
      'space-around': L('Вокруг каждого элемента одинаковое место: у краёв оно вдвое меньше, чем между элементами.', 'Each item gets equal space around it, so edge gaps are half the gaps between items.'),
      'space-evenly': L('Все промежутки, включая крайние, одинаковые.', 'All gaps, including the edge ones, are equal.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'flex'], ['justify-content', v], H220, GAP],
        item: [['width', '44px'], ['height', '44px']],
        count: 4,
      }),
  },
  {
    id: 'align-items',
    name: 'align-items',
    group: 'container',
    scope: 'container',
    initial: 'stretch',
    defaultLabel: 'stretch',
    options: ['stretch', 'flex-start', 'flex-end', 'center'],
    desc: L(
      'Выравнивает элементы по поперечной оси внутри строки.',
      'Aligns items along the cross axis within their line.',
    ),
    explain: {
      stretch: L('Элементы растягиваются на всю высоту контейнера (если высота не задана).', 'Items stretch to fill the container height (when no height is set).'),
      'flex-start': L('Элементы прижаты к началу поперечной оси (вверх).', 'Items sit at the start of the cross axis (top).'),
      'flex-end': L('Элементы прижаты к концу поперечной оси (вниз).', 'Items sit at the end of the cross axis (bottom).'),
      center: L('Элементы по центру поперечной оси.', 'Items are centered on the cross axis.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'flex'], ['align-items', v], H220, GAP],
        count: 4,
      }),
  },

  // ───────────── Items ─────────────
  {
    id: 'order',
    name: 'order',
    group: 'item',
    scope: 'item',
    initial: '0',
    defaultLabel: '0',
    options: ['-1', '0', '1'],
    desc: L(
      'Меняет порядок элемента без изменения HTML: меньшее значение — раньше.',
      'Changes an item’s position without touching the HTML: lower values come first.',
    ),
    explain: {
      '-1': L('Элемент уходит в самое начало, перед элементами со значением 0.', 'The item jumps to the very start, ahead of items with 0.'),
      '0': L('Значение по умолчанию: порядок совпадает с порядком в HTML.', 'The default: source order is preserved.'),
      '1': L('Элемент уходит в самый конец, после элементов со значением 0.', 'The item moves to the very end, after items with 0.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'flex'], GAP],
        item3: [['order', v]],
        count: 4,
      }),
  },
  {
    id: 'align-self',
    name: 'align-self',
    group: 'item',
    scope: 'item',
    initial: 'auto',
    defaultLabel: 'auto',
    options: ['auto', 'flex-start', 'flex-end', 'center', 'stretch'],
    desc: L(
      'Переопределяет align-items контейнера для одного элемента.',
      'Overrides the container’s align-items for a single item.',
    ),
    explain: {
      auto: L('Берётся значение align-items контейнера.', 'Inherits the container’s align-items.'),
      'flex-start': L('Элемент прижат к началу поперечной оси.', 'The item sits at the start of the cross axis.'),
      'flex-end': L('Элемент прижат к концу поперечной оси.', 'The item sits at the end of the cross axis.'),
      center: L('Элемент по центру поперечной оси.', 'The item is centered on the cross axis.'),
      stretch: L('Элемент растягивается на всю высоту контейнера.', 'The item stretches to the full container height.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'flex'], ['align-items', 'stretch'], H220, GAP],
        item3: [['align-self', v]],
        count: 4,
      }),
  },
  {
    id: 'flex-basis',
    name: 'flex-basis',
    group: 'item',
    scope: 'item',
    initial: 'auto',
    defaultLabel: 'auto',
    options: ['auto', '0', '120px', '50%'],
    desc: L(
      'Задаёт начальный размер элемента вдоль главной оси до распределения места.',
      'Sets an item’s initial size along the main axis before free space is distributed.',
    ),
    explain: {
      auto: L('Значение по умолчанию: размер берётся из width (56px).', 'The default: the size comes from width (56px).'),
      '0': L('flex-basis приоритетнее width: ширина 56px игнорируется, элемент сжимается до минимума содержимого.', 'flex-basis wins over width: the 56px width is ignored and the item shrinks to its minimum content size.'),
      '120px': L('flex-basis приоритетнее width: элемент получает 120px вместо 56px.', 'flex-basis wins over width: the item gets 120px instead of 56px.'),
      '50%': L('flex-basis приоритетнее width: половина ширины контейнера вместо 56px.', 'flex-basis wins over width: half of the container instead of 56px.'),
    },
    stage: (v) =>
      makeStage({
        container: [['display', 'flex'], ['gap', '12px'], ['padding', '16px'], ['height', '220px'], ['align-items', 'center']],
        item: [['width', '56px'], ['min-height', '56px'], ['flex-shrink', '0']],
        item3: [['flex-basis', v]],
        count: 4,
      }),
  },
];
