import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { reducer, CART_KEY, WISHLIST_KEY } from './storeReducer.js';

const empty = () => ({ cart: [], wishlist: [], order: null });

describe('GOV store reducer', () => {
  it('keeps backward-compatible localStorage keys', () => {
    assert.equal(CART_KEY, 'gov11bag');
    assert.equal(WISHLIST_KEY, 'gov11wish');
  });

  it('adds items and increments quantity for the same product and size', () => {
    let state = reducer(empty(), { type:'cart/add', id:1, size:'M' });
    state = reducer(state, { type:'cart/add', id:1, size:'M' });
    assert.deepEqual(state.cart, [{ i:1, s:'M', qty:2 }]);
  });

  it('keeps different sizes as separate entries', () => {
    let state = reducer(empty(), { type:'cart/add', id:1, size:'M' });
    state = reducer(state, { type:'cart/add', id:1, size:'L' });
    assert.equal(state.cart.length, 2);
  });

  it('removes a cart entry when its quantity becomes zero', () => {
    const state = reducer({ ...empty(), cart:[{i:0,s:'M',qty:1}] }, { type:'cart/quantity', index:0, delta:-1 });
    assert.deepEqual(state.cart, []);
  });

  it('toggles wishlist without affecting cart', () => {
    const added = reducer(empty(), { type:'wishlist/toggle', id:3 });
    assert.deepEqual(added.wishlist, [3]);
    assert.deepEqual(reducer(added, { type:'wishlist/toggle', id:3 }).wishlist, []);
  });

  it('clears only the shopping bag on simulated checkout', () => {
    const state={ cart:[{i:2,s:'L',qty:1}], wishlist:[2], order:null };
    const order={id:'GOV-123456',total:1099};
    assert.deepEqual(reducer(state, { type:'order/complete', order }), {
      cart:[], wishlist:[2], order
    });
  });
});
