import { Link, useParams } from "react-router-dom";

// images import
import basmatiImg from "../assets/images/basmati.jpg";
import sonaImg from "../assets/images/Sona.jpg";
import toorImg from "../assets/images/toor.jpg";
import masoorImg from "../assets/images/masoor.jpg";

// new rice images
import arwaImg from "../assets/images/arba.jpg";
import usnaImg from "../assets/images/usna.jpg";
import khuddiImg from "../assets/images/khuddi.jpg";
import katarniImg from "../assets/images/katarni.jpg";

const products = {
  chawal: [
    { id: 1, name: "Basmati Rice 1kg", price: 120, image: basmatiImg },
    { id: 2, name: "Sona Masoori Rice 5kg", price: 400, image: sonaImg },
    { id: 5, name: "Arwa Rice 5kg", price: 550, image: arwaImg },
    { id: 6, name: "Usna Rice 10kg", price: 800, image: usnaImg },
    { id: 7, name: "Khuddi Rice 5kg", price: 300, image: khuddiImg },
    { id: 8, name: "Katarni Rice 1kg", price: 180, image: katarniImg },
  ],
  daal: [
    { id: 3, name: "Toor Dal 1kg", price: 140, image: toorImg },
    { id: 4, name: "Masoor Dal 2kg", price: 260, image: masoorImg },
  ],
};

export default function ListPage() {
  const { category } = useParams();
  const items = products[category] || [];

  return (
    <div style={{ backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      {/* Top Bar with Back Button */}
      <div
        style={{
          background: "#2563eb",
          padding: "1rem 2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          color: "#fff",
        }}
      >
        <h2 style={{ margin: 0, fontSize: "1.5rem" }}>
          {category.toUpperCase()} Products
        </h2>
        <Link to="/">
          <button
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#1e40af",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "500",
              transition: "0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#1d4ed8")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "#1e40af")
            }
          >
            ← Back to Home
          </button>
        </Link>
      </div>

      {/* Product Grid */}
      <div
        style={{
          padding: "2rem",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              padding: "1.5rem",
              textAlign: "center",
              background: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease, boxShadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "1rem",
              }}
            />
            <h3
              style={{
                fontSize: "1.2rem",
                color: "#111827",
                marginBottom: "0.5rem",
              }}
            >
              {item.name}
            </h3>
            <p
              style={{
                color: "#16a34a",
                fontWeight: "600",
                marginBottom: "1rem",
              }}
            >
              ₹ {item.price}
            </p>
            <Link to={`/product/${item.id}`}>
              <button
                style={{
                  padding: "0.6rem 1.2rem",
                  backgroundColor: "#16a34a",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "#15803d")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "#16a34a")
                }
              >
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
