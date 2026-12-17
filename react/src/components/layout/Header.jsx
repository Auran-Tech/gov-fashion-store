import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import { useState } from 'react';
import { media } from '../../data/products';
import Icon from '../ui/Icon';
import { useStore } from '../../store/StoreProvider';

export default function Header() {
  const { t }=useTranslation();
  const { cartCount, wishlist } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = () => {
    window.location.hash = 'shop';
    // Wait until the route's catalog has subscribed to the cross-page search event.
    window.setTimeout(() => window.dispatchEvent(new CustomEvent('gov:search', { detail: search })), 30);
    setSearchOpen(false);
  };
  return (
    <>
      <div className="announcement">{t('announcement')}</div>
      <header id="nav">
        <div className="nav-inner">
          <a href="#home" aria-label={t("govHome")}><img src={media.logo} alt="GOV" /></a>
          <nav id="menu" className={mobileOpen ? 'open' : ''} aria-label={t("navigation")}>
            {[['home','home'],['shop','shop'],['newArrivals','new-arrivals'],['offers','offers']].map(([label,route]) =>
              <a key={route} href={'#'+route} onClick={() => setMobileOpen(false)}>{t(label)}</a>)}
          </nav>
          <div className="nav-actions">
            <LanguageSwitcher/>
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label={t("search")}><Icon name="search"/></button>
            <a href="#wishlist" aria-label={t("wishlist")} className="nav-icon-link"><Icon name="heart"/><span>{wishlist.length}</span></a>
            <a href="#cart" data-cart-target aria-label={t("bag")} className="nav-icon-link"><Icon name="bag"/><span>{cartCount}</span></a>
            <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={t("menu")} aria-expanded={mobileOpen}><Icon name="menu"/></button>
          </div>
        </div>
        {searchOpen && <form className="nav-search open" onSubmit={event => { event.preventDefault(); navigate(); }}>
          <input autoFocus value={search} onChange={event => setSearch(event.target.value)} placeholder={t("find")} aria-label={t("searchProducts")} />
          <button type="submit">{t("search")}</button>
        </form>}
      </header>
    </>
  );
}
