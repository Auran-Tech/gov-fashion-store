import { useTranslation } from 'react-i18next';
import Catalog from '../components/shop/Catalog';
export default function ShopPage({ category='All' }) {
  const {t}=useTranslation();
  return <div className="shop-page"><div className="page gov-page-intro"><small>{t('shopIntro')}</small><h1>{t('shopTitle')}</h1><p>{t('shopSubtitle')}</p></div><Catalog initialCategory={category}/></div>;
}
