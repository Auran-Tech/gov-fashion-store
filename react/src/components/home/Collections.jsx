import { useTranslation } from 'react-i18next';
import { useRef } from 'react';
import { media, products } from '../../data/products';
import Icon from '../ui/Icon';
const collections=[['Layers','Outerwear','jacket.jpg'],['Knitwear','Knitwear','knit.jpg'],['Trousers','Trousers','pants.jpg'],['Essentials','Essentials','polo.jpg'],['All','All pieces','campaign.jpg']];
export default function Collections() {
  const {t,i18n}=useTranslation();
  const rail=useRef(null);
  return <section className="collection-band" id="collections">
    <div className="collection-top"><div><small>{t('copy75')}</small><h2>{t('copy76')}</h2><p className="collection-note">{t('copy77')}</p></div>
      <div className="arrows"><button onClick={()=>rail.current?.scrollBy({left:i18n.language==='ar'?300:-300,behavior:'smooth'})} aria-label={t('copy114')}><Icon name="left"/></button><button onClick={()=>rail.current?.scrollBy({left:i18n.language==='ar'?-300:300,behavior:'smooth'})} aria-label={t('copy115')}><Icon name="right"/></button></div>
    </div>
    <div className="collection-track" id="collectionTrack" ref={rail}>
      {collections.map(([category,label,image]) => <a className="collection-tile" href={'#shop/'+encodeURIComponent(category)} key={label}>
        <img src={media[image.replace('.jpg','')] || import.meta.env.BASE_URL+'assets/'+image} alt=""/><span><strong>{t(label,{defaultValue:label})}</strong><small>{t('pieces',{count:products.filter(p=>category==='All'||p.category===category).length})}</small><i className="collection-arrow"><Icon name="right"/></i></span>
      </a>)}
    </div>
  </section>;
}
