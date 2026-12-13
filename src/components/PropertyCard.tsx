import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Info, RotateCcw } from 'lucide-react';
import type { Lang, PropDef, Tab } from '../types';
import { scopeKey, t } from '../i18n';
import CodeBlock from './CodeBlock';
import VisualStage from './VisualStage';

interface Props {
  def: PropDef;
  num: number;
  tab: Tab;
  lang: Lang;
  hidden: boolean;
}

export default function PropertyCard({ def, num, tab, lang, hidden }: Props) {
  const [value, setValue] = useState(def.initial);
  const [overlay, setOverlay] = useState(!!def.overlayDefault);
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const stage = useMemo(() => def.stage(value), [def, value]);
  const isItem = def.group === 'item';

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    const text = stage.css.join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        /* ignore */
      }
      ta.remove();
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1500);
  };

  const overlayLabel = t(tab === 'flexbox' ? 'showAxes' : 'showLines', lang);

  return (
    <article className="card" id={`${tab}-${def.id}`} hidden={hidden}>
      <header className="card-head">
        <span className="num">{String(num).padStart(2, '0')}</span>
        <h3 className="pname">{def.name}</h3>
        <span className="scope">{t(scopeKey(def.scope), lang)}</span>
        <span className="default">
          {t('defaultLabel', lang)}
          <b>{def.defaultLabel}</b>
        </span>
      </header>

      <p className="desc">{def.desc[lang]}</p>

      <div className="controls">
        <div className="pills" role="group" aria-label={def.name}>
          {def.options.map((o) => (
            <button key={o} type="button" className={'pill' + (o === value ? ' on' : '')} aria-pressed={o === value} onClick={() => setValue(o)}>
              {o}
            </button>
          ))}
        </div>
        <button type="button" className="reset" title={t('reset', lang)} aria-label={t('reset', lang)} onClick={() => setValue(def.initial)}>
          <RotateCcw size={15} />
        </button>
      </div>

      <div className={'workspace' + (def.wide ? ' stack' : '')}>
        <section className="panel">
          <div className="panel-bar">
            <span className="lbl">
              <span className="dot" /> {t('result', lang)}
            </span>
            <button type="button" role="switch" aria-checked={overlay} className="toggle" onClick={() => setOverlay((v) => !v)}>
              <span className="switch" />
              {overlayLabel}
            </button>
          </div>
          <VisualStage stage={stage} tab={tab} overlay={overlay} isItem={isItem} lang={lang} />
        </section>

        <section className="panel code-panel">
          <div className="panel-bar code-bar">
            <span className="lbl mono">{'</>'} styles.css</span>
            <button type="button" className={'copy-btn' + (copied ? ' ok' : '')} onClick={copy}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? `${t('copied', lang)} ✓` : t('copyCss', lang)}
            </button>
          </div>
          <CodeBlock lines={stage.css} />
        </section>
      </div>

      <div className="how">
        <h4>
          <Info size={15} /> {t('how', lang)}
        </h4>
        <div className="how-grid">
          {def.options.map((o) => (
            <div key={o} className={'how-card' + (o === value ? ' on' : '')}>
              <code>{o}</code>
              <p>{def.explain[o]?.[lang]}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
