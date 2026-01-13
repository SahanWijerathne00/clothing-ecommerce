import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const logoutHandler = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      className="navbar navbar-expand-lg px-5 py-3 shadow"
      style={{ backgroundColor: "#1f2933" }}
    >
      <Link className="navbar-brand fw-bold fs-4 text-white" to="/">
        ClothingStore
      </Link>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto align-items-center gap-4">
          <li className="nav-item">
            <Link className="nav-link text-white fw-semibold" to="/products">
              🛍️ Products
            </Link>
          </li>

          <li className="nav-item position-relative">
            <Link className="nav-link text-white fw-semibold" to="/cart">
              🛒 Cart
              <span className="badge bg-danger ms-2">{totalItems}</span>
            </Link>
          </li>

          <li className="nav-item">
            <button
              className="btn px-4 py-2 fw-semibold"
              style={{ backgroundColor: "#3b82f6", color: "#fff" }}
              onClick={logoutHandler}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
