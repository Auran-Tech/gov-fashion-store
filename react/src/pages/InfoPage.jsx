import { useTranslation } from 'react-i18next';
export default function InfoPage() {
  const {t,i18n}=useTranslation();
  return <section className="page14 gov-list-page">
    <small>{t('copy54')}</small><h1>{t('copy55')}</h1>
    <p>{t('copy56')}</p>
    <details><summary>{t('copy7')}</summary><p>{t('copy57')}</p></details>
    <details><summary>{t('copy58')}</summary><p>{t('copy59')}</p></details>
    <a href="#shop" className="primary">{t('copy24')}</a>
  </section>;
}
