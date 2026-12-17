import { useTranslation } from 'react-i18next';
import { money, products } from '../data/products';
import { useStore } from '../store/StoreProvider';
import { OrderSummary } from './CartPage';
const governors=['Cairo','Giza','Alexandria','Qalyubia','Sharqia','Dakahlia','Other'];

export default function CheckoutPage() {
  const {t,i18n}=useTranslation();
  const { cart, completeOrder }=useStore();
  if(!cart.length) return <section className="page14 gov-list-page">
    <h1>{t('copy26')}</h1><p>{t('copy27')}</p><a href="#shop" className="primary">{t('copy24')}</a>
  </section>;
  function onSubmit(e) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const total=cart.reduce((sum,x)=>sum+products[x.i].price*x.qty,0);
    completeOrder({id:'GOV-'+Date.now().toString().slice(-6),total});
    window.location.hash='confirmation';
  }
  return <section className="page14 gov-list-page">
    <small>{t('copy28')}</small><h1>{t('copy29')}</h1><p>{t('copy30')}</p>
    <div className="gov-cart-layout">
      <form className="gov-checkout-form" onSubmit={onSubmit} onInvalid={event=>{const input=event.target;input.setCustomValidity(t(input.validity.valueMissing?'requiredField':input.type==='email'?'invalidEmail':'invalidPhone'));}} onInput={event=>event.target.setCustomValidity('')}>
        <h3>{t('copy31')}</h3>
        <div className="gov-form-row"><label>{t('copy32')}<input name="name" required autoComplete="name" placeholder={t('copy34')}/></label><label>{t('copy33')}<input name="phone" type="tel" required autoComplete="tel" pattern={String.raw`[+0-9 \(\)\-]{8,20}`} placeholder="01XXXXXXXXX"/></label></div>
        <label>{t('copy35')}<input name="email" type="email" autoComplete="email" placeholder="you@example.com"/></label>
        <h3>{t('copy36')}</h3>
        <div className="gov-form-row"><label>{t('copy37')}<select name="governorate" defaultValue="" required><option value="">{t('copy38')}</option>{governors.map(g=><option key={g} value={g}>{t(g)}</option>)}</select></label><label>{t('copy39')}<input name="city" required autoComplete="address-level2" placeholder={t('copy40')}/></label></div>
        <label>{t('copy41')}<textarea required name="address" autoComplete="street-address" rows="3" placeholder={t('copy42')}/></label>
        <label>{t('copy43')}<textarea name="notes" rows="2" placeholder={t('copy44')}/></label>
        <h3>{t('copy45')}</h3><div className="pay14"><span>♧</span><div><strong>{t('copy46')}</strong><p>{t('copy47')}</p></div></div>
        <button type="submit" className="primary">{t('copy48')}</button>
        <p className="notice14">{t('copy49')}</p>
      </form>
      <OrderSummary checkout/>
    </div>
  </section>;
}
