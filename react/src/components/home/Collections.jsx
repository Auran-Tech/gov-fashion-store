import { useRef } from 'react';
import { media, products } from '../../data/products';
import Icon from '../ui/Icon';
const collections=[['Layers','Outerwear','jacket.jpg'],['Knitwear','Knitwear','knit.jpg'],['Trousers','Trousers','pants.jpg'],['Essentials','Essentials','polo.jpg'],['All','All pieces','campaign.jpg']];
export default function Collections() {
  const rail=useRef(null);
  return <section className="collection-band" id="collections">
    <div className="collection-top"><div><small>02 / EXPLORE THE EDIT</small><h2>Collections.</h2><p className="collection-note">A different mood. A different way to wear GOV.</p></div>
      <div className="arrows"><button onClick={()=>rail.current?.scrollBy({left:-300,behavior:'smooth'})} aria-label="Previous collections"><Icon name="left"/></button><button onClick={()=>rail.current?.scrollBy({left:300,behavior:'smooth'})} aria-label="Next collections"><Icon name="right"/></button></div>
    </div>
    <div className="collection-track" id="collectionTrack" ref={rail}>
      {collections.map(([category,label,image]) => <a className="collection-tile" href={'#shop/'+encodeURIComponent(category)} key={label}>
        <img src={media[image.replace('.jpg','')] || import.meta.env.BASE_URL+'assets/'+image} alt=""/><span><strong>{label}</strong><small>{products.filter(p=>category==='All'||p.category===category).length} pieces</small><i className="collection-arrow"><Icon name="right"/></i></span>
      </a>)}
    </div>
  </section>;
}
