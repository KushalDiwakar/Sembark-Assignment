import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

const headerStyle: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 10,
  background: "#111827",
  color: "white",
  padding: "16px 5vw",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 16,
  flexWrap: "wrap"
};

const linkStyle: React.CSSProperties = {
  color: "white",
  textDecoration: "none",
  fontWeight: 700
};

const footerStyle: React.CSSProperties = {
  position: "sticky",
  bottom: 0,
  background: "#f9fafb",
  borderTop: "1px solid #e5e7eb",
  padding: "14px 5vw",
  display: "flex",
  justifyContent: "space-between",
  gap: 16,
  flexWrap: "wrap",
  fontWeight: 700
};

export const Layout: React.FC = () => {
  const { totalItems, totalValue } = useCart();
  const location = useLocation();
  const homeLink = `/${location.search}`;
  const cartLink = `/cart${location.search}`;

  return (
    <>
      <header style={headerStyle}>
        <Link to={homeLink} style={{ ...linkStyle, fontSize: 22 }} aria-label="Go to home page">
          Sembark Shop
        </Link>
        <nav aria-label="Main navigation" style={{ display: "flex", gap: 18 }}>
          <Link to={homeLink} style={linkStyle}>Home</Link>
          <Link to={cartLink} style={linkStyle}>Cart ({totalItems})</Link>
        </nav>
      </header>

      <main style={{ minHeight: "calc(100vh - 132px)", padding: "24px 5vw 96px" }}>
        <Outlet />
      </main>

      <footer style={footerStyle} data-testid="cart-footer">
        <span>Total items: {totalItems}</span>
        <span>Total cart value: ${totalValue.toFixed(2)}</span>
      </footer>
    </>
  );
};
