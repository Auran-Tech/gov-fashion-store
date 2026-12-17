import { StoreProvider } from './store/StoreProvider';
import { useHashRoute } from './hooks/useHashRoute';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import EditPage from './pages/EditPage';
import InfoPage from './pages/InfoPage';
import './styles/legacy.css';
import './styles/app.css';

function RouteContent() {
  const route = useHashRoute();
  if (route === 'home') return <HomePage />;
  if (route === 'shop') return <ShopPage />;
  if (route.startsWith('shop/')) return <ShopPage category={route.slice(5)} />;
  if (route.startsWith('product/')) return <ProductPage key={route} id={route.slice(8)} />;
  if (route === 'wishlist') return <WishlistPage />;
  if (route === 'cart') return <CartPage />;
  if (route === 'checkout') return <CheckoutPage />;
  if (route === 'confirmation') return <ConfirmationPage />;
  if (route === 'new-arrivals' || route === 'offers') return <EditPage type={route} />;
  return <InfoPage />;
}

export default function App() {
  return <StoreProvider>
    <Header />
    <main id="app"><RouteContent /></main>
    <Footer />
  </StoreProvider>;
}
