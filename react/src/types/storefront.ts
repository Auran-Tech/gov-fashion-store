export type Language = 'en' | 'ar';
export type Size = 'S' | 'M' | 'L' | 'XL';
export interface CartItem { i: number; s: Size; qty: number }
export interface Product { id: number; name: string; nameAr: string; price: number; image: string; category: string }
export interface DemoOrder { id: string; total: number }
