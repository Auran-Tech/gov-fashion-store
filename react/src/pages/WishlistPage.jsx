import { products } from '../data/products';
import { useStore } from '../store/StoreProvider';
import ProductGrid from '../components/shop/ProductGrid';
export default function WishlistPage() {
  const { wishlist }=useStore();
  const saved=products.filter(x=>wishlist.includes(x.id));
  return <section className="page14 gov-list-page"><small>YOUR PERSONAL EDIT</small><h1>Saved for later.</h1><p>{saved.length} saved pieces</p>
    {saved.length?<ProductGrid products={saved}/>:<div className="gov-empty"><h2>Make it personal.</h2><p>Save your favourite pieces as you explore.</p><a href="#shop" className="primary">Explore the collection ↗</a></div>}
    <section className="recommend14"><h2>Discover something new.</h2><ProductGrid products={products.filter(x=>!wishlist.includes(x.id)).slice(0,4)}/></section>
  </section>;
}
