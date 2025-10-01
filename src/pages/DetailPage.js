import { useParams, Link, useNavigate } from "react-router-dom";

// images import
import basmatiImg from "../assets/images/basmati.jpg";
import sonaImg from "../assets/images/Sona.jpg";
import toorImg from "../assets/images/toor.jpg";
import masoorImg from "../assets/images/masoor.jpg";
import arwaImg from "../assets/images/arba.jpg";
import usnaImg from "../assets/images/usna.jpg";
import khuddiImg from "../assets/images/khuddi.jpg";
import katarniImg from "../assets/images/katarni.jpg";

// all products data
const products = [
  { id: 1, name: "Basmati Rice 1kg", price: 120, image: basmatiImg, desc: "Premium long grain aromatic rice perfect for biryani and pulao." },
  { id: 2, name: "Sona Masoori Rice 5kg", price: 400, image: sonaImg, desc: "Lightweight, aromatic medium-grain rice ideal for daily meals." },
  { id: 3, name: "Toor Dal 1kg", price: 140, image: toorImg, desc: "Rich in protein, a staple dal for Indian households." },
  { id: 4, name: "Masoor Dal 2kg", price: 260, image: masoorImg, desc: "High-protein red lentils, cooks quickly and tastes delicious." },
  { id: 5, name: "Arwa Rice 5kg", price: 550, image: arwaImg, desc: "Polished white rice with fine texture and soft cooking." },
  { id: 6, name: "Usna Rice 10kg", price: 800, image: usnaImg, desc: "Parboiled rice, fluffy texture, retains essential nutrients." },
  { id: 7, name: "Khuddi Rice 5kg", price: 300, image: khuddiImg, desc: "Affordable broken rice, perfect for khichdi and daily meals." },
  { id: 8, name: "Katarni Rice 1kg", price: 180, image: katarniImg, desc: "Famous short-grain rice with strong aroma, great for festive dishes." },
];

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Product Not Found</h2>
        <Link to="/">
          <button
            style={{
              marginTop: "1rem",
              padding: "0.7rem 1.5rem",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            ← Back to Home
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: "#f9fafb", minHeight: "100vh", padding: "2rem" }}>
      {/* Back Button */}
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to={-1}>
          <button
            style={{
              padding: "0.5rem 1.2rem",
              backgroundColor: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            ← Back
          </button>
        </Link>
      </div>

      {/* Detail Card */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "2rem",
          background: "#fff",
          borderRadius: "12px",
          padding: "2rem",
          boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
        }}
      >
        {/* Left Image */}
        <div style={{ flex: "1 1 350px" }}>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "100%",
              height: "350px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
        </div>

        {/* Right Info */}
        <div style={{ flex: "1 1 400px" }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#111827" }}>
            {product.name}
          </h1>
          <p style={{ fontSize: "1rem", color: "#374151", marginBottom: "1.5rem" }}>
            {product.desc}
          </p>
          <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#16a34a" }}>
            ₹ {product.price}
          </p>

          {/* Book Order Button */}
          <button
            style={{
              marginTop: "1.5rem",
              padding: "0.8rem 2rem",
              backgroundColor: "#16a34a",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "600",
              transition: "0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#15803d")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#16a34a")
            }
            onClick={() => navigate(`/booking/${product.id}`)} // ✅ Navigate to booking form
          >
            📦 Book Order
          </button>
        </div>
      </div>
    </div>
  );
}
