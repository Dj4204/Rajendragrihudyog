import { Link } from "react-router-dom";
import "./Header.css"; // CSS file import

export default function Header() {
  return (
    <header className="header">
      <h2 className="brand">
        Rajendra <span>(गृह उद्योग)</span>
      </h2>

      <Link to="/list/chawal" className="order-link">
        <button className="order-btn">Order Now</button>
      </Link>
    </header>
  );
}
