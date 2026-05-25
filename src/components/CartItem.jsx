import { formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";

export default function CartItem({ productId, quantity }) {
  const { getProduct, setQuantity, removeItem } = useCart();
  const product = getProduct(productId);

  if (!product) return null;

  const lineTotal = product.price * quantity;

  return (
    <li className="cart-item">
      <img
        src={product.image}
        alt={product.name}
        className="cart-item__image"
      />
      <div className="cart-item__details">
        <h3 className="cart-item__name">{product.name}</h3>
        <p className="cart-item__price">{formatPrice(product.price)} each</p>
      </div>
      <div className="cart-item__qty">
        <button
          type="button"
          className="btn btn--icon"
          aria-label="Decrease quantity"
          onClick={() => setQuantity(productId, quantity - 1)}
        >
          −
        </button>
        <span className="cart-item__qty-value" aria-live="polite">
          {quantity}
        </span>
        <button
          type="button"
          className="btn btn--icon"
          aria-label="Increase quantity"
          onClick={() => setQuantity(productId, quantity + 1)}
        >
          +
        </button>
      </div>
      <p className="cart-item__total">{formatPrice(lineTotal)}</p>
      <button
        type="button"
        className="btn btn--text cart-item__remove"
        onClick={() => removeItem(productId)}
      >
        Remove
      </button>
    </li>
  );
}
