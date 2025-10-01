import { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    product: "chawal",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "918873982856"; // ✅ नया WhatsApp नंबर डाल दो
    const message = `📦 *New Order Request*\n\n👤 Name: ${formData.name}\n📱 Mobile: ${formData.mobile}\n📍 Location: ${formData.location}\n🛒 Product: ${formData.product}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "2rem auto",
        background: "#fff",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "1.5rem",
          color: "#111827",
        }}
      >
        📝 Book Your Order
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
      >
        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            padding: "0.8rem",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        />

        {/* Mobile */}
        <input
          type="tel"
          name="mobile"
          placeholder="Enter mobile number"
          value={formData.mobile}
          onChange={handleChange}
          required
          pattern="[0-9]{10}"
          style={{
            padding: "0.8rem",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        />

        {/* Location */}
        <input
          type="text"
          name="location"
          placeholder="Enter your location"
          value={formData.location}
          onChange={handleChange}
          required
          style={{
            padding: "0.8rem",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        />

        {/* Product Dropdown */}
        <select
          name="product"
          value={formData.product}
          onChange={handleChange}
          style={{
            padding: "0.8rem",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <option value="chawal">Chawal (Rice)</option>
          <option value="daal">Daal (Lentils)</option>
          
        </select>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            padding: "0.9rem",
            backgroundColor: "#16a34a",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "1rem",
            fontWeight: "600",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.backgroundColor = "#15803d")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.backgroundColor = "#16a34a")
          }
        >
          📲 Book via WhatsApp
        </button>
      </form>
    </div>
  );
}
