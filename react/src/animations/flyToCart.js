import { gsap } from 'gsap';
export function flyToCart(source) {
  const target=document.querySelector('[data-cart-target]');
  if (!source || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const a=source.getBoundingClientRect(), b=target.getBoundingClientRect();
  if (!a.width || !b.width) return;
  const image=source.cloneNode(true);
  image.removeAttribute('id'); image.dataset.flyToCart='true'; image.setAttribute('aria-hidden','true');
  Object.assign(image.style,{position:'fixed',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px',objectFit:'cover',pointerEvents:'none',zIndex:2000,margin:'0',borderRadius:'8px'});
  document.body.append(image);
  gsap.to(image,{x:b.left+b.width/2-a.left-a.width/2,y:b.top+b.height/2-a.top-a.height/2,scale:0.08,opacity:0.25,duration:0.7,ease:'power2.inOut',onComplete:()=>{image.remove();gsap.fromTo(target,{scale:1.18},{scale:1,duration:0.3,overwrite:'auto'});}});
}
