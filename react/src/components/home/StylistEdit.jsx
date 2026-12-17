import { useTranslation } from 'react-i18next';
import { flyToCart } from '../../animations/flyToCart';
import { useState } from 'react';
import { media, products, money, sizes } from '../../data/products';
import { useStore } from '../../store/StoreProvider';

const pieces = [products[1], products[4]];

export default function StylistEdit() {
  const {t,i18n}=useTranslation();
  const [selected, setSelected] = useState({ 1:'M', 4:'M' });
  const [added, setAdded] = useState(false);
  const { addItem } = useStore();

  function addPiece(id, source) {
    flyToCart(source);
    addItem(id, selected[id] || 'M');
  }

  function addBoth(event) {
    event.currentTarget.closest('.feature-copy')?.querySelectorAll('.mini img').forEach(flyToCart);
    pieces.forEach(item => addPiece(item.id));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1100);
  }

  return <section className="feature">
    <div className="feature-photo">
      <div className="feature-title">
        <small>{t('copy85')}</small>
        <h2>The<br/>Stylist’s<br/><em>Edit.</em></h2>
      </div>
      <img src={media.look} alt="Styled forest green outfit" />
      <a className="hot" href="#product/1" style={{ top:'52%', left:'42%' }} aria-label="Find overshirt">+</a>
      <a className="hot" href="#product/4" style={{ top:'77%', left:'68%' }} aria-label="Find trousers">+</a>
    </div>
    <div className="feature-copy">
      <small>{t('copy86')}</small>
      <h2>{t('copy87')}<br/><em>{t('copy88')}</em></h2>
      {pieces.map(item => <div className="mini" key={item.id}>
        <img src={item.image} alt={i18n.language==='ar'?item.nameAr:item.name} />
        <div style={{flex:1}}>{i18n.language==='ar'?item.nameAr:item.name}<br/>{money(item.price)}</div>
        <select value={selected[item.id]} onChange={e => setSelected(previous => ({...previous,[item.id]:e.target.value}))} aria-label={'Size for '+item.name}>
          {sizes.map(size => <option key={size}>{size}</option>)}
        </select>
        <button className="piece-add" aria-label={'Add '+item.name+' to bag'} onClick={event => addPiece(item.id,event.currentTarget.closest('.mini')?.querySelector('img'))}>+</button>
      </div>)}
      <button className="buy" onClick={addBoth}>{added ? t('lookAdded') : t('addBoth')+' · '+money(pieces.reduce((n,p)=>n+p.price,0))} <span>＋</span></button>
    </div>
  </section>;
}
