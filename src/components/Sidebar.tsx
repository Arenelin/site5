import { ArrowRight, Zap } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Lang, PropDef, Tab } from '../types';
import { AUTHOR, HANDLE, VERSION } from '../config';
import { helperKey, t } from '../i18n';

interface Item {
  def: PropDef;
  num: number;
}

interface Props {
  tab: Tab;
  lang: Lang;
  items: Item[];
  activeId: string;
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

const renderCode = (s: string): ReactNode[] =>
  s.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : <span key={i}>{part}</span>));

export default function Sidebar({ tab, lang, items, activeId, open, onClose, onNavigate }: Props) {
  const groups: { key: 'containerProps' | 'itemProps'; group: 'container' | 'item' }[] = [
    { key: 'containerProps', group: 'container' },
    { key: 'itemProps', group: 'item' },
  ];

  return (
    <>
      <div className={'backdrop' + (open ? ' open' : '')} onClick={onClose} />
      <aside className={'sidebar' + (open ? ' open' : '')} aria-label={t('onThisPage', lang)}>
        <div>
          <div className="side-title">{t('onThisPage', lang)}</div>
          {groups.map(({ key, group }) => {
            const list = items.filter((i) => i.def.group === group);
            if (!list.length) return null;
            return (
              <div className="side-group" key={key}>
                <h3>{t(key, lang)}</h3>
                {list.map(({ def, num }) => {
                  const id = `${tab}-${def.id}`;
                  const on = activeId === id;
                  return (
                    <button key={id} type="button" className={'side-link' + (on ? ' on' : '')} onClick={() => onNavigate(id)} aria-current={on ? 'true' : undefined}>
                      <span>
                        <span style={{ opacity: 0.5, marginRight: 8 }}>{String(num).padStart(2, '0')}</span>
                        {def.name}
                      </span>
                      {on && <ArrowRight size={14} />}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="helper">
          <Zap size={16} />
          <div>{renderCode(t(helperKey(tab), lang))}</div>
        </div>

        <div className="side-meta">
          <div className="row">
            <span className="meta-badge">{'{}'} {tab === 'flexbox' ? 'CSS FLEXBOX' : 'CSS GRID'}</span>
            <span>{VERSION}</span>
          </div>
          <div>{HANDLE}</div>
          <div>© 2026 {AUTHOR}</div>
        </div>
      </aside>
    </>
  );
}
