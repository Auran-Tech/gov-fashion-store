import { flyToCart } from '../../animations/flyToCart';
import { useState } from 'react';
import { looks, products, money, sizes } from '../../data/products';
import { useStore } from '../../store/StoreProvider';

export default function Lookbook() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState({});
  const [added, setAdded] = useState(false);
  const { addItem } = useStore();
  const look = looks[active];
  function addLook(event) {
    event.currentTarget.closest('#outfit')?.querySelectorAll('.mini img').forEach(flyToCart);
    look.products.forEach(id => addItem(id, selected[id] || 'M'));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1100);
  }
  return <section className="hero gov-hero" id="studio" data-look={active}>
    <div className="motion-field" aria-hidden="true"><i/><i/><i/><b/><b/><span>G O V — S T U D I O — G O V</span></div>
    <div className="hero-copy">
      <small><span className="live-dot"/> THE INTERACTIVE EDIT / 2026</small>
      <h1>Style<br/><em>in</em><br/>motion.</h1>
      <p>A new way to discover your wardrobe. Switch the look, find your fit, make it yours.</p>
      <a className="under" href="#shop">Explore the collection ↗</a>
    </div>
    <div className="figure"><div className="model-stage">
      {looks.map(item => <img key={item.id} className={'model '+(item.id===active?'current':'')} src={item.image} alt={item.name} />)}
      <span className="stage-label">GOV / LOOKBOOK 2026</span>
    </div></div>
    <aside className="outfit">
      <small>THE FITTING ROOM / 01—03</small>
      <div className="look-buttons">
        {looks.map(item => <button key={item.id} className={item.id===active?'active':''} aria-pressed={item.id===active} onClick={() => {setActive(item.id);setAdded(false)}}>0{item.id+1}</button>)}
      </div>
      <div id="outfit" aria-live="polite">
        <h3>{look.name}</h3><p>Shop the curated edit.</p>
        {look.products.map(id => { const product=products[id];return <div className="mini" key={id}>
          <img src={product.image} alt={product.name}/><div style={{flex:1}}><a href={'#product/'+id}>{product.name}</a><br/>{money(product.price)}</div>
          <select value={selected[id]||'M'} aria-label={'Size for '+product.name} onChange={e => setSelected(s=>({...s,[id]:e.target.value}))}>{sizes.map(size=><option key={size}>{size}</option>)}</select>
        </div> })}
        <button className="primary" onClick={addLook}>{added?'✓ Look added':'Add the look · '+money(look.products.reduce((sum,id)=>sum+products[id].price,0))}</button>
      </div>
      <div className="look-thumbs">{looks.map(item=><button key={item.id} className={item.id===active?'active':''} onClick={()=>setActive(item.id)}><img src={item.image} alt={item.name}/></button>)}</div>
    </aside>
  </section>;
}
