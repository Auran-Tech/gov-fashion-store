import { flyToCart } from '../animations/flyToCart';
import { useState } from 'react';
import { money, products, sizes } from '../data/products';
import { useStore } from '../store/StoreProvider';
import ProductGrid from '../components/shop/ProductGrid';

export default function ProductPage({ id }) {
  const product=products.find(x=>x.id===Number(id));
  const [size,setSize]=useState('M');
  const { addItem, toggleWishlist, wishlist }=useStore();
  if(!product)return <section className="page"><h1>Piece not found.</h1><a href="#shop">Back to shop ↗</a></section>;
  return <section className="page14 gov-product-page" key={product.id}>
    <div className="crumb14"><a href="#home">Home</a> / <a href="#shop">Shop</a> / {product.name}</div>
    <div className="gov-product-detail"><div className="gov-detail-image"><img src={product.image} alt={product.name}/></div>
      <div className="gov-detail-info"><small>GOV / {product.category.toUpperCase()}</small><h1>{product.name}</h1><p>{money(product.price)}</p><p>Everyday style, curated by GOV. Concept product for this interactive storefront.</p>
        <small>SELECT SIZE</small><div className="sizes">{sizes.map(x=><button key={x} className={x===size?'active':''} aria-pressed={x===size} onClick={()=>setSize(x)}>{x}</button>)}</div>
        <button className="primary" onClick={event=>{flyToCart(event.currentTarget.closest('.gov-product-detail')?.querySelector('img'));addItem(product.id,size);}}>Add to bag · {money(product.price)} ↗</button>
        <button className="under" onClick={()=>toggleWishlist(product.id)}>{wishlist.includes(product.id)?'♥ Saved piece':'♡ Save piece'}</button>
        <details><summary>Size & sizing</summary><p>Sample sizes S–XL. Final measurements supplied by the store.</p></details>
        <details><summary>Delivery & returns</summary><p>Demo policy only.</p></details>
      </div></div>
    <section className="recommend14"><h2>You may also like.</h2><ProductGrid products={products.filter(x=>x.id!==product.id).slice(0,4)}/></section>
  </section>;
}
