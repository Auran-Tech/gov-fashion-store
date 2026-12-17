import { products, money } from '../data/products';
import { useStore } from '../store/StoreProvider';
import ProductGrid from '../components/shop/ProductGrid';

export function OrderSummary({ checkout=false }) {
  const { cart }=useStore();
  const subtotal=cart.reduce((sum,item)=>sum+products[item.i].price*item.qty,0);
  return <aside className="gov-order-summary">
    <small>YOUR EDIT / ORDER SUMMARY</small>
    <div><span>Subtotal</span><b>{money(subtotal)}</b></div>
    <div><span>Delivery</span><b>Calculated at checkout</b></div>
    <div className="gov-order-total"><strong>Total</strong><strong>{money(subtotal)}</strong></div>
    {!checkout&&<a href="#checkout" className="primary">Proceed to checkout ↗</a>}
    <p>Demo store. No real purchases or payments.</p>
  </aside>;
}
export default function CartPage() {
  const { cart, adjustQuantity, removeItem }=useStore();
  return <section className="page14 gov-list-page">
    <small>THE FINAL EDIT</small><h1>Your bag.</h1><p>{cart.reduce((n,x)=>n+x.qty,0)} pieces selected</p>
    {cart.length ? <div className="gov-cart-layout"><div className="gov-cart-items">
      {cart.map((item,index)=>{const p=products[item.i];return <article className="gov-cart-item" key={p.id+'-'+item.s}>
        <a href={'#product/'+p.id}><img src={p.image} alt={p.name}/></a>
        <div><h3><a href={'#product/'+p.id}>{p.name}</a></h3><p>Size {item.s} · {money(p.price)}</p>
          <div className="quantity14"><button type="button" aria-label="Decrease quantity" onClick={()=>adjustQuantity(index,-1)}>−</button><b>{item.qty}</b><button type="button" aria-label="Increase quantity" onClick={()=>adjustQuantity(index,1)}>+</button></div>
          <button className="remove14" onClick={()=>removeItem(index)}>Remove</button></div>
        <strong>{money(p.price*item.qty)}</strong>
      </article>})}</div><OrderSummary/></div> :
      <div className="gov-empty"><h2>A little room for style.</h2><p>Your shopping bag is empty.</p><a href="#shop" className="primary">Explore the collection ↗</a></div>}
    <section className="recommend14"><h2>Complete your edit.</h2><ProductGrid products={products.filter(x=>!cart.some(item=>item.i===x.id)).slice(0,4)}/></section>
  </section>;
}
