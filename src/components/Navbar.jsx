import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">WOODORA</div>

      <ul className="nav-links">
        <li><Link className="nav-btn" to="/">Home</Link></li>
        <li><Link className="nav-btn" to="/products">Products</Link></li>
        <li><Link className="nav-btn" to="/offers">Offers</Link></li>
        <li><Link className="nav-btn" to="/about">About Us</Link></li>
        <li>
          <Link className="cart-btn" to="/cart">
            <FaShoppingCart />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
