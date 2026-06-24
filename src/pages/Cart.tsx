import { useNavigate } from "react-router-dom";
import { useStore } from "../store";
import { formatINR } from "../format";
import { FREE_SHIPPING_THRESHOLD } from "../config";
import { MinusIcon, PlusIcon, CloseIcon, ArrowRight } from "../components/Icons";

const stepBtn: React.CSSProperties = {
  width: 36,
  height: 38,
  border: "none",
  background: "#fff",
  cursor: "pointer",
  color: "#1C1917",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export default function Cart() {
  const navigate = useNavigate();
  const { cart, changeQty, removeItem, subtotal, shipping, total } = useStore();

  const shippingLabel = shipping === 0 ? "Free" : formatINR(shipping);
  const freeShipNote =
    subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0
      ? "You qualify for free shipping."
      : "Free shipping over " + formatINR(FREE_SHIPPING_THRESHOLD) + ".";

  return (
    <section style={{ maxWidth: 1180, margin: "0 auto", padding: "44px 32px 88px" }}>
      <h1
        style={{
          font: "600 32px/1.1 Inter,sans-serif",
          letterSpacing: "-0.03em",
          margin: "0 0 32px",
        }}
      >
        Your bag
      </h1>

      {cart.length === 0 ? (
        <div
          style={{
            border: "1px solid #E7E5E4",
            borderRadius: 18,
            padding: "80px 32px",
            textAlign: "center",
            background: "#fff",
          }}
        >
          <h3 style={{ font: "600 20px Inter,sans-serif", margin: "0 0 6px" }}>
            Your bag is empty
          </h3>
          <p style={{ fontSize: 15, color: "#57534E", margin: "0 0 24px" }}>
            Browse the collection and add a print you love.
          </p>
          <button
            className="ed-btn-indigo"
            onClick={() => navigate("/shop")}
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
            Shop all prints
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px",
            gap: 48,
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            {cart.map((it) => (
              <div
                key={it.key}
                style={{
                  display: "flex",
                  gap: 20,
                  padding: "24px 0",
                  borderBottom: "1px solid #E7E5E4",
                }}
              >
                <div
                  style={{
                    border: "1px solid #E7E5E4",
                    borderRadius: 3,
                    overflow: "hidden",
                    flex: "none",
                    background: "#fff",
                  }}
                >
                  <img
                    src={it.image}
                    alt={it.title}
                    style={{ display: "block", width: 74, height: 92, objectFit: "cover" }}
                  />
                </div>
                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                    <div
                      style={{
                        font: "600 16px Inter,sans-serif",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {it.title}
                    </div>
                    <button
                      className="ed-remove"
                      onClick={() => removeItem(it.key)}
                      aria-label="Remove"
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#A8A29E",
                        padding: 2,
                      }}
                    >
                      <CloseIcon />
                    </button>
                  </div>
                  <div
                    style={{
                      font: "500 13px Inter,sans-serif",
                      color: "#78716C",
                      marginTop: 3,
                    }}
                  >
                    {it.sizeLabel} · {it.frameLabel}
                  </div>
                  <div
                    style={{
                      marginTop: "auto",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      paddingTop: 14,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #D6D3D1",
                        borderRadius: 9,
                        overflow: "hidden",
                      }}
                    >
                      <button
                        className="ed-icon-btn"
                        onClick={() => changeQty(it.key, -1)}
                        aria-label="Decrease"
                        style={stepBtn}
                      >
                        <MinusIcon size={15} />
                      </button>
                      <span
                        style={{
                          minWidth: 32,
                          textAlign: "center",
                          font: "600 15px Inter,sans-serif",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {it.qty}
                      </span>
                      <button
                        className="ed-icon-btn"
                        onClick={() => changeQty(it.key, 1)}
                        aria-label="Increase"
                        style={stepBtn}
                      >
                        <PlusIcon size={15} />
                      </button>
                    </div>
                    <div
                      style={{
                        font: "700 16px Inter,sans-serif",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {formatINR(it.unitPrice * it.qty)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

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
                justifyContent: "space-between",
                font: "500 15px Inter,sans-serif",
                color: "#57534E",
                marginBottom: 12,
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
                marginBottom: 6,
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
            <div
              style={{
                font: "500 13px Inter,sans-serif",
                color: "#78716C",
                marginBottom: 18,
              }}
            >
              {freeShipNote}
            </div>
            <button
              className="ed-btn-indigo"
              onClick={() => navigate("/checkout")}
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
              Checkout <ArrowRight size={16} strokeWidth={2} />
            </button>
            <button
              className="ed-link"
              onClick={() => navigate("/shop")}
              style={{
                width: "100%",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#57534E",
                font: "500 14px Inter,sans-serif",
                marginTop: 14,
              }}
            >
              Continue shopping
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
