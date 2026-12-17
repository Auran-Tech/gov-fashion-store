import Lookbook from '../components/home/Lookbook';
import Collections from '../components/home/Collections';
import Catalog from '../components/shop/Catalog';
import ProductGrid from '../components/shop/ProductGrid';
import { media, products, money, looks } from '../data/products';
import { useStore } from '../store/StoreProvider';

function Editorial() {
  return <section className="editorial gov-editorial"><img src={media.campaign} alt="GOV seasonal campaign"/>
    <div><small>04 / THE SIGNATURE EDIT</small><h2>Wear the moment.</h2><p>Considered essentials for every kind of day.</p><a className="primary" href="#new-arrivals">Discover the edit ↗</a></div>
  </section>;
}
function Pairing() {
  const { cart } = useStore();
  const recent = cart.length ? cart[cart.length-1].i : null;
  const picks=products.filter(p=>p.id!==recent).slice(0,4);
  return <section className="pairing12 section"><div className="ward-intro"><div><small>05 / BETTER TOGETHER</small><h2>Good things <em>pair well.</em></h2></div>
    <p>{recent===null?'Discover pieces to complement your everyday wardrobe.':'Complement your '+products[recent].name+' with these pieces.'}</p></div>
    <ProductGrid products={picks}/></section>;
}
export default function HomePage() {
  return <><Lookbook/><Collections/><Catalog/><Editorial/><Pairing/>
    <section className="latest12 section"><div className="ward-intro"><div><small>06 / THE LATEST DROP</small><h2>Fresh <em>perspectives.</em></h2></div><p>Explore the latest additions to the GOV demo edit.</p></div><ProductGrid products={products.slice(-4)}/></section>
    <section className="promise12"><small>07 / THE GOV PROMISE</small><h2>Considered from start to finish.</h2><div className="benefits"><div><strong>Everyday essentials</strong><p>Timeless pieces for your wardrobe.</p></div><div><strong>Discover your look</strong><p>Explore fit and outfit combinations.</p></div><div><strong>Demo checkout</strong><p>No real purchases or payments.</p></div></div></section>
  </>;
}
