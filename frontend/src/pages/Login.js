import API from "../api/axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      const { data } = await API.post("/users/login", { email, password });
      localStorage.setItem("token", data.token);
      setSuccess(true); // show success modal
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow-sm">
            {/* 🔹 Card Header with Home Button */}
            <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => navigate("/")}
              >
                🏠 Home
              </button>

              <div style={{ width: "70px" }}></div>
            </div>
            <div className="card-body">
              <h4 className="text-center mb-4 fw-bold">Login</h4>

              {/* Inline error (optional) */}
              {error && !success && (
                <div className="alert alert-danger py-2">{error}</div>
              )}

              <form onSubmit={submitHandler}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    required
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    required
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <button className="btn btn-dark w-100" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

              <p className="text-center mt-3 mb-0">
                Don’t have an account?{" "}
                <a href="/register" className="text-decoration-none">
                  Register
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {success && (
        <div
          className="modal show fade d-flex align-items-center justify-content-center"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 shadow-lg border-0">
              <div className="modal-header border-bottom-0">
                <h5 className="modal-title text-success fw-bold">Success!</h5>
              </div>
              <div className="modal-body text-center py-4">
                <p className="mb-0">Login successful! Redirecting...</p>
              </div>
              <div className="modal-footer justify-content-center border-top-0">
                <button
                  className="btn btn-success px-4"
                  onClick={() => navigate("/products")}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error Modal */}
      {error && (
        <div
          className="modal show fade d-flex align-items-center justify-content-center"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 shadow-lg border-0">
              <div className="modal-header border-bottom-0">
                <h5 className="modal-title text-danger fw-bold">Error</h5>
              </div>
              <div className="modal-body text-center py-4">
                <p className="mb-0">{error}</p>
              </div>
              <div className="modal-footer justify-content-center border-top-0">
                <button
                  className="btn btn-danger px-4"
                  onClick={() => setError("")}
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
