import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartTotalItems } from '../store/cartSlice';
import { setSearchQuery } from '../store/productSlice';

export default function Navbar() {
  const totalItems = useSelector(selectCartTotalItems);
  const searchQuery = useSelector((state) => state.products.searchQuery);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    dispatch(setSearchQuery(e.target.value));
    navigate('/products');
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand">ShopEase</Link>
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleSearch}
        className="search-input"
      />
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart" className="cart-link">
          Cart <span className="badge">{totalItems}</span>
        </Link>
      </nav>
    </header>
  );
}
