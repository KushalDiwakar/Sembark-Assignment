import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Product } from "../types";

interface Props {
  product: Product;
}

export const ProductCard: React.FC<Props> = ({ product }) => {
  const location = useLocation();

  return (
    <article
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 18,
        overflow: "hidden",
        background: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
        transition: "transform 180ms ease, box-shadow 180ms ease"
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.transform = "translateY(-4px)";
        event.currentTarget.style.boxShadow = "0 16px 38px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "translateY(0)";
        event.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.06)";
      }}
    >
      <img
        src={product.images[0]}
        alt={product.title}
        style={{ width: "100%", height: 220, objectFit: "cover", background: "#f3f4f6" }}
      />
      <div style={{ padding: 16 }}>
        <p style={{ margin: "0 0 8px", color: "#6b7280", fontSize: 14 }}>{product.category?.name}</p>
        <h2 style={{ margin: "0 0 12px", fontSize: 18, lineHeight: 1.3 }}>{product.title}</h2>
        <p style={{ margin: "0 0 16px", fontWeight: 800, fontSize: 20 }}>${product.price}</p>
        <Link
          to={`/product/${product.id}/details${location.search}`}
          style={{
            display: "inline-block",
            background: "#111827",
            color: "white",
            padding: "10px 14px",
            borderRadius: 10,
            textDecoration: "none",
            fontWeight: 700
          }}
        >
          View details
        </Link>
      </div>
    </article>
  );
};
