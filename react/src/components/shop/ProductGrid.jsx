import ProductCard from './ProductCard';
export default function ProductGrid({ products, className = '' }) {
  return <div className={'rack '+className}>{products.map(product => <ProductCard key={product.id} product={product} />)}</div>;
}
