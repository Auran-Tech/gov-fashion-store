import { useTranslation } from 'react-i18next';
import { media } from '../../data/products';

export default function Footer() {
  const {t,i18n}=useTranslation();
  return <footer>
    <div><img src={media.logo} alt="GOV" /><h2>{t('copy65')}</h2><p>{t('copy66')}</p></div>
    <div><h3>{t('copy67')}</h3><a href="#shop">{t('copy68')}</a><a href="#new-arrivals">{t('copy69')}</a><a href="#offers">{t('copy70')}</a><a href="#wishlist">{t('copy71')}</a></div>
    <div><h3>{t('copy72')}</h3><a href="#cart">{t('copy73')}</a><a href="#info">{t('copy9')}</a><p>{t('copy74')}</p></div>
  </footer>;
}
