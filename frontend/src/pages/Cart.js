import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart, updateCartItemQuantity } = useCart();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    navigate("/checkout"); // Redirect to checkout page
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 fw-bold text-center">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="text-center text-muted">Your cart is empty.</p>
      ) : (
        <div className="card shadow-sm border-0">
          <div className="card-body">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="row align-items-center py-3 border-bottom"
              >
                <div className="col-md-2 text-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="img-fluid rounded"
                    style={{ maxHeight: "80px" }}
                  />
                </div>

                <div className="col-md-3">
                  <h6 className="fw-bold mb-1">{item.name}</h6>
                  <p className="text-muted mb-0">Size: {item.size}</p>
                </div>

                <div className="col-md-3 text-center d-flex align-items-center justify-content-center">
                  <button
                    className="btn btn-sm btn-outline-secondary me-2"
                    onClick={() =>
                      updateCartItemQuantity(
                        item._id,
                        item.size,
                        item.quantity - 1
                      )
                    }
                    disabled={item.quantity === 1}
                  >
                    -
                  </button>
                  <span className="fw-semibold">{item.quantity}</span>
                  <button
                    className="btn btn-sm btn-outline-secondary ms-2"
                    onClick={() =>
                      updateCartItemQuantity(
                        item._id,
                        item.size,
                        item.quantity + 1
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <div className="col-md-2 text-center">
                  <span className="fw-semibold">
                    Rs. {item.price * item.quantity}
                  </span>
                </div>

                <div className="col-md-2 text-center">
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => removeFromCart(item._id, item.size)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="d-flex justify-content-between mt-4">
              <h5 className="fw-bold">Total</h5>
              <h5 className="fw-bold text-primary">Rs. {totalPrice}</h5>
            </div>

            <div className="text-end mt-4">
              <button
                className="btn btn-dark px-5 py-2"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
