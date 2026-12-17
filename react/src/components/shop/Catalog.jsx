import { useTranslation } from 'react-i18next';
import { useEffect, useMemo, useState } from 'react';
import { categories, products } from '../../data/products';
import ProductGrid from './ProductGrid';

export default function Catalog({ initialCategory='All' }) {
  const {t}=useTranslation();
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
      && (product.name+' '+product.nameAr).toLowerCase().includes(query.trim().toLowerCase()));
    if (sort === 'low') items = [...items].sort((a,b) => a.price-b.price);
    if (sort === 'high') items = [...items].sort((a,b) => b.price-a.price);
    return items;
  }, [category, query, sort]);
  return <section className="section wardrobe11" id="catalog">
    <div className="ward-intro">
      <div><small >{t('wardrobe')}</small><h2 >{t('wardTitle')} <em >{t('wardEm')}</em></h2></div>
      <div><p >{t('wardText')}</p><span className="ward-note" >{t('direct')}</span></div>
    </div>
    <div className="ward-shell">
      <aside className="ward-rail"><small >{t('discover')}</small>
        <div className="catalogbar" role="group" aria-label={t("categories")}>
          {categories.map(name => <button key={name} className={category===name?'active':''} aria-pressed={category===name} onClick={() => setCategory(name)}>
            {t(name)}<sup>{products.filter(product => name==='All'||product.category===name).length}</sup>
          </button>)}
        </div>
        <div className="rail-caption" >{t('art')}<br/><em >{t('everyday')}</em></div>
      </aside>
      <div className="ward-main">
        <div className="wardtools">
          <label>⌕ <input value={query} onChange={e => setQuery(e.target.value)} placeholder={t("findPiece")} aria-label={t("searchProducts")} /></label>
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label={t("sort")}>
            <option value="featured" >{t('featured')}</option><option value="low" >{t('low')}</option><option value="high" >{t('high')}</option>
          </select>
        </div>
        <div className="rackmeta"><span aria-live="polite">{t('pieces',{count:visible.length})}</span><span >{t('curated')}</span></div>
        {visible.length ? <ProductGrid products={visible} /> : <p className="empty-products" >{t('empty')}</p>}
      </div>
    </div>
  </section>;
}
