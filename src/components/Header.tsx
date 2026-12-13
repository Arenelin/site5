import { ExternalLink, LayoutGrid, Menu, Moon, Sun } from 'lucide-react';
import type { Lang, Tab, Theme } from '../types';
import { MDN_URL } from '../config';
import { t } from '../i18n';

interface Props {
  tab: Tab;
  setTab: (t: Tab) => void;
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  setLang: (l: Lang) => void;
  onMenu: () => void;
}

export default function Header({ tab, setTab, theme, toggleTheme, lang, setLang, onMenu }: Props) {
  return (
    <header className="hdr">
      <div className="hdr-in">
        <div className="hdr-left">
          <button type="button" className="icon-btn menu-btn" onClick={onMenu} aria-label={t('openMenu', lang)}>
            <Menu size={17} />
          </button>
          <span className="logo" aria-hidden="true">
            <LayoutGrid size={17} />
          </span>
          <span className="brand">CSS Lab.</span>
        </div>

        <nav className="tabs" role="tablist" aria-label="CSS module">
          {(['flexbox', 'grid'] as const).map((k) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={'tab' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>
              {k === 'flexbox' ? 'Flexbox' : 'Grid'}
            </button>
          ))}
        </nav>

        <div className="hdr-right">
          <a className="mdn" href={MDN_URL[tab]} target="_blank" rel="noopener noreferrer">
            <span>MDN</span>
            <ExternalLink size={14} />
          </a>
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={t('themeToggle', lang)} title={t('themeToggle', lang)}>
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <div className="lang" role="group" aria-label="Language">
            <button type="button" className={lang === 'ru' ? 'on' : ''} onClick={() => setLang('ru')}>
              RU
            </button>
            <button type="button" className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>
              EN
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
