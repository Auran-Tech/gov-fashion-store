import { useTranslation } from 'react-i18next';
import { products } from '../data/products';
import { useStore } from '../store/StoreProvider';
import ProductGrid from '../components/shop/ProductGrid';
export default function WishlistPage() {
  const {t,i18n}=useTranslation();
  const { wishlist }=useStore();
  const saved=products.filter(x=>wishlist.includes(x.id));
  return <section className="page14 gov-list-page"><small>{t('copy60')}</small><h1>{t('copy61')}</h1><p>{t('pieces',{count:saved.length})}</p>
    {saved.length?<ProductGrid products={saved}/>:<div className="gov-empty"><h2>{t('copy62')}</h2><p>{t('copy63')}</p><a href="#shop" className="primary">{t('copy24')}</a></div>}
    <section className="recommend14"><h2>{t('copy64')}</h2><ProductGrid products={products.filter(x=>!wishlist.includes(x.id)).slice(0,4)}/></section>
  </section>;
}
