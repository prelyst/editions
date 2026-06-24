import { useNavigate } from "react-router-dom";
import { useStore } from "../store";
import { formatINR } from "../format";

const label: React.CSSProperties = {
  display: "block",
  font: "500 13px Inter,sans-serif",
  color: "#57534E",
  marginBottom: 6,
};
const input: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid #D6D3D1",
  borderRadius: 10,
  font: "500 15px Inter,sans-serif",
  color: "#1C1917",
};
const sectionTitle: React.CSSProperties = {
  font: "600 16px Inter,sans-serif",
  margin: "0 0 16px",
};

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, subtotal, shipping, total, placeOrder } = useStore();

  const shippingLabel = shipping === 0 ? "Free" : formatINR(shipping);

  const onPlaceOrder = () => {
    const id = placeOrder();
    if (id) navigate("/confirmation");
  };

  return (
    <section style={{ maxWidth: 1080, margin: "0 auto", padding: "44px 32px 88px" }}>
      <h1
        style={{
          font: "600 32px/1.1 Inter,sans-serif",
          letterSpacing: "-0.03em",
          margin: "0 0 32px",
        }}
      >
        Checkout
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 48,
          alignItems: "start",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
          {/* Contact */}
          <div>
            <h3 style={sectionTitle}>Contact</h3>
            <label style={label}>Email address</label>
            <input
              className="ed-field"
              type="email"
              placeholder="you@example.com"
              style={input}
            />
          </div>

          {/* Shipping */}
          <div>
            <h3 style={sectionTitle}>Shipping address</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={label}>Full name</label>
                <input className="ed-field" placeholder="Aarav Sharma" style={input} />
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={label}>Address</label>
                <input
                  className="ed-field"
                  placeholder="Flat / house no., street"
                  style={input}
                />
              </div>
              <div>
                <label style={label}>City</label>
                <input className="ed-field" placeholder="Mumbai" style={input} />
              </div>
              <div>
                <label style={label}>State</label>
                <input className="ed-field" placeholder="Maharashtra" style={input} />
              </div>
              <div>
                <label style={label}>PIN code</label>
                <input
                  className="ed-field"
                  placeholder="400001"
                  style={{ ...input, fontVariantNumeric: "tabular-nums" }}
                />
              </div>
              <div>
                <label style={label}>Phone</label>
                <input
                  className="ed-field"
                  placeholder="+91 98765 43210"
                  style={{ ...input, fontVariantNumeric: "tabular-nums" }}
                />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div>
            <h3 style={sectionTitle}>Payment</h3>
            <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 16px",
                  border: "1px solid #4F46E5",
                  background: "#EEF2FF",
                  borderRadius: 9999,
                  font: "600 14px Inter,sans-serif",
                  color: "#4F46E5",
                }}
              >
                Card
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "9px 16px",
                  border: "1px solid #D6D3D1",
                  borderRadius: 9999,
                  font: "500 14px Inter,sans-serif",
                  color: "#57534E",
                }}
              >
                UPI
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={label}>Card number</label>
                <input
                  className="ed-field"
                  placeholder="1234 5678 9012 3456"
                  style={{ ...input, fontVariantNumeric: "tabular-nums" }}
                />
              </div>
              <div>
                <label style={label}>Expiry</label>
                <input
                  className="ed-field"
                  placeholder="MM / YY"
                  style={{ ...input, fontVariantNumeric: "tabular-nums" }}
                />
              </div>
              <div>
                <label style={label}>CVC</label>
                <input
                  className="ed-field"
                  placeholder="123"
                  style={{ ...input, fontVariantNumeric: "tabular-nums" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div
          style={{
            position: "sticky",
            top: 88,
            border: "1px solid #E7E5E4",
            borderRadius: 18,
            padding: 24,
            background: "#fff",
          }}
        >
          <h3 style={{ font: "600 18px Inter,sans-serif", margin: "0 0 18px" }}>
            Order summary
          </h3>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              marginBottom: 18,
            }}
          >
            {cart.map((it) => (
              <div key={it.key} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div
                  style={{
                    border: "1px solid #E7E5E4",
                    borderRadius: 2,
                    overflow: "hidden",
                    flex: "none",
                    background: "#fff",
                  }}
                >
                  <img
                    src={it.image}
                    alt={it.title}
                    style={{ display: "block", width: 44, height: 54, objectFit: "cover" }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ font: "600 14px Inter,sans-serif" }}>{it.title}</div>
                  <div style={{ font: "500 12px Inter,sans-serif", color: "#78716C" }}>
                    {it.sizeLabel} · {it.frameLabel} · {it.qty}
                  </div>
                </div>
                <div
                  style={{
                    font: "600 14px Inter,sans-serif",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {formatINR(it.unitPrice * it.qty)}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              font: "500 15px Inter,sans-serif",
              color: "#57534E",
              marginBottom: 10,
              paddingTop: 16,
              borderTop: "1px solid #E7E5E4",
            }}
          >
            <span>Subtotal</span>
            <span style={{ fontVariantNumeric: "tabular-nums", color: "#1C1917" }}>
              {formatINR(subtotal)}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              font: "500 15px Inter,sans-serif",
              color: "#57534E",
              marginBottom: 16,
            }}
          >
            <span>Shipping</span>
            <span style={{ fontVariantNumeric: "tabular-nums", color: "#1C1917" }}>
              {shippingLabel}
            </span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              paddingTop: 16,
              borderTop: "1px solid #E7E5E4",
              marginBottom: 18,
            }}
          >
            <span style={{ font: "600 16px Inter,sans-serif" }}>Total</span>
            <span
              style={{
                font: "700 22px Inter,sans-serif",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {formatINR(total)}
            </span>
          </div>
          <button
            className="ed-btn-indigo"
            onClick={onPlaceOrder}
            style={{
              width: "100%",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 9,
              background: "#4F46E5",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: 14,
              font: "600 15px Inter,sans-serif",
              cursor: "pointer",
            }}
          >
            Place order
          </button>
          <div
            style={{
              textAlign: "center",
              marginTop: 14,
              color: "#78716C",
              font: "500 13px Inter,sans-serif",
            }}
          >
            Payments secured by Razorpay
          </div>
        </div>
      </div>
    </section>
  );
}
