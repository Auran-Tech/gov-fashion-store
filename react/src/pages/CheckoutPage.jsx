import { useState } from 'react';
import { money, products } from '../data/products';
import { useStore } from '../store/StoreProvider';
import { OrderSummary } from './CartPage';
const governors=['Cairo','Giza','Alexandria','Qalyubia','Sharqia','Dakahlia','Other'];

export default function CheckoutPage() {
  const { cart, completeOrder }=useStore();
  const [submitted,setSubmitted]=useState(false);
  if(!cart.length) return <section className="page14 gov-list-page">
    <h1>Your bag is empty.</h1><p>Choose pieces before checkout.</p><a href="#shop" className="primary">Explore the collection ↗</a>
  </section>;
  function onSubmit(e) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const total=cart.reduce((sum,x)=>sum+products[x.i].price*x.qty,0);
    completeOrder({id:'GOV-'+Date.now().toString().slice(-6),total});
    setSubmitted(true);
    window.location.hash='confirmation';
  }
  return <section className="page14 gov-list-page">
    <small>THE LAST STEP</small><h1>Make it yours.</h1><p>Guest checkout · no account needed</p>
    <div className="gov-cart-layout">
      <form className="gov-checkout-form" onSubmit={onSubmit}>
        <h3>01 / Contact</h3>
        <div className="gov-form-row"><label>Full name<input name="name" required autoComplete="name" placeholder="Your full name"/></label><label>Phone number<input name="phone" type="tel" required autoComplete="tel" pattern="[+0-9 ()-]{8,20}" placeholder="01XXXXXXXXX"/></label></div>
        <label>Email (optional)<input name="email" type="email" autoComplete="email" placeholder="you@example.com"/></label>
        <h3>02 / Delivery</h3>
        <div className="gov-form-row"><label>Governorate<select name="governorate" defaultValue="" required><option value="">Select governorate</option>{governors.map(g=><option key={g}>{g}</option>)}</select></label><label>City / area<input name="city" required autoComplete="address-level2" placeholder="City or district"/></label></div>
        <label>Street, building & apartment<textarea required name="address" autoComplete="street-address" rows="3" placeholder="Your full delivery address"/></label>
        <label>Delivery notes (optional)<textarea name="notes" rows="2" placeholder="Any helpful directions"/></label>
        <h3>03 / Payment</h3><div className="pay14"><span>♧</span><div><strong>Cash on delivery</strong><p>Simulated payment method</p></div></div>
        <button type="submit" className="primary">Place demo order ↗</button>
        <p className="notice14">This is a demonstration. No real order, payment or delivery will occur. The form is not sent to a server.</p>
      </form>
      <OrderSummary checkout/>
    </div>
  </section>;
}
