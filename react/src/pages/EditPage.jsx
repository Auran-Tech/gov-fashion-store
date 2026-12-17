import { useTranslation } from 'react-i18next';
import { looks, products, money, originalOfferPrices, latestProductIds } from '../data/products';
import ProductCard from '../components/shop/ProductCard';
import ProductGrid from '../components/shop/ProductGrid';

export default function EditPage({ type }) {
  const {t,i18n}=useTranslation();
  const isOffer = type === 'offers';
  const ids = isOffer ? Object.keys(originalOfferPrices).map(Number) : latestProductIds;
  const shown = ids.map(id => products[id]);
  return <section className="page14 edit17 gov-list-page">
    <div className="crumb14"><a href="#home">{t('copy3')}</a> / {isOffer ? t('offers') : t('newArrivals')}</div>
    <div className={'editbanner17 enter14 ' + (isOffer ? 'sale17' : '')}>
      <div><small>GOV / {isOffer ? t('priceEdit') : t('latestDrop')}</small>
        <h1>{isOffer ? <>{t('copy109')}<br/><em>{t('copy110')}</em></> : <>{t('copy111')}<br/><em>{t('copy112')}</em></>}</h1>
        <p>{isOffer ? t('offerIntro') : t('newIntro')}</p>
        <span className="editcount17">{ids.length} {isOffer ? t('selectedOffers') : t('newPieces')} <span>↘</span></span>
      </div><img src={isOffer ? looks[1].image : looks[2].image} alt={isOffer ? t('casualLook') : t('seasonLook')} />
    </div>
    <div className="editheading17"><div><small>{isOffer ? t('specialPrices') : t('justIn')}</small>
      <h2>{isOffer ? t('offerTitle') : t('dropTitle')}</h2></div>
      <a href="#shop" className="under">{t('copy106')}</a>
    </div>
    <div className="rack editrack17">
      {shown.map(product => <ProductCard key={product.id} product={product} showOffer={isOffer} />)}
    </div>
    {isOffer && <div className="offer-note18">{t('offerNote')}</div>}
    <section className="recommend14"><small>{t('copy107')}</small><h2>{t('copy108')}</h2>
      <ProductGrid products={products.filter(product => !ids.includes(product.id)).slice(0,4)} />
    </section>
  </section>;
}
