import { useEffect, useMemo, useState } from 'react';
import { categories, products } from '../../data/products';
import ProductGrid from './ProductGrid';

export default function Catalog({ initialCategory='All' }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  useEffect(() => { setCategory(initialCategory); }, [initialCategory]);
  useEffect(() => {
    const handler = e => setQuery(String(e.detail || ''));
    window.addEventListener('gov:search', handler);
    return () => window.removeEventListener('gov:search', handler);
  }, []);
  const visible = useMemo(() => {
    let items = products.filter(product => (category === 'All' || product.category === category)
      && product.name.toLowerCase().includes(query.trim().toLowerCase()));
    if (sort === 'low') items = [...items].sort((a,b) => a.price-b.price);
    if (sort === 'high') items = [...items].sort((a,b) => b.price-a.price);
    return items;
  }, [category, query, sort]);
  return <section className="section wardrobe11" id="catalog">
    <div className="ward-intro">
      <div><small>03 / THE WARDROBE</small><h2>Pieces to <em>live in.</em></h2></div>
      <div><p>Find your next favourite. Select a size and make it yours, right here.</p><span className="ward-note">DIRECT FROM THE EDIT</span></div>
    </div>
    <div className="ward-shell">
      <aside className="ward-rail"><small>DISCOVER / 01—05</small>
        <div className="catalogbar" role="group" aria-label="Product categories">
          {categories.map(name => <button key={name} className={category===name?'active':''} aria-pressed={category===name} onClick={() => setCategory(name)}>
            {name}<sup>{products.filter(product => name==='All'||product.category===name).length}</sup>
          </button>)}
        </div>
        <div className="rail-caption">THE ART OF<br/><em>EVERYDAY.</em></div>
      </aside>
      <div className="ward-main">
        <div className="wardtools">
          <label>⌕ <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a piece" aria-label="Search products" /></label>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option><option value="low">Price: low first</option><option value="high">Price: high first</option>
          </select>
        </div>
        <div className="rackmeta"><span aria-live="polite">{visible.length} pieces</span><span>CURATED BY GOV</span></div>
        {visible.length ? <ProductGrid products={visible} /> : <p className="empty-products">No pieces match your search.</p>}
      </div>
    </div>
  </section>;
}
