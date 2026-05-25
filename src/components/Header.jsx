import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { itemCount } = useCart();

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo">
          ShopLite
        </Link>
        <nav className="header__nav">
          <NavLink to="/" className="header__link" end>
            Shop
          </NavLink>
          <NavLink to="/cart" className="header__link header__cart-link">
            Cart
            {itemCount > 0 && (
              <span className="header__badge" aria-label={`${itemCount} items in cart`}>
                {itemCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
