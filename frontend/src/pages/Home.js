import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="overlay">
        <h1>Welcome to Clothing Store</h1>
        <p>Discover the latest fashion trends. Shop smart. Dress better.</p>

        <button onClick={() => navigate("/login")}>Login</button>
      </div>
    </div>
  );
}
