import { createContext, useContext, useMemo, useState } from 'react';
import { products as baseProducts } from '../data/products';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  const addToCart = (product) => {
    setCart(prev => {
      const found = prev.find(i => i.id === product.id);
      return found
        ? prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { ...product, quantity: 1 }];
    });
  };

  const clearCart = () => setCart([]);

  const cartTotal = useMemo(() => cart.reduce((t, i) => t + (i.price * i.quantity), 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((t, i) => t + i.quantity, 0), [cart]);

  const value = {
    products: baseProducts,
    cart, addToCart, clearCart,
    cartTotal, cartCount,
    menuOpen, setMenuOpen
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
