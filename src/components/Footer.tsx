import { ArrowUp } from 'lucide-react';
import type { Lang } from '../types';
import { AUTHOR, YOUTUBE_URL } from '../config';
import { t } from '../i18n';

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="footer">
      <div>
        <b>CSS Lab.</b> {t('footerTagline', lang)}
        <div>
          © 2026 {AUTHOR} · {t('rights', lang)}
        </div>
      </div>
      <div className="footer-right">
        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
          {t('youtube', lang)}
        </a>
        <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {t('toTop', lang)} <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
