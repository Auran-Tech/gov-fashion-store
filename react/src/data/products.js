const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

export const products = [
  { id: 0, nameAr: 'هودي أساسي', name: 'Essential Hoodie', price: 899, image: asset('hoodie.jpg'), category: 'Layers' },
  { id: 1, nameAr: 'قميص خارجي أخضر', name: 'Forest Overshirt', price: 1299, image: asset('jacket.jpg'), category: 'Layers' },
  { id: 2, nameAr: 'كنزة مضلعة', name: 'Ribbed Knit', price: 1099, image: asset('sweater.jpg'), category: 'Knitwear' },
  { id: 3, nameAr: 'بولو كلاسيكي', name: 'Classic Polo', price: 799, image: asset('polo.jpg'), category: 'Essentials' },
  { id: 4, nameAr: 'بنطال رملي', name: 'Sand Trousers', price: 999, image: asset('pants.jpg'), category: 'Trousers' },
  { id: 5, nameAr: 'بنطال فحمي', name: 'Charcoal Trousers', price: 999, image: asset('blackpants.jpg'), category: 'Trousers' },
  { id: 6, nameAr: 'بنطال زيتوني', name: 'Olive Trousers', price: 999, image: asset('olivepants.jpg'), category: 'Trousers' }
];

export const originalOfferPrices = { 0: 1099, 3: 999, 5: 1199 };
export const latestProductIds = [6, 5, 4, 3];

export const looks = [
  { id: 0, nameAr: 'الإطلالة اليومية', name: 'The Everyday', products: [1, 4], image: asset('outfit0.jpg') },
  { id: 1, nameAr: 'وقت الراحة', name: 'Off Duty', products: [0, 5], image: asset('outfit1.jpg') },
  { id: 2, nameAr: 'أناقة هادئة', name: 'Quiet Luxury', products: [2, 6], image: asset('outfit2.jpg') }
];
export const media = {
  logo: asset('logo.png'),
  men: asset('men.jpg'),
  women: asset('women.jpg'),
  knit: asset('knit.jpg'),
  look: asset('look.jpg'),
  campaign: asset('campaign.jpg')
};
export const categories = ['All', 'Layers', 'Knitwear', 'Trousers', 'Essentials'];
export const sizes = ['S', 'M', 'L', 'XL'];
export const money = amount => document.documentElement.lang === 'ar' ? amount.toLocaleString('ar-EG') + ' ج.م.' : 'EGP ' + amount.toLocaleString('en-US');
