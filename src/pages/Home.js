import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* Banner */}
      

      {/* Intro Section */}
      <section
        style={{
          margin: "2rem auto",
          padding: "2rem",
          textAlign: "center",
          maxWidth: "900px",
        }}
      >
        <h1
          style={{
            fontSize: "2rem",
            marginBottom: "1rem",
            color: "#111827",
          }}
        >
          शुद्ध चावल और दाल - सीधे आपके घर तक
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#4b5563" }}>
          Pure • Fresh • Affordable
        </p>
      </section>

      {/* Product Categories */}
      <section
        style={{
          display: "flex",
          gap: "2rem",
          padding: "2rem",
          justifyContent: "center",
          flexWrap: "wrap",
          backgroundColor: "#f9fafb",
        }}
      >
        {/* Chawal Card */}
        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            padding: "2rem",
            flex: "1",
            maxWidth: "300px",
            textAlign: "center",
            background: "#fff",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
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
          <h3 style={{ fontSize: "1.5rem", color: "#111827", marginBottom: "0.5rem" }}>
            चावल
          </h3>
          <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
            Best quality rice
          </p>
          <Link to="/list/chawal">
            <button
              style={{
                padding: "0.6rem 1.2rem",
                backgroundColor: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#1d4ed8")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#2563eb")
              }
            >
              देखें
            </button>
          </Link>
        </div>

        {/* Daal Card */}
        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: "12px",
            padding: "2rem",
            flex: "1",
            maxWidth: "300px",
            textAlign: "center",
            background: "#fff",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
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
          <h3 style={{ fontSize: "1.5rem", color: "#111827", marginBottom: "0.5rem" }}>
            दाल
          </h3>
          <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
            Fresh and healthy dal
          </p>
          <Link to="/list/daal">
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
              देखें
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
