import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

const languages = [{ code: 'en', label: 'English' }, { code: 'ar', label: 'العربية' }];

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = i18n.resolvedLanguage === 'ar' ? 'ar' : 'en';
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  const options = useRef([]);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    options.current[languages.findIndex(item => item.code === current)]?.focus();
    const outside = event => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open, current]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function onKeyDown(event) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
    } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      if (!open) { setOpen(true); return; }
      const index = options.current.indexOf(document.activeElement);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? languages.length - 1
        : (index + (event.key === 'ArrowDown' ? 1 : -1) + languages.length) % languages.length;
      options.current[next]?.focus();
    }
  }

  return (
    <div ref={root} className="gov-language-switcher" onKeyDown={onKeyDown}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <button ref={trigger} type="button" className="gov-language-button" aria-label={t('language')}
        aria-haspopup="menu" aria-expanded={open} aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(value => !value)}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>
        </svg>
        <span className="gov-language-code">{current.toUpperCase()}</span>
        <svg className="gov-language-chevron" aria-hidden="true" width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m3 4.5 3 3 3-3" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      {open && <div id={menuId} role="menu" aria-label={t('language')} className="gov-language-menu">
        <div aria-hidden="true" className="gov-language-heading">{t('language')}</div>
        {languages.map((item, index) => (
          <button key={item.code} ref={element => { options.current[index] = element; }} type="button"
            role="menuitemradio" aria-checked={current === item.code} tabIndex={-1}
            className="gov-language-choice" onClick={() => { i18n.changeLanguage(item.code); close(); }}>
            <span className="gov-language-option-code">{item.code.toUpperCase()}</span>
            <span lang={item.code} dir="auto">{item.label}</span>
            {current === item.code && <svg aria-hidden="true" className="gov-language-check" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m3 8 3 3 7-7" strokeLinecap="round" strokeLinejoin="round"/></svg>}
          </button>
        ))}
      </div>}
    </div>
  );
}
