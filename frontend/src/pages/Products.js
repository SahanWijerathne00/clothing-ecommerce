import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    API.get(
      `/products?page=${page}&limit=10&keyword=${keyword}&category=${category}&size=${size}&minPrice=${minPrice}&maxPrice=${maxPrice}`
    ).then((res) => {
      setProducts(res.data.products);
      setPages(res.data.pages);
    });
  }, [page, keyword, category, size, minPrice, maxPrice]);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center fw-bold">Our Products</h2>

      <div className="row mb-4 g-3">
        <div className="col-md-3">
          <input
            type="text"
            placeholder="Search products..."
            className="form-control"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div className="col-md-2">
          <select
            className="form-select"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="">All Sizes</option>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
          </select>
        </div>

        <div className="col-md-2">
          <input
            type="number"
            placeholder="Min Price"
            className="form-control"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
        </div>

        <div className="col-md-2">
          <input
            type="number"
            placeholder="Max Price"
            className="form-control"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      <div className="row g-4 justify-content-center">
        {products.map((p) => (
          <div key={p._id} className="col-sm-6 col-md-3">
            <div className="card h-100 shadow-sm border-0">
              <img
                src={p.image}
                alt={p.name}
                className="card-img-top"
                style={{ height: "300px", objectFit: "cover" }}
              />
              <div className="card-body text-center d-flex flex-column">
                <h6 className="fw-bold">{p.name}</h6>
                <p className="text-muted">Rs. {p.price}</p>

                <Link
                  to={`/product/${p._id}`}
                  className="btn btn-dark btn-sm mt-auto"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center mt-5 gap-3">
        <button
          className="btn btn-outline-dark"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          ⬅ Previous
        </button>

        <span className="fw-bold">
          Page {page} of {pages}
        </span>

        <button
          className="btn btn-outline-dark"
          disabled={page === pages}
          onClick={() => setPage(page + 1)}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
}
