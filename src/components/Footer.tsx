import { useNavigate } from "react-router-dom";

const colTitle: React.CSSProperties = {
  font: "600 12px Inter,sans-serif",
  letterSpacing: ".06em",
  textTransform: "uppercase",
  color: "#A8A29E",
  marginBottom: 14,
};
const colList: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 10,
  font: "500 14px Inter,sans-serif",
  color: "#44403C",
};

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer style={{ borderTop: "1px solid #E7E5E4" }}>
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "56px 32px",
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
          gap: 32,
        }}
      >
        <div>
          <div style={{ font: "600 17px/1 Inter,sans-serif", letterSpacing: ".22em" }}>
            EDITIONS
          </div>
          <p
            style={{
              fontSize: 14,
              lineHeight: 1.6,
              color: "#78716C",
              margin: "14px 0 0",
              maxWidth: "30ch",
            }}
          >
            Limited-edition prints from a rotating roster of independent
            photographers.
          </p>
        </div>
        <div>
          <div style={colTitle}>Shop</div>
          <div style={colList}>
            <button
              className="ed-link"
              onClick={() => navigate("/shop")}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                textAlign: "left",
                cursor: "pointer",
                color: "inherit",
                font: "inherit",
              }}
            >
              All prints
            </button>
            <span>New arrivals</span>
            <span>Best sellers</span>
            <span>Gift cards</span>
          </div>
        </div>
        <div>
          <div style={colTitle}>Company</div>
          <div style={colList}>
            <span>About</span>
            <span>Photographers</span>
            <span>Sustainability</span>
          </div>
        </div>
        <div>
          <div style={colTitle}>Help</div>
          <div style={colList}>
            <span>Shipping &amp; returns</span>
            <span>Framing guide</span>
            <span>Contact</span>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid #E7E5E4" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "18px 32px",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
            font: "500 13px Inter,sans-serif",
            color: "#A8A29E",
          }}
        >
          <span>© 2026 Editions. All rights reserved.</span>
          <span>Terms · Privacy · Made in India</span>
        </div>
      </div>
    </footer>
  );
}
