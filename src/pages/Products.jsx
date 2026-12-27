import { useSelector, useDispatch } from 'react-redux';
import { setCategory, setSortBy } from '../store/productSlice';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const dispatch = useDispatch();
  const { items, status, error, searchQuery, selectedCategory, sortBy } = useSelector(
    (state) => state.products
  );

  const categories = ['all', ...new Set(items.map((p) => p.category))];

  let filtered = items.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);

  return (
    <main className="section">
      <div className="toolbar">
        <h2>All Products ({filtered.length})</h2>
        <div className="filters">
          <select value={selectedCategory} onChange={(e) => dispatch(setCategory(e.target.value))}>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
          <select value={sortBy} onChange={(e) => dispatch(setSortBy(e.target.value))}>
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {status === 'loading' && <p className="status">Loading products...</p>}
      {status === 'failed' && <p className="status error">{error}</p>}
      {status === 'succeeded' && filtered.length === 0 && (
        <p className="status">No products match your search.</p>
      )}

      <div className="product-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
