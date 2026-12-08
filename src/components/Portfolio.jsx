import React, { useEffect, useState } from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import Navigation from './Navigation';
import { Home, Works, About, Services, Contact } from './Pages';

const pages = { index: Home, works: Works, about: About, pricing: Services, contact: Contact };
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Controls also work without storage. */ }
}
export default function Portfolio({ page }) {
  const [czech, setCzech] = useState(false);
  const [light, setLight] = useState(false);
  useEffect(() => {
    try {
      const cs = localStorage.getItem('lang') === 'cz';
      setCzech(cs);
      document.documentElement.lang = cs ? 'cs' : 'en';
    } catch {}
    setLight(document.documentElement.dataset.theme === 'light');
  }, []);
  function toggleLanguage() {
    setCzech(!czech);
    document.documentElement.lang = czech ? 'en' : 'cs';
    save('lang', czech ? 'en' : 'cz');
  }
  function toggleTheme() {
    const theme = light ? 'dark' : 'light';
    setLight(!light);
    document.documentElement.dataset.theme = theme;
    save('portfolio-theme', theme);
  }
  const t = (en, cs) => czech ? cs : en;
  const Page = pages[page];
  return <Tooltip.Provider delayDuration={100}>
    <a className="skip" href="#main">{t('Skip to content','Přejít na obsah')}</a>
    <Navigation {...{page, t, czech, light, toggleLanguage, toggleTheme}}/>
    <main id="main" tabIndex="-1"><Page t={t} czech={czech}/></main>
  </Tooltip.Provider>;
}
