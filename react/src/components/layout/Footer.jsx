import { media } from '../../data/products';

export default function Footer() {
  return <footer>
    <div><img src={media.logo} alt="GOV" /><h2>Style is personal.</h2><p>Made for the way you live.</p></div>
    <div><h3>Discover</h3><a href="#shop">All pieces</a><a href="#new-arrivals">New arrivals</a><a href="#offers">Offers</a><a href="#wishlist">Saved pieces</a></div>
    <div><h3>Your order</h3><a href="#cart">Shopping bag</a><a href="#info">Delivery & returns</a><p>Concept store · Egypt</p></div>
  </footer>;
}
