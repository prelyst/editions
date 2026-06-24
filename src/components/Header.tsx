import { useNavigate } from "react-router-dom";
import { useStore } from "../store";
import { CATS } from "../data/catalog";
import {
  SearchIcon,
  AccountIcon,
  BagIcon,
  ShieldIcon,
} from "./Icons";

const navCats = CATS.map((c) => ({
  label: c === "Black & white" ? "B&W" : c,
  category: c,
}));

export default function Header() {
  const navigate = useNavigate();
  const { cartCount, role } = useStore();

  const goCategory = (category: string) =>
    navigate("/shop?category=" + encodeURIComponent(category));

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(250,250,249,.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid #E7E5E4",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "0 32px",
          height: 64,
          display: "flex",
          alignItems: "center",
          gap: 30,
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            font: "600 18px/1 Inter,sans-serif",
            letterSpacing: ".22em",
            color: "#1C1917",
            padding: 0,
          }}
        >
          EDITIONS
        </button>
        <nav style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <button
            className="ed-link"
            onClick={() => navigate("/shop")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              font: "500 14px/1 Inter,sans-serif",
              color: "#44403C",
              padding: "6px 0",
            }}
          >
            Shop all
          </button>
          {navCats.map((c) => (
            <button
              key={c.category}
              className="ed-link"
              onClick={() => goCategory(c.category)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "500 14px/1 Inter,sans-serif",
                color: "#44403C",
                padding: "6px 0",
              }}
            >
              {c.label}
            </button>
          ))}
          {role === "admin" && (
            <button
              onClick={() => navigate("/admin")}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "none",
                border: "none",
                cursor: "pointer",
                font: "600 14px/1 Inter,sans-serif",
                color: "#4F46E5",
                padding: "6px 0",
              }}
            >
              <ShieldIcon />
              Admin
            </button>
          )}
        </nav>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <button
            className="ed-icon-btn"
            onClick={() => navigate("/shop")}
            aria-label="Search"
            style={iconBtnStyle}
          >
            <SearchIcon />
          </button>
          <button
            className="ed-icon-btn"
            onClick={() => navigate("/account")}
            aria-label="Account"
            style={iconBtnStyle}
          >
            <AccountIcon />
          </button>
          <button
            className="ed-icon-btn"
            onClick={() => navigate("/cart")}
            aria-label="Bag"
            style={{ ...iconBtnStyle, position: "relative" }}
          >
            <BagIcon />
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: 2,
                  right: 2,
                  minWidth: 17,
                  height: 17,
                  padding: "0 4px",
                  borderRadius: 9999,
                  background: "#4F46E5",
                  color: "#fff",
                  font: "600 11px/17px Inter,sans-serif",
                  textAlign: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

const iconBtnStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 40,
  height: 40,
  borderRadius: 10,
  border: "none",
  background: "transparent",
  color: "#1C1917",
  cursor: "pointer",
};
