import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function CheckoutPage() {
  const { clearCart } = useStore();
  const navigate = useNavigate();

  return (
    <section className="section center">
      <div className="thanks">
        <div className="thanks__icon">
          <svg viewBox="0 0 24 24" className="check"><path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/></svg>
        </div>
        <h1 className="section__title">Pedido Recebido!</h1>
        <p className="muted mb-24">Obrigado pela sua compra! Você receberá um e-mail com os detalhes do pedido.</p>
        <div className="order">
          <p className="muted">Número do Pedido</p>
          <p className="order__code">#ORD-{Math.floor(Math.random() * 10000)}</p>
        </div>
        <button
          onClick={() => { clearCart(); navigate('/'); }}
          className="btn btn--primary"
        >
          Voltar à Loja
        </button>
      </div>
    </section>
  );
}
