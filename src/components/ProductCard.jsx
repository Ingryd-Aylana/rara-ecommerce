import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  const navigate = useNavigate();

  const fmtBRL = useMemo(
    () => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }),
    []
  );

  const handleAdd = (e) => {
    e.preventDefault();   // evita navegar ao clicar dentro do Link
    e.stopPropagation();
    addToCart(product);
    // se quiser mandar para o carrinho: navigate('/carrinho');
  };

  return (
    <article className="card" aria-label={product.name}>
      {/* Tornar o card navegável com Link */}
      <Link to={`/produto/${product.id}`} className="card__link" aria-label={`Ver detalhes de ${product.name}`}>
        <div className="card__media">
          <img
            src={product.image}
            alt={product.name}
            className="card__img"
            loading="lazy"
            onError={(e) => { e.currentTarget.src = '/vite.svg'; }} // troque por um placeholder seu
          />
        </div>

        <div className="card__body">
          <h3 className="card__title">{product.name}</h3>
          <div className="card__row">
            <span className="price">{fmtBRL.format(product.price)}</span>

            {/* Botão separado do Link, mas dentro do card */}
            <button
              type="button"
              onClick={handleAdd}
              className="btn btn--primary btn--sm"
              aria-label={`Adicionar ${product.name} ao carrinho`}
            >
              Adicionar
            </button>
          </div>
        </div>
      </Link>
    </article>
  );
}
