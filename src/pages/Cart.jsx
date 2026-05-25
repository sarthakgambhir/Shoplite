import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, subtotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <main className="page">
        <h1 className="page__title">Your Cart</h1>
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/" className="btn btn--primary">
            Continue shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="cart-header">
        <h1 className="page__title">Your Cart</h1>
        <button type="button" className="btn btn--text" onClick={clearCart}>
          Clear cart
        </button>
      </div>
      <ul className="cart-list">
        {items.map((item) => (
          <CartItem
            key={item.productId}
            productId={item.productId}
            quantity={item.quantity}
          />
        ))}
      </ul>
      <div className="cart-summary">
        <p className="cart-summary__label">Subtotal</p>
        <p className="cart-summary__total">{formatPrice(subtotal)}</p>
      </div>
    </main>
  );
}
