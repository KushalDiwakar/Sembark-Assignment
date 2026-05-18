import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getProductById } from "../services/api";
import { Product } from "../types";

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const location = useLocation();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError("");
    getProductById(id)
      .then(setProduct)
      .catch(() => setError("Product details could not be loaded."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    if (!product) return;
    addToCart(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  if (loading) return <p role="status">Loading product...</p>;
  if (error) return <p role="alert" style={{ color: "#b91c1c", fontWeight: 700 }}>{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <article style={{ maxWidth: 1100, margin: "0 auto" }}>
      <Link to={`/${location.search}`} style={{ color: "#111827", fontWeight: 700 }}>← Back to Home</Link>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28, marginTop: 24 }}>
        <img
          src={product.images[0]}
          alt={product.title}
          style={{ width: "100%", borderRadius: 20, objectFit: "cover", maxHeight: 520, background: "#f3f4f6" }}
        />
        <section>
          <p style={{ color: "#6b7280", fontWeight: 700 }}>{product.category?.name}</p>
          <h1 style={{ fontSize: 36, margin: "8px 0 14px" }}>{product.title}</h1>
          <p style={{ fontSize: 28, fontWeight: 900, margin: "0 0 18px" }}>${product.price}</p>
          <p style={{ lineHeight: 1.7, color: "#374151" }}>{product.description}</p>
          <button
            type="button"
            onClick={handleAdd}
            style={{
              marginTop: 20,
              border: 0,
              background: added ? "#047857" : "#111827",
              color: "white",
              padding: "14px 18px",
              borderRadius: 12,
              fontWeight: 800,
              cursor: "pointer",
              transition: "background 180ms ease, transform 180ms ease",
              transform: added ? "scale(1.04)" : "scale(1)"
            }}
          >
            {added ? "Added!" : "Add to Cart"}
          </button>
        </section>
      </div>
    </article>
  );
};
