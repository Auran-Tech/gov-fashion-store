import { media, products, money } from '../data/products';
import ProductGrid from '../components/shop/ProductGrid';
export default function EditPage({ type }) {
  const latest=type==='new-arrivals';
  const shown=latest?products.slice(-4):products.filter(p=>p.price<=999);
  return <section className="page14 gov-list-page">
    <div className={'editbanner17 '+(latest?'':'sale17')}>
      <div><small>{latest?'THE LATEST DROP':'THE GOV EDIT / OFFERS'}</small>
        <h1>{latest?'Fresh perspectives.':'Considered pieces.'}</h1>
        <p>{latest?'Discover the latest additions to the GOV demo edit.':'Selected pieces to style your everyday.'}</p></div>
      <img src={latest?media.look:media.campaign} alt="Fashion editorial"/>
    </div>
    <div className="editheading17"><h2>{latest?'New arrivals':'The edit'}</h2><p>{shown.length} pieces</p></div>
    <ProductGrid products={shown} className="editrack17"/>
  </section>;
}
