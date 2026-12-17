import { useTranslation } from 'react-i18next';
import { flyToCart } from '../animations/flyToCart';
import { useState } from 'react';
import { money, products, sizes } from '../data/products';
import { useStore } from '../store/StoreProvider';
import ProductGrid from '../components/shop/ProductGrid';

export default function ProductPage({ id }) {
  const {t,i18n}=useTranslation();
  const product=products.find(x=>x.id===Number(id));
  const [size,setSize]=useState('M');
  const { addItem, toggleWishlist, wishlist }=useStore();
  if(!product)return <section className="page"><h1>{t('copy1')}</h1><a href="#shop">{t('copy2')}</a></section>;
  return <section className="page14 gov-product-page" key={product.id}>
    <div className="crumb14"><a href="#home">{t('copy3')}</a> / <a href="#shop">{t('copy4')}</a> / {i18n.language==='ar'?product.nameAr:product.name}</div>
    <div className="gov-product-detail"><div className="gov-detail-image"><img src={product.image} alt={i18n.language==='ar'?product.nameAr:product.name}/></div>
      <div className="gov-detail-info"><small>GOV / {t(product.category).toUpperCase()}</small><h1>{i18n.language==='ar'?product.nameAr:product.name}</h1><p>{money(product.price)}</p><p>{t('copy5')}</p>
        <small>{t('copy6')}</small><div className="sizes">{sizes.map(x=><button key={x} className={x===size?'active':''} aria-pressed={x===size} onClick={()=>setSize(x)}>{x}</button>)}</div>
        <button className="primary" onClick={event=>{flyToCart(event.currentTarget.closest('.gov-product-detail')?.querySelector('img'));addItem(product.id,size);}}>{t('add')} · {money(product.price)} ↗</button>
        <button className="under" onClick={()=>toggleWishlist(product.id)}>{wishlist.includes(product.id)?'♥ '+t('unsave'):'♡ '+t('save')}</button>
        <details><summary>{t('copy7')}</summary><p>{t('copy8')}</p></details>
        <details><summary>{t('copy9')}</summary><p>{t('copy10')}</p></details>
      </div></div>
    <section className="recommend14"><h2>{t('copy11')}</h2><ProductGrid products={products.filter(x=>x.id!==product.id).slice(0,4)}/></section>
  </section>;
}
