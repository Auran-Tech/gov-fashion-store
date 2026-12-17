import { useState } from 'react';
import { media } from '../../data/products';
import Icon from '../ui/Icon';
import { useStore } from '../../store/StoreProvider';

export default function Header() {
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
      <div className="announcement">GOV / THE NEW EDIT &nbsp; ✳ &nbsp; DISCOVER YOUR EVERYDAY</div>
      <header id="nav">
        <div className="nav-inner">
          <a href="#home" aria-label="GOV home"><img src={media.logo} alt="GOV" /></a>
          <nav id="menu" className={mobileOpen ? 'open' : ''} aria-label="Main navigation">
            {[['Home','home'],['Shop','shop'],['New Arrivals','new-arrivals'],['Offers','offers']].map(([label,route]) =>
              <a key={route} href={'#'+route} onClick={() => setMobileOpen(false)}>{label}</a>)}
          </nav>
          <div className="nav-actions">
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><Icon name="search"/></button>
            <a href="#wishlist" aria-label="Wishlist" className="nav-icon-link"><Icon name="heart"/><span>{wishlist.length}</span></a>
            <a href="#cart" aria-label="Shopping bag" className="nav-icon-link"><Icon name="bag"/><span>{cartCount}</span></a>
            <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}><Icon name="menu"/></button>
          </div>
        </div>
        {searchOpen && <form className="nav-search open" onSubmit={event => { event.preventDefault(); navigate(); }}>
          <input autoFocus value={search} onChange={event => setSearch(event.target.value)} placeholder="Find your next piece" aria-label="Search products" />
          <button type="submit">Search</button>
        </form>}
      </header>
    </>
  );
}
