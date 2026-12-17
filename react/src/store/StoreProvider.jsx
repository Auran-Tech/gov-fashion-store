import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { reducer, CART_KEY, WISHLIST_KEY } from './storeReducer';
function legacy(key) {
  try { const value=JSON.parse(localStorage.getItem(key)); return Array.isArray(value)?value:[]; }
  catch { return []; }
}
export const useShopStore=create(persist((set)=>({
  cart:legacy(CART_KEY), wishlist:legacy(WISHLIST_KEY), order:null,
  addItem:(id,size='M')=>set(state=>reducer(state,{type:'cart/add',id,size})),
  adjustQuantity:(index,delta)=>set(state=>reducer(state,{type:'cart/quantity',index,delta})),
  removeItem:index=>set(state=>reducer(state,{type:'cart/remove',index})),
  toggleWishlist:id=>set(state=>reducer(state,{type:'wishlist/toggle',id})),
  completeOrder:order=>set(state=>reducer(state,{type:'order/complete',order}))
}),{name:'gov-store-v1',storage:createJSONStorage(()=>localStorage),
  partialize:({cart,wishlist})=>({cart,wishlist})}));
export function StoreProvider({children}) { return children; }
export function useStore() {
  const state=useShopStore();
  return {...state,cartCount:state.cart.reduce((sum,item)=>sum+item.qty,0)};
}
