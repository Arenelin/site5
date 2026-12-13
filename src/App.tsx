import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Lang, Tab, Theme } from './types';
import { flexboxProps } from './data/flexboxData';
import { gridProps } from './data/gridData';
import { t } from './i18n';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PropertyCard from './components/PropertyCard';
import Footer from './components/Footer';
import GridIntro from './components/GridIntro';

export default function App() {
  const [tab, setTab] = useState<Tab>('flexbox');
  const [lang, setLang] = useState<Lang>('ru');
  const [theme, setTheme] = useState<Theme>('light');
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  const defs = tab === 'flexbox' ? flexboxProps : gridProps;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const all = useMemo(() => defs.map((def, i) => ({ def, num: i + 1 })), [defs]);
  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () => (q ? all.filter(({ def }) => def.name.includes(q) || def.desc[lang].toLowerCase().includes(q)) : all),
    [all, q, lang],
  );
  const visibleKey = visible.map((v) => v.def.id).join(',');

  // Reset scroll + scroll-spy target when the tab changes.
  useEffect(() => {
    window.scrollTo({ top: 0 });
    setQuery('');
    setActiveId(`${tab}-${defs[0].id}`);
  }, [tab, defs]);

  // Scroll-spy
  useEffect(() => {
    const els = visible
      .map(({ def }) => document.getElementById(`${tab}-${def.id}`))
      .filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const seen = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id));
        const first = els.find((el) => seen.has(el.id));
        if (first) setActiveId(first.id);
      },
      { rootMargin: '-90px 0px -55% 0px', threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, visibleKey]);

  const navigate = (id: string) => {
    setActiveId(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isFlex = tab === 'flexbox';
  const shown = new Set(visible.map((v) => v.def.id));

  return (
    <>
      <Header
        tab={tab}
        setTab={setTab}
        theme={theme}
        toggleTheme={() => setTheme((v) => (v === 'light' ? 'dark' : 'light'))}
        lang={lang}
        setLang={setLang}
        onMenu={() => setMenuOpen((v) => !v)}
      />
      <div className="layout">
        <Sidebar tab={tab} lang={lang} items={visible} activeId={activeId} open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} />

        <main className="main">
          <section className="hero">
            <span className="hero-badge">
              <i /> {t('heroBadge', lang)}
            </span>
            <h1>{t(isFlex ? 'h1Flex' : 'h1Grid', lang)}</h1>
            <p>{t(isFlex ? 'subFlex' : 'subGrid', lang)}</p>
            <div className="meta-badges">
              <span className="meta-chip">
                {defs.length} {t('metaProps', lang)}
              </span>
              <span className="meta-chip">{t('metaLive', lang)}</span>
              <span className="meta-chip">{t('metaNoInstall', lang)}</span>
            </div>
          </section>

          {tab === 'grid' && <GridIntro lang={lang} />}

          <div className="searchbar">
            <label className="search-input">
              <Search size={16} />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('search', lang)} aria-label={t('search', lang)} />
            </label>
            <span className="counter">
              {t(q ? 'found' : 'allProps', lang)}
              <b>{visible.length}</b>
            </span>
          </div>

          <div className="cards">
            {all.map(({ def, num }) => (
              <PropertyCard key={`${tab}-${def.id}`} def={def} num={num} tab={tab} lang={lang} hidden={!shown.has(def.id)} />
            ))}
            {!visible.length && <div className="empty">{t('empty', lang)}</div>}
          </div>

          <Footer lang={lang} />
        </main>
      </div>
    </>
  );
}
