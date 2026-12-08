import React, { useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Tooltip from '@radix-ui/react-tooltip';
import { FiHome, FiFolder, FiUser, FiBriefcase, FiMail, FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';

const pages = [
  ['index', 'Home', 'Domů', FiHome],
  ['works', 'Works', 'Projekty', FiFolder],
  ['about', 'About', 'O mně', FiUser],
  ['pricing', 'Services', 'Služby', FiBriefcase],
  ['contact', 'Contact', 'Kontakt', FiMail],
];

export function Hint({ children, text, side = 'right' }) {
  return <Tooltip.Root>
    <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
    <Tooltip.Portal><Tooltip.Content className="hint" side={side} sideOffset={10} collisionPadding={8}>
      {text}<Tooltip.Arrow />
    </Tooltip.Content></Tooltip.Portal>
  </Tooltip.Root>;
}

export default function Navigation({ page, t, czech, light, toggleLanguage, toggleTheme }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const wide = matchMedia('(min-width: 761px)');
    const close = () => setOpen(false);
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);
  const navLabel = t('Navigation', 'Navigace');
  const themeLabel = light ? t('Use dark theme', 'Tmavý motiv') : t('Use light theme', 'Světlý motiv');
  const languageLabel = czech ? 'Switch to English' : 'Přepnout do češtiny';
  function controls(mobile) {
    return <>
      <nav aria-label={navLabel}>{pages.map(([id, en, cs, Icon]) => {
        const label = t(en, cs);
        const link = <a href={'/' + id + '.html'} aria-current={page === id ? 'page' : undefined}
          aria-label={label} onClick={() => setOpen(false)}><Icon aria-hidden="true"/><span>{label}</span></a>;
        return mobile ? <React.Fragment key={id}>{link}</React.Fragment> : <Hint key={id} text={label}>{link}</Hint>;
      })}</nav>
      <div className="settings">
        <button aria-label={languageLabel} title={languageLabel} onClick={toggleLanguage}>{czech ? 'CZ' : 'EN'}</button>
        <button aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>{light ? <FiSun/> : <FiMoon/>}</button>
      </div>
    </>;
  }
  return <>
    <aside className="dock">{controls(false)}</aside>
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="menu-trigger" aria-label={t('Open menu','Otevřít nabídku')}><FiMenu/></Dialog.Trigger>
      <Dialog.Portal><Dialog.Overlay className="overlay"/><Dialog.Content className="menu-panel" aria-describedby={undefined}>
        <Dialog.Title className="sr">{navLabel}</Dialog.Title>
        <Dialog.Close aria-label={t('Close menu','Zavřít nabídku')}><FiX/></Dialog.Close>
        {controls(true)}
      </Dialog.Content></Dialog.Portal>
    </Dialog.Root>
  </>;
}
