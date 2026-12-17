import { describe, expect, it } from 'vitest';
import { reducer, CART_KEY, WISHLIST_KEY } from './storeReducer';

const empty = () => ({ cart: [], wishlist: [], order: null });

describe('GOV store reducer', () => {
  it('keeps backward-compatible localStorage keys', () => {
    expect(CART_KEY).toBe('gov11bag');
    expect(WISHLIST_KEY).toBe('gov11wish');
  });

  it('adds items and increments quantity for the same product and size', () => {
    let state = reducer(empty(), { type:'cart/add', id:1, size:'M' });
    state = reducer(state, { type:'cart/add', id:1, size:'M' });
    expect(state.cart).toEqual([{ i:1, s:'M', qty:2 }]);
  });

  it('keeps different sizes as separate entries', () => {
    let state = reducer(empty(), { type:'cart/add', id:1, size:'M' });
    state = reducer(state, { type:'cart/add', id:1, size:'L' });
    expect(state.cart).toHaveLength(2);
  });

  it('removes a cart entry when its quantity becomes zero', () => {
    const state = reducer({ ...empty(), cart:[{i:0,s:'M',qty:1}] }, { type:'cart/quantity', index:0, delta:-1 });
    expect(state.cart).toEqual([]);
  });

  it('toggles wishlist without affecting cart', () => {
    const added = reducer(empty(), { type:'wishlist/toggle', id:3 });
    expect(added.wishlist).toEqual([3]);
    expect(reducer(added, { type:'wishlist/toggle', id:3 }).wishlist).toEqual([]);
  });

  it('clears only the shopping bag on simulated checkout', () => {
    const state={ cart:[{i:2,s:'L',qty:1}], wishlist:[2], order:null };
    const order={id:'GOV-123456',total:1099};
    expect(reducer(state, { type:'order/complete', order })).toEqual({
      cart:[], wishlist:[2], order
    });
  });
});
