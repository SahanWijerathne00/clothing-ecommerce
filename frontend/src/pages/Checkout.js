import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cartItems } = useCart();
  const { clearCart } = useCart();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const generateReference = () => {
    const random = Math.floor(100000 + Math.random() * 900000);
    return `#ORD${random}`;
  };

  const handlePlaceOrder = () => {
    navigate("/receipt", {
      state: {
        cartItems,
        totalPrice,
        orderRef: generateReference(),
        orderDate: new Date(),
      },
    });
    clearCart();
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3 className="text-muted">Your cart is empty!</h3>
        <button className="btn btn-dark mt-3" onClick={() => navigate("/")}>
          Go Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div
        className="card shadow-sm border p-3"
        style={{ maxWidth: "800px", margin: "0 auto" }}
      >
        <h4 className="text-center fw-bold mb-3">Checkout</h4>

        <div className="list-group mb-3">
          {cartItems.map((item, idx) => (
            <div
              key={idx}
              className="list-group-item d-flex justify-content-between align-items-center py-2"
            >
              <div>
                <div className="fw-semibold fs-6">{item.name}</div>
                <small className="text-muted">
                  Size: {item.size} | Qty: {item.quantity}
                </small>
              </div>
              <div className="fw-bold">Rs. {item.price * item.quantity}</div>
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-between border-top pt-2 mb-3">
          <span className="fw-bold">Total</span>
          <span className="fw-bold">Rs. {totalPrice}</span>
        </div>

        <div className="text-center">
          <button
            className="btn btn-primary px-4 py-2"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
