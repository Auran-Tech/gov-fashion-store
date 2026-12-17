import { useTranslation } from 'react-i18next';
import Lookbook from '../components/home/Lookbook';
import Collections from '../components/home/Collections';
import Catalog from '../components/shop/Catalog';
import ProductGrid from '../components/shop/ProductGrid';
import { products } from '../data/products';
import StylistEdit from '../components/home/StylistEdit';
import Icon from '../components/ui/Icon';
import { useStore } from '../store/StoreProvider';

function Pairing() {
  const {t,i18n}=useTranslation();
  const { cart } = useStore();
  const recent = cart.length ? cart[cart.length-1].i : null;
  const picks=products.filter(p=>p.id!==recent);
  if (recent !== null) picks.sort((a,b)=>Number(a.category===products[recent].category)-Number(b.category===products[recent].category));
  picks.splice(4);
  return <section className="pairing12 section"><div className="ward-intro"><div><small>{t('copy89')}</small><h2>{t('copy90')}<em>{t('copy91')}</em></h2></div>
    <p>{recent===null?t('pairDefault'):t('pairWith',{name:i18n.language==='ar'?products[recent].nameAr:products[recent].name})}</p></div>
    <ProductGrid products={picks}/></section>;
}
export default function HomePage() {
  const {t,i18n}=useTranslation();
  return <><Lookbook/><Collections/><Catalog/><StylistEdit/><Pairing/>
    <section className="latest12 section"><div className="ward-intro"><div><small>{t('copy92')}</small><h2>{t('copy93')}<em>{t('copy94')}</em></h2></div><p>{t('copy95')}</p></div><ProductGrid products={products.slice(-4)}/></section>
    <section className="promise12"><small>{t('copy96')}</small><h2>{t('copy97')}</h2><div className="service-strip"><div><Icon name="truck"/><span><strong>{t('copy98')}</strong><p>{t('copy99')}</p></span></div><div><Icon name="return"/><span><strong>{t('copy100')}</strong><p>{t('copy101')}</p></span></div><div><Icon name="shield"/><span><strong>{t('copy102')}</strong><p>{t('copy103')}</p></span></div><div><Icon name="support"/><span><strong>{t('copy104')}</strong><p>{t('copy105')}</p></span></div></div></section>
  </>;
}
