import { useNavigate } from "react-router-dom";
import { useStore } from "../store";
import { formatINR } from "../format";
import { CheckIcon } from "../components/Icons";

export default function Confirmation() {
  const navigate = useNavigate();
  const { orders, lastOrderId } = useStore();

  const lo = orders.find((o) => o.id === lastOrderId) || orders[0];

  return (
    <section
      style={{
        maxWidth: 600,
        margin: "0 auto",
        padding: "80px 32px 96px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 60,
          height: 60,
          borderRadius: 9999,
          background: "#DCFCE7",
          color: "#15803D",
          marginBottom: 24,
        }}
      >
        <CheckIcon />
      </div>
      <h1
        style={{
          font: "600 30px/1.18 Inter,sans-serif",
          letterSpacing: "-0.03em",
          margin: "0 0 10px",
        }}
      >
        Thank you — your order is confirmed
      </h1>
      <p style={{ fontSize: 16, color: "#57534E", margin: "0 0 32px" }}>
        Order{" "}
        <strong style={{ color: "#1C1917", fontVariantNumeric: "tabular-nums" }}>
          {lo.id}
        </strong>{" "}
        · a receipt is on its way to your inbox.
      </p>
      <div
        style={{
          border: "1px solid #E7E5E4",
          borderRadius: 18,
          padding: 24,
          textAlign: "left",
          background: "#fff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {lo.items.map((it, i) => (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "center" }}>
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
                  style={{ display: "block", width: 48, height: 60, objectFit: "cover" }}
                />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ font: "600 15px Inter,sans-serif" }}>{it.title}</div>
                <div style={{ font: "500 13px Inter,sans-serif", color: "#78716C" }}>
                  {it.sizeLabel} · Qty {it.qty}
                </div>
              </div>
              <div
                style={{
                  font: "600 15px Inter,sans-serif",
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
            alignItems: "baseline",
            marginTop: 18,
            paddingTop: 16,
            borderTop: "1px solid #E7E5E4",
          }}
        >
          <span style={{ font: "600 16px Inter,sans-serif" }}>Total paid</span>
          <span
            style={{ font: "700 20px Inter,sans-serif", fontVariantNumeric: "tabular-nums" }}
          >
            {formatINR(lo.total)}
          </span>
        </div>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 30 }}>
        <button
          className="ed-btn-light"
          onClick={() => navigate("/shop")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#fff",
            color: "#1C1917",
            border: "1px solid #D6D3D1",
            borderRadius: 10,
            padding: "13px 22px",
            font: "600 15px Inter,sans-serif",
            cursor: "pointer",
          }}
        >
          Continue shopping
        </button>
        <button
          className="ed-btn-indigo"
          onClick={() => navigate("/account")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#4F46E5",
            color: "#fff",
            border: "none",
            borderRadius: 10,
            padding: "13px 22px",
            font: "600 15px Inter,sans-serif",
            cursor: "pointer",
          }}
        >
          View your orders
        </button>
      </div>
    </section>
  );
}
