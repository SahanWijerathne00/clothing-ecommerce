import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Receipt() {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state) {
      navigate("/");
    }
  }, [state, navigate]);

  if (!state) return null;

  const { cartItems, totalPrice, orderRef, orderDate } = state;

  return (
    <div className="container mt-5">
      <div
        className="card shadow-sm border p-3"
        style={{ maxWidth: "500px", margin: "0 auto" }}
      >
        <div className="d-flex justify-content-between mb-2">
          <span className="fw-bold">{orderRef}</span>
          <span className="text-muted" style={{ fontSize: "0.9rem" }}>
            {new Date(orderDate).toLocaleDateString("en-GB")}{" "}
            {new Date(orderDate).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>

        <h4 className="text-center fw-bold mb-3">Bill Receipt</h4>

        <div className="border-top border-bottom py-2">
          {cartItems.map((item, idx) => (
            <div key={idx} className="d-flex justify-content-between py-1">
              <span>
                {item.name} ({item.size}) × {item.quantity}
              </span>
              <span className="fw-bold">Rs. {item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-3 border-top pt-2">
          <h5 className="fw-bold">Total: Rs. {totalPrice}</h5>
        </div>

        <p className="text-center text-success mt-3 mb-1">
          ✅ Order Placed Successfully!
        </p>
        <p className="text-center text-muted small">
          We sent the receipt to your email.
        </p>

        <div className="text-center mt-3">
          <button
            className="btn btn-dark px-4"
            onClick={() => navigate("/products")}
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
