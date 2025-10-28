import { ArrowRight } from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const { products } = useStore();
  const featured = useMemo(() => products.filter(p => p.featured).slice(0,6), [products]);

  return (
    <div>
      <section className="hero">
        <div className="hero__tag">🔥 NOVIDADES</div>
        <h1 className="hero__title">Moda que Inspira</h1>
        <p className="hero__subtitle">Descubra as últimas tendências em moda feminina e masculina com até 50% OFF</p>
        <div className="hero__actions">
          <Link to="/categoria/feminino" className="btn btn--invert">
            Ver Feminino <ArrowRight size={20} />
          </Link>
          <Link to="/categoria/masculino" className="btn btn--outline">
            Ver Masculino
          </Link>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title">Mais Vendidos</h2>
        <div className="grid grid--3">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
