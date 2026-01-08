import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Beautiful Furniture for Every Home</h1>
          <p>Premium wooden designs inspired by comfort & nature</p>

          <button
            className="shop-btn"
            onClick={() => navigate("/products")}
          >
            Shop Now
          </button>

        </div>
      </div>
    </div>
  );
};

export default Home;

