import React, { useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();

  // sobe pro topo ao abrir a página
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, []);

  const pid = Number(id);

  // memoiza busca do produto
  const product = useMemo(
    () => products.find(p => Number(p.id) === pid),
    [products, pid]
  );

  // formatador BRL
  const fmtBRL = useMemo(
    () => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }),
    []
  );

  if (!product) {
    return (
      <section className="section">
        <h1 className="section__title">Produto não encontrado</h1>
        <div className="mb-24 muted">Verifique a URL ou volte para a página inicial.</div>
        <Link className="btn btn--primary" to="/">Voltar</Link>
      </section>
    );
  }

  const handleAdd = () => {
    addToCart(product);
  };

  return (
    <section className="section section--product">
      <div className="product">

        {/* Imagem principal com fallback */}
        <div className="product__media">
          <img
            src={product.image}
            alt={`${product.name} - ${product.category === 'feminino' ? 'Feminino' : 'Masculino'}`}
            className="product__img"
            loading="lazy"
            onError={(e) => { e.currentTarget.src = '/vite.svg'; }} // troque por um placeholder seu
          />
        </div>

        {/* Info */}
        <div className="product__info">
          <div className="chip">
            {product.category === 'feminino' ? 'Feminino' : 'Masculino'}
          </div>

          <h1 className="product__title">{product.name}</h1>

          <div className="product__rating" aria-label="Avaliação 5 de 5">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} className="star" />)}
          </div>

          <div className="product__price">{fmtBRL.format(product.price)}</div>

          <div className="product__desc">
            <h3 className="h3">Descrição</h3>
            <p className="muted">{product.description}</p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="btn btn--primary btn--xl"
            aria-label={`Adicionar ${product.name} ao carrinho`}
          >
            Adicionar ao Carrinho
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn--ghost"
          >
            Continuar Comprando
          </button>
        </div>
      </div>
    </section>
  );
}
