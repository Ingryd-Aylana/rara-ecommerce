import { ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const { cart, cartTotal } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <section className="section">
        <div className="empty">
          <ShoppingCart size={80} className="empty__icon" />
          <p className="empty__text">Seu carrinho está vazio</p>
          <button onClick={() => navigate('/')} className="btn btn--primary">Ir às Compras</button>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <h1 className="section__title">Meu Carrinho</h1>
      <div className="cart">
        <div className="cart__list">
          {cart.map(item => (
            <div key={item.id} className="cartitem">
              <div className="cartitem__media">
                <img src={item.image} alt={item.name} loading="lazy" width={100} height={100} />
              </div>
              <div className="cartitem__info">
                <h3 className="cartitem__title">{item.name}</h3>
                <p className="muted">Quantidade: {item.quantity}</p>
                <p className="price-sm">R$ {item.price.toFixed(2)} un.</p>
              </div>
              <div className="cartitem__total">R$ {(item.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <aside className="summary">
          <h2 className="h2">Resumo do Pedido</h2>
          <div className="summary__row"><span className="muted">Subtotal</span><span className="strong">R$ {cartTotal.toFixed(2)}</span></div>
          <div className="summary__row"><span className="muted">Frete</span><span className="green strong">Grátis</span></div>
          <div className="summary__total"><span className="strong">Total</span><span className="total">R$ {cartTotal.toFixed(2)}</span></div>
          <button onClick={() => navigate('/checkout')} className="btn btn--primary btn--xl">Finalizar Compra</button>
        </aside>
      </div>
    </section>
  );
}
