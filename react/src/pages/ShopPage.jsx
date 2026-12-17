import Catalog from '../components/shop/Catalog';
export default function ShopPage({ category='All' }) {
  return <main className="shop-page"><div className="page gov-page-intro"><small>THE GOV WARDROBE</small><h1>Find your edit.</h1><p>Simple pieces. Personal style.</p></div><Catalog initialCategory={category}/></main>;
}
