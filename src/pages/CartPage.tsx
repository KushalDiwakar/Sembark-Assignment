import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export const CartPage: React.FC = () => {
  const { items, addToCart, removeFromCart, clearCart, totalValue } = useCart();

  return (
    <section style={{ maxWidth: 900, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <h1 style={{ margin: 0, fontSize: 32 }}>My Cart</h1>
        {items.length > 0 && (
          <button type="button" onClick={clearCart} style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #d1d5db", background: "white", cursor: "pointer", fontWeight: 700 }}>
            Clear cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div style={{ marginTop: 28, padding: 28, border: "1px dashed #d1d5db", borderRadius: 16 }}>
          <p>Your cart is empty.</p>
          <Link to="/" style={{ fontWeight: 700 }}>Continue shopping</Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24 }}>
          {items.map(({ product, quantity }) => (
            <article key={product.id} style={{ display: "grid", gridTemplateColumns: "100px 1fr auto", gap: 16, alignItems: "center", border: "1px solid #e5e7eb", borderRadius: 16, padding: 12 }}>
              <img src={product.images[0]} alt={product.title} style={{ width: 100, height: 90, objectFit: "cover", borderRadius: 12 }} />
              <div>
                <h2 style={{ margin: "0 0 8px", fontSize: 18 }}>{product.title}</h2>
                <p style={{ margin: 0 }}>${product.price} × {quantity}</p>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <button aria-label={`Remove ${product.title}`} onClick={() => removeFromCart(product.id)} style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #d1d5db", background: "white", cursor: "pointer" }}>−</button>
                <strong>{quantity}</strong>
                <button aria-label={`Add ${product.title}`} onClick={() => addToCart(product)} style={{ padding: "8px 12px", borderRadius: 10, border: "1px solid #d1d5db", background: "white", cursor: "pointer" }}>+</button>
              </div>
            </article>
          ))}
          <h2 style={{ textAlign: "right" }}>Cart total: ${totalValue.toFixed(2)}</h2>
        </div>
      )}
    </section>
  );
};
