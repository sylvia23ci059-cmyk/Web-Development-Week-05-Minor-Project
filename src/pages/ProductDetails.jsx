import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);
  const product = items.find((p) => p.id === Number(id));

  if (status === 'loading') return <p className="status">Loading product...</p>;
  if (!product) return <p className="status">Product not found. <Link to="/products">Go back</Link></p>;

  return (
    <main className="section details-layout">
      <div className="details-image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="details-info">
        <span className="category-tag">{product.category}</span>
        <h1>{product.title}</h1>
        <p className="details-rating">★ {product.rating?.rate} ({product.rating?.count} reviews)</p>
        <p className="details-price">${product.price.toFixed(2)}</p>
        <p className="details-desc">{product.description}</p>
        <div className="details-actions">
          <button onClick={() => dispatch(addToCart(product))} className="btn-primary">
            Add to Cart
          </button>
          <Link to="/cart" className="btn-secondary">View Cart</Link>
        </div>
      </div>
    </main>
  );
}
