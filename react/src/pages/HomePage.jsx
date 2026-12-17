import Lookbook from '../components/home/Lookbook';
import Collections from '../components/home/Collections';
import Catalog from '../components/shop/Catalog';
import ProductGrid from '../components/shop/ProductGrid';
import { products } from '../data/products';
import StylistEdit from '../components/home/StylistEdit';
import Icon from '../components/ui/Icon';
import { useStore } from '../store/StoreProvider';

function Pairing() {
  const { cart } = useStore();
  const recent = cart.length ? cart[cart.length-1].i : null;
  const picks=products.filter(p=>p.id!==recent);
  if (recent !== null) picks.sort((a,b)=>Number(a.category===products[recent].category)-Number(b.category===products[recent].category));
  picks.splice(4);
  return <section className="pairing12 section"><div className="ward-intro"><div><small>05 / BETTER TOGETHER</small><h2>Good things <em>pair well.</em></h2></div>
    <p>{recent===null?'Discover pieces to complement your everyday wardrobe.':'Complement your '+products[recent].name+' with these pieces.'}</p></div>
    <ProductGrid products={picks}/></section>;
}
export default function HomePage() {
  return <><Lookbook/><Collections/><Catalog/><StylistEdit/><Pairing/>
    <section className="latest12 section"><div className="ward-intro"><div><small>06 / THE LATEST DROP</small><h2>Fresh <em>perspectives.</em></h2></div><p>Explore the latest additions to the GOV demo edit.</p></div><ProductGrid products={products.slice(-4)}/></section>
    <section className="promise12"><small>07 / THE GOV PROMISE</small><h2>Considered from start to finish.</h2><div className="service-strip"><div><Icon name="truck"/><span><strong>Delivery across Egypt</strong><p>Demo delivery options</p></span></div><div><Icon name="return"/><span><strong>Easy returns</strong><p>Policy to be confirmed</p></span></div><div><Icon name="shield"/><span><strong>Simple checkout</strong><p>Cash on delivery demo</p></span></div><div><Icon name="support"/><span><strong>Find your fit</strong><p>Sizes S–XL</p></span></div></div></section>
  </>;
}
