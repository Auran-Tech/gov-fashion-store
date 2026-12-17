import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { reducer, CART_KEY, WISHLIST_KEY } from './storeReducer';

const StoreContext = createContext(null);
function load(key) {
  try { const value = JSON.parse(localStorage.getItem(key)); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
const initial = () => ({ cart: load(CART_KEY), wishlist: load(WISHLIST_KEY), order: null });

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initial);
  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); }, [state.cart]);
  useEffect(() => { localStorage.setItem(WISHLIST_KEY, JSON.stringify(state.wishlist)); }, [state.wishlist]);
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
