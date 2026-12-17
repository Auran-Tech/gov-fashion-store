import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';

const StoreContext = createContext(null);
function load(key) {
  try { const value = JSON.parse(localStorage.getItem(key)); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
const initial = () => ({ cart: load('gov11bag'), wishlist: load('gov11wish'), order: null });
function reducer(state, action) {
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
export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initial);
  useEffect(() => { localStorage.setItem('gov11bag', JSON.stringify(state.cart)); }, [state.cart]);
  useEffect(() => { localStorage.setItem('gov11wish', JSON.stringify(state.wishlist)); }, [state.wishlist]);
  const addItem = useCallback((id, size = 'M') => dispatch({ type: 'cart/add', id, size }), []);
  const adjustQuantity = useCallback((index, delta) => dispatch({ type: 'cart/quantity', index, delta }), []);
  const removeItem = useCallback(index => dispatch({ type: 'cart/remove', index }), []);
  const toggleWishlist = useCallback(id => dispatch({ type: 'wishlist/toggle', id }), []);
  const completeOrder = useCallback(order => dispatch({ type: 'order/complete', order }), []);
  const value = useMemo(() => ({
    ...state, addItem, adjustQuantity, removeItem, toggleWishlist, completeOrder,
    cartCount: state.cart.reduce((sum, item) => sum + item.qty, 0)
  }), [state, addItem, adjustQuantity, removeItem, toggleWishlist, completeOrder]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be rendered within StoreProvider');
  return context;
}
