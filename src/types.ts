export type Lang = 'ru' | 'en';
export type Theme = 'light' | 'dark';
export type Tab = 'flexbox' | 'grid';

export interface L10n {
  ru: string;
  en: string;
}

/** A list of CSS declarations as [property, value] pairs (kebab-case). */
export type Decl = [string, string][];

export interface StageInput {
  container: Decl;
  /** Declarations applied to every `.item`. */
  item?: Decl;
  /** Declarations applied to `.item:nth-child(3)`. */
  item3?: Decl;
  count: number;
  /** Allow horizontal scrolling of the canvas when items overflow. */
  scrollX?: boolean;
  /** Render "text before container" so block vs inline is visible. */
  preText?: boolean;
  /** Live row-gap / column-gap readouts. */
  gap?: { row: string; col: string };
  /** Always render dashed track cells (Grid only). */
  alwaysCells?: boolean;
}

export interface Stage extends StageInput {
  css: string[];
}

export interface PropDef {
  id: string;
  name: string;
  group: 'container' | 'item';
  scope: 'all' | 'container' | 'item';
  /** Value selected on first render and after reset. */
  initial: string;
  /** Value shown in "Default …". */
  defaultLabel: string;
  options: string[];
  desc: L10n;
  explain: Record<string, L10n>;
  /** Stack the result above the code (for previews that need more width). */
  wide?: boolean;
  /** Whether the axes / lines overlay starts enabled. */
  overlayDefault?: boolean;
  stage: (value: string) => Stage;
}
