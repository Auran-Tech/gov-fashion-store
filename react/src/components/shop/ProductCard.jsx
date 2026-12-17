import { useState } from 'react';
import { money, sizes, originalOfferPrices } from '../../data/products';
import { useStore } from '../../store/StoreProvider';
import Icon from '../ui/Icon';

export default function ProductCard({ product, showOffer = false }) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [expanded, setExpanded] = useState(false);
  const [added, setAdded] = useState(false);
  const { wishlist, toggleWishlist, addItem } = useStore();
  const saved = wishlist.includes(product.id);
  const originalPrice = showOffer ? originalOfferPrices[product.id] : undefined;
  const discount = originalPrice ? Math.round((1-product.price/originalPrice)*100) : 0;
  function add() {
    addItem(product.id, selectedSize);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  }
  return <article className={'tile compact12 ' + (expanded ? '' : 'folded12') + (showOffer ? ' offer17' : '')}>
    {originalPrice && <span className="deal17">−{discount}%</span>}
    <a className="pic" href={'#product/' + product.id}><img src={product.image} alt={product.name} loading="lazy" /></a>
    <button className={'heart '+(saved?'saved':'')} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={saved} onClick={() => toggleWishlist(product.id)}><Icon name="heart"/></button>
    <div className="compact-info">
      <div className="compact-title">
        <div><h3><a href={'#product/'+product.id}>{product.name}</a></h3><b>{money(product.price)}</b>{originalPrice && <del className="old17">{money(originalPrice)}</del>}</div>
        <button className="fold12" aria-label="Toggle purchase options" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? '−' : <Icon name="plus"/>}</button>
      </div>
      <div className="compact-fold">
        <div className="compact-controls">
          <div className="sizes" role="group" aria-label={'Size for '+product.name}>
            {sizes.map(size => <button key={size} type="button" className={size===selectedSize?'active':''} aria-pressed={size===selectedSize} onClick={() => setSelectedSize(size)}>{size}</button>)}
          </div>
          <button className="buy" onClick={add}>{added ? '✓ Added to bag' : 'Add to bag'}</button>
        </div>
      </div>
    </div>
  </article>;
}
