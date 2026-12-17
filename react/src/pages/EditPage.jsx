import { looks, products, money, originalOfferPrices, latestProductIds } from '../data/products';
import ProductCard from '../components/shop/ProductCard';
import ProductGrid from '../components/shop/ProductGrid';

export default function EditPage({ type }) {
  const isOffer = type === 'offers';
  const ids = isOffer ? Object.keys(originalOfferPrices).map(Number) : latestProductIds;
  const shown = ids.map(id => products[id]);
  return <section className="page14 edit17 gov-list-page">
    <div className="crumb14"><a href="#home">Home</a> / {isOffer ? 'Offers' : 'New Arrivals'}</div>
    <div className={'editbanner17 enter14 ' + (isOffer ? 'sale17' : '')}>
      <div><small>GOV / {isOffer ? 'THE PRICE EDIT' : 'THE LATEST DROP'}</small>
        <h1>{isOffer ? <>Good style.<br/><em>Better value.</em></> : <>Something<br/><em>new to wear.</em></>}</h1>
        <p>{isOffer ? 'Discover selected pieces at special demo prices.' : 'Fresh additions to the everyday wardrobe.'}</p>
        <span className="editcount17">{ids.length} {isOffer ? 'selected offers' : 'new pieces'} <span>↘</span></span>
      </div><img src={isOffer ? looks[1].image : looks[2].image} alt={isOffer ? 'Selected casual look' : 'New season look'} />
    </div>
    <div className="editheading17"><div><small>{isOffer ? 'SPECIAL PRICES / DEMO' : 'JUST IN / DEMO'}</small>
      <h2>{isOffer ? 'The offer edit.' : 'Discover the drop.'}</h2></div>
      <a href="#shop" className="under">Shop all pieces ↗</a>
    </div>
    <div className="rack editrack17">
      {shown.map(product => <ProductCard key={product.id} product={product} showOffer={isOffer} />)}
    </div>
    {isOffer && <div className="offer-note18">ⓘ Demo offers · Displayed prices apply at checkout.</div>}
    <section className="recommend14"><small>THE CURATED EDIT</small><h2>Keep exploring.</h2>
      <ProductGrid products={products.filter(product => !ids.includes(product.id)).slice(0,4)} />
    </section>
  </section>;
}
