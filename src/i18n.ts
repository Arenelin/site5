import type { Lang, Tab } from './types';

type Dict = Record<string, { ru: string; en: string }>;

const D: Dict = {
  onThisPage: { ru: 'НА ЭТОЙ СТРАНИЦЕ', en: 'ON THIS PAGE' },
  containerProps: { ru: 'Свойства контейнера', en: 'Container properties' },
  itemProps: { ru: 'Свойства элементов', en: 'Item properties' },
  helperFlex: {
    ru: 'Сначала контейнер. Flexbox начинается с `display: flex` у родителя.',
    en: 'Container first. Flexbox starts with `display: flex` on the parent.',
  },
  helperGrid: {
    ru: 'Сначала контейнер. Grid начинается с `display: grid` у родителя.',
    en: 'Container first. Grid starts with `display: grid` on the parent.',
  },
  heroBadge: { ru: 'ИНТЕРАКТИВНЫЙ СПРАВОЧНИК', en: 'INTERACTIVE REFERENCE' },
  h1Flex: { ru: 'Flexbox, наглядно.', en: 'Flexbox, visually.' },
  h1Grid: { ru: 'CSS Grid, наглядно.', en: 'CSS Grid, visually.' },
  subFlex: {
    ru: 'Интерактивная шпаргалка по CSS Flexbox. Меняйте значения. Наблюдайте за раскладкой. Забирайте готовый CSS.',
    en: 'An interactive CSS Flexbox cheatsheet. Change values. Watch the layout. Grab ready-made CSS.',
  },
  subGrid: {
    ru: 'Интерактивная шпаргалка по CSS Grid. Меняйте значения. Наблюдайте за раскладкой. Забирайте готовый CSS.',
    en: 'An interactive CSS Grid cheatsheet. Change values. Watch the layout. Grab ready-made CSS.',
  },
  metaProps: { ru: 'свойств', en: 'properties' },
  metaLive: { ru: 'Живые примеры', en: 'Live examples' },
  metaNoInstall: { ru: 'Без установки', en: 'No install' },
  search: { ru: 'Найти свойство...', en: 'Find a property...' },
  allProps: { ru: 'Все свойства', en: 'All properties' },
  found: { ru: 'Найдено', en: 'Found' },
  empty: { ru: 'Ничего не найдено. Попробуйте другой запрос.', en: 'Nothing found. Try another query.' },
  defaultLabel: { ru: 'По умолчанию', en: 'Default' },
  scopeAll: { ru: 'Все элементы', en: 'All elements' },
  scopeContainer: { ru: 'Контейнер', en: 'Container' },
  scopeItem: { ru: 'Элемент', en: 'Item' },
  result: { ru: 'Результат', en: 'Result' },
  showAxes: { ru: 'Показать оси', en: 'Show axes' },
  showLines: { ru: 'Показать линии', en: 'Show lines' },
  copyCss: { ru: 'Копировать CSS', en: 'Copy CSS' },
  copied: { ru: 'Скопировано', en: 'Copied' },
  reset: { ru: 'Сбросить', en: 'Reset' },
  how: { ru: 'Как это работает', en: 'How it works' },
  changingItem3: { ru: 'Меняем элемент 3', en: 'Changing item 3' },
  betweenRows: { ru: 'между строками', en: 'between rows' },
  betweenItems: { ru: 'между элементами в строке', en: 'between items in a row' },
  betweenCols: { ru: 'между колонками', en: 'between columns' },
  mainAxis: { ru: 'Главная ось', en: 'Main axis' },
  crossAxis: { ru: 'Поперечная ось', en: 'Cross axis' },
  textBefore: { ru: 'Текст перед контейнером', en: 'Text before the container' },
  footerTagline: { ru: 'Меньше догадок. Больше понимания.', en: 'Fewer guesses. More understanding.' },
  rights: { ru: 'Все права защищены.', en: 'All rights reserved.' },
  youtube: { ru: 'Канал на YouTube', en: 'YouTube channel' },
  toTop: { ru: 'Наверх', en: 'Back to top' },
  openMenu: { ru: 'Открыть меню', en: 'Open menu' },
  closeMenu: { ru: 'Закрыть меню', en: 'Close menu' },
  themeToggle: { ru: 'Переключить тему', en: 'Toggle theme' },
};

export const t = (key: keyof typeof D | string, lang: Lang): string => D[key]?.[lang] ?? key;

export const scopeKey = (s: 'all' | 'container' | 'item') =>
  s === 'all' ? 'scopeAll' : s === 'container' ? 'scopeContainer' : 'scopeItem';

export const helperKey = (tab: Tab) => (tab === 'flexbox' ? 'helperFlex' : 'helperGrid');
