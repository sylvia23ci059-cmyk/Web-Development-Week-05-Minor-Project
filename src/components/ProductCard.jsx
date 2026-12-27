import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-img-wrap">
        <img src={product.image} alt={product.title} />
      </Link>
      <span className="category-tag">{product.category}</span>
      <Link to={`/products/${product.id}`} className="product-title">
        {product.title}
      </Link>
      <div className="card-meta">
        <strong>${product.price.toFixed(2)}</strong>
        <span>★ {product.rating?.rate ?? '4.0'}</span>
      </div>
      <button onClick={() => dispatch(addToCart(product))} className="btn-primary">
        Add to Cart
      </button>
    </div>
  );
}
