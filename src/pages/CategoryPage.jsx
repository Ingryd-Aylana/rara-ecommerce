import { useParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function CategoryPage() {
  const { slug } = useParams(); // feminino | masculino
  const { products } = useStore();

  const list = products.filter(p => p.category === slug);
  const title = slug === 'feminino' ? 'Moda Feminina' :
                slug === 'masculino' ? 'Moda Masculina' : null;

  if (!title) {
    return (
      <section className="section">
        <h1 className="section__title">Categoria não encontrada</h1>
        <p className="muted">Verifique a URL.</p>
      </section>
    );
  }

  return (
    <section className="section">
      <h1 className="section__title">{title}</h1>
      <p className="muted mb-24">Confira nossa coleção completa</p>
      <div className="grid grid--4">
        {list.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
