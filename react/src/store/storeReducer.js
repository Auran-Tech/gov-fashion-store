export const CART_KEY = 'gov11bag';
export const WISHLIST_KEY = 'gov11wish';
export function reducer(state, action) {
  switch (action.type) {
    case 'cart/add': {
      const { id, size } = action;
      const found = state.cart.find(x => x.i === id && x.s === size);
      return { ...state, cart: found
        ? state.cart.map(x => x === found ? { ...x, qty: x.qty + 1 } : x)
        : [...state.cart, { i: id, s: size, qty: 1 }] };
    }
    case 'cart/quantity': return { ...state, cart: state.cart.map((x, i) =>
      i === action.index ? { ...x, qty: x.qty + action.delta } : x).filter(x => x.qty > 0) };
    case 'cart/remove': return { ...state, cart: state.cart.filter((_, i) => i !== action.index) };
    case 'wishlist/toggle': return { ...state, wishlist: state.wishlist.includes(action.id)
      ? state.wishlist.filter(id => id !== action.id) : [...state.wishlist, action.id] };
    case 'order/complete': return { ...state, cart: [], order: action.order };
    default: return state;
  }
}
