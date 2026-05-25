import { formatPrice } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-card__image"
        loading="lazy"
      />
      <div className="product-card__body">
        <h2 className="product-card__name">{product.name}</h2>
        <p className="product-card__price">{formatPrice(product.price)}</p>
        <p className="product-card__description">{product.description}</p>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => addItem(product.id)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
