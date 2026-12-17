import { useTranslation } from 'react-i18next';
import { money } from '../data/products';
import { useStore } from '../store/StoreProvider';
export default function ConfirmationPage() {
  const {t,i18n}=useTranslation();
  const { order }=useStore();
  return <section className="page14 gov-list-page"><div className="success14">
    <div className="successmark14">✓</div><small>{t('copy50')}</small>
    <h1>{t('copy51')}</h1>
    <p>{order ? t('demoOrder')+' '+order.id+' · '+money(order.total) : t('demoComplete')}</p>
    <p>{t('copy52')}</p><a href="#home" className="primary">{t('copy53')}</a>
  </div></section>;
}
