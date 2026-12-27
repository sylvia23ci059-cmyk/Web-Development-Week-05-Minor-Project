import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const { items, status, error } = useSelector((state) => state.products);
  const featured = items.slice(0, 4);

  return (
    <main>
      <section className="hero">
        <h1>Everyday Essentials, Delivered Fast</h1>
        <p>Explore curated electronics, fashion, and lifestyle picks with seamless cart management.</p>
        <Link to="/products" className="btn-primary">Shop All Products</Link>
      </section>

      <section className="section">
        <h2>Featured Products</h2>
        {status === 'loading' && <p className="status">Loading featured products...</p>}
        {status === 'failed' && <p className="status error">{error}</p>}
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
