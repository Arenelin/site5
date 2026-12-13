import type { CSSProperties } from 'react';
import type { Decl, L10n, Stage, StageInput } from '../types';

export const L = (ru: string, en: string): L10n => ({ ru, en });

/** [['flex-wrap','wrap']] -> { flexWrap: 'wrap' } */
export const toStyle = (d: Decl = []): CSSProperties => {
  const o: Record<string, string> = {};
  for (const [k, v] of d) o[k.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())] = v;
  return o as CSSProperties;
};

export const block = (selector: string, d: Decl): string[] => [
  `${selector} {`,
  ...d.map(([k, v]) => `  ${k}: ${v};`),
  '}',
];

export const makeStage = (s: StageInput): Stage => {
  const css = [...block('.container', s.container)];
  if (s.item && s.item.length) css.push('', ...block('.item', s.item));
  if (s.item3 && s.item3.length) css.push('', ...block('.item:nth-child(3)', s.item3));
  return { ...s, css };
};

/** "16px 48px" -> row 16px, col 48px; "normal" -> normal / normal */
export const parseGap = (v: string): { row: string; col: string } => {
  const parts = v.trim().split(/\s+/);
  return { row: parts[0], col: parts[1] ?? parts[0] };
};
