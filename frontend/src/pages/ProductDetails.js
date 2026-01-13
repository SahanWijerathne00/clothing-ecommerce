import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("M");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const { setCartItems } = useCart(); // update cart from backend

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  // ✅ CORRECT ADD TO CART
  const handleAddToCart = async () => {
    try {
      setLoading(true);

      const { data } = await API.post("/cart/add", {
        product: product._id,
        size,
        quantity: 1,
      });

      // Update cart context using DB response
      setCartItems(data.items);

      setShowModal(true);
    } catch (err) {
      alert("Please login to add items to cart");
    } finally {
      setLoading(false);
    }
  };

  if (!product) return null;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card shadow-lg border-0 p-4">
            <div className="row g-4 align-items-center">
              {/* Image */}
              <div className="col-md-5 text-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="img-fluid rounded border"
                  style={{ maxHeight: "400px", objectFit: "cover" }}
                />
              </div>

              {/* Details */}
              <div className="col-md-7">
                <h2 className="fw-bold mb-3">{product.name}</h2>
                <p className="text-muted mb-3">{product.description}</p>

                <h4 className="fw-bold text-primary mb-4">
                  Rs. {product.price}
                </h4>

                {/* Size */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">Select Size</label>
                  <select
                    className="form-select w-50"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                  >
                    {product.sizes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Button */}
                <button
                  className="btn btn-dark px-5 py-2 fw-semibold"
                  onClick={handleAddToCart}
                  disabled={loading}
                >
                  {loading ? "Adding..." : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SUCCESS MODAL */}
      {showModal && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Added to Cart</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <p className="fw-semibold text-success">
                  ✅ Product added successfully!
                </p>
              </div>
              <div className="modal-footer justify-content-center">
                <button
                  className="btn btn-primary px-4"
                  onClick={() => setShowModal(false)}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
