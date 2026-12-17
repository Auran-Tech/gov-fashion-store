import { money } from '../data/products';
import { useStore } from '../store/StoreProvider';
export default function ConfirmationPage() {
  const { order }=useStore();
  return <section className="page14 gov-list-page"><div className="success14">
    <div className="successmark14">✓</div><small>ORDER CONFIRMED / DEMO</small>
    <h1>It's yours.</h1>
    <p>{order ? 'Demo order '+order.id+' · '+money(order.total) : 'Your demo checkout is complete.'}</p>
    <p>No real purchase or payment occurred.</p><a href="#home" className="primary">Back to GOV ↗</a>
  </div></section>;
}
