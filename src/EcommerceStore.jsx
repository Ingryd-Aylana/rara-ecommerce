import './ecommerce.css';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import './ecommerce.css';


function RouterView() {
  const { currentRoute } = useStore();
  if (currentRoute === 'home') return <HomePage />;
  if (currentRoute === 'feminino') return <CategoryPage category="feminino" />;
  if (currentRoute === 'masculino') return <CategoryPage category="masculino" />;
  if (currentRoute === 'produto') return <ProductDetailPage />;
  if (currentRoute === 'carrinho') return <CartPage />;
  if (currentRoute === 'checkout') return <CheckoutPage />;
  return null;
}

export default function EcommerceStore() {
  return (
    <StoreProvider>
      <div className="site">
        <Header />
        <main className="container main">
          <RouterView />
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
