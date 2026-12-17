import { useTranslation } from 'react-i18next';
import { products, money } from '../data/products';
import { useStore } from '../store/StoreProvider';
import ProductGrid from '../components/shop/ProductGrid';

export function OrderSummary({ checkout=false }) {
  const {t,i18n}=useTranslation();
  const { cart }=useStore();
  const subtotal=cart.reduce((sum,item)=>sum+products[item.i].price*item.qty,0);
  return <aside className="gov-order-summary">
    <small>{t('copy12')}</small>
    <div><span>{t('copy13')}</span><b>{money(subtotal)}</b></div>
    <div><span>{t('copy14')}</span><b>{t('copy15')}</b></div>
    <div className="gov-order-total"><strong>{t('copy16')}</strong><strong>{money(subtotal)}</strong></div>
    {!checkout&&<a href="#checkout" className="primary">{t('copy17')}</a>}
    <p>{t('copy18')}</p>
  </aside>;
}
export default function CartPage() {
  const {t,i18n}=useTranslation();
  const { cart, adjustQuantity, removeItem }=useStore();
  return <section className="page14 gov-list-page">
    <small>{t('copy19')}</small><h1>{t('copy20')}</h1><p>{t('pieces',{count:cart.reduce((n,x)=>n+x.qty,0)})}</p>
    {cart.length ? <div className="gov-cart-layout"><div className="gov-cart-items">
      {cart.map((item,index)=>{const p=products[item.i];return <article className="gov-cart-item" key={p.id+'-'+item.s}>
        <a href={'#product/'+p.id}><img src={p.image} alt={i18n.language==='ar'?p.nameAr:p.name}/></a>
        <div><h3><a href={'#product/'+p.id}>{i18n.language==='ar'?p.nameAr:p.name}</a></h3><p>{t('sizeLabel')} {item.s} · {money(p.price)}</p>
          <div className="quantity14"><button type="button" aria-label={t('copy116')} onClick={()=>adjustQuantity(index,-1)}>−</button><b>{item.qty}</b><button type="button" aria-label={t('copy117')} onClick={()=>adjustQuantity(index,1)}>+</button></div>
          <button className="remove14" onClick={()=>removeItem(index)}>{t('copy21')}</button></div>
        <strong>{money(p.price*item.qty)}</strong>
      </article>})}</div><OrderSummary/></div> :
      <div className="gov-empty"><h2>{t('copy22')}</h2><p>{t('copy23')}</p><a href="#shop" className="primary">{t('copy24')}</a></div>}
    <section className="recommend14"><h2>{t('copy25')}</h2><ProductGrid products={products.filter(x=>!cart.some(item=>item.i===x.id)).slice(0,4)}/></section>
  </section>;
}
