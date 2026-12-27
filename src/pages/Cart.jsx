import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  selectCartTotalItems,
  selectCartTotalPrice,
} from '../store/cartSlice';

export default function Cart() {
  const items = useSelector((state) => state.cart.items);
  const totalItems = useSelector(selectCartTotalItems);
  const totalPrice = useSelector(selectCartTotalPrice);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <main className="section empty-cart">
        <h2>Your cart is empty</h2>
        <p>Add items from the catalog to get started.</p>
        <Link to="/products" className="btn-primary">Browse Products</Link>
      </main>
    );
  }

  return (
    <main className="section">
      <div className="toolbar">
        <h2>Shopping Cart ({totalItems} items)</h2>
        <button onClick={() => dispatch(clearCart())} className="btn-secondary">Clear Cart</button>
      </div>

      <div className="cart-list">
        {items.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div className="cart-item-info">
              <Link to={`/products/${item.id}`}>{item.title}</Link>
              <p>${item.price.toFixed(2)} each</p>
            </div>
            <div className="qty-controls">
              <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
            </div>
            <div className="cart-subtotal">${(item.price * item.quantity).toFixed(2)}</div>
            <button onClick={() => dispatch(removeFromCart(item.id))} className="btn-danger">
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <p>Total Items: <strong>{totalItems}</strong></p>
        <p>Total Price: <strong>${totalPrice.toFixed(2)}</strong></p>
        <button className="btn-primary" onClick={() => alert('Order placed successfully!')}>
          Checkout
        </button>
      </div>
    </main>
  );
}
