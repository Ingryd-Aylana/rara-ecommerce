import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';

import { StoreProvider } from './context/StoreContext.jsx';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

import './ecommerce.css';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const CategoryPage = lazy(() => import('./pages/CategoryPage.jsx'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage.jsx'));
const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage.jsx'));

function PageFallback() {
  return (
    <div className="container" style={{ padding: '48px 0' }}>
      <div className="empty">
        <div className="empty__icon" style={{ fontSize: 24 }}>⏳</div>
        <p className="empty__text">Carregando…</p>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
  return null;
}

function EcommerceLayout() {
  return (
    <div className="site">
      <Header />
      <main className="container main">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <Routes>
          <Route element={<EcommerceLayout />}>
            <Route index element={<HomePage />} />
            <Route path="categoria/:slug" element={<CategoryPage />} />
            <Route path="produto/:id" element={<ProductDetailPage />} />
            <Route path="carrinho" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
          </Route>
        </Routes>
      </StoreProvider>
    </BrowserRouter>
  );

}
