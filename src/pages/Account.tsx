import { useNavigate } from "react-router-dom";
import { useStore } from "../store";
import { formatINR } from "../format";
import { ChevronRight, ShieldIcon } from "../components/Icons";

const segBase: React.CSSProperties = {
  padding: "7px 16px",
  border: "none",
  background: "transparent",
  color: "#57534E",
  font: "600 13px Inter,sans-serif",
  cursor: "pointer",
  borderRadius: 8,
};
const segActive: React.CSSProperties = {
  ...segBase,
  background: "#fff",
  color: "#1C1917",
  boxShadow: "0 1px 2px rgba(28,25,23,.14)",
};

const statusStyle = (s: string): React.CSSProperties =>
  s === "Delivered"
    ? { background: "#DCFCE7", color: "#15803D" }
    : { background: "#FEF3C7", color: "#B45309" };

export default function Account() {
  const navigate = useNavigate();
  const { orders, role, setRole, setLastOrderId } = useStore();

  const viewOrder = (id: string) => {
    setLastOrderId(id);
    navigate("/confirmation");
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
        Your account
      </h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "200px 1fr",
          gap: 48,
          alignItems: "start",
        }}
      >
        <aside style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              background: "#EEF2FF",
              color: "#4F46E5",
              font: "600 15px Inter,sans-serif",
            }}
          >
            Orders
          </span>
          <span style={navItem}>Addresses</span>
          <span style={navItem}>Account details</span>
          <span style={navItem}>Sign out</span>
          <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid #E7E5E4" }}>
            <div
              style={{
                font: "600 11px Inter,sans-serif",
                letterSpacing: ".08em",
                textTransform: "uppercase",
                color: "#A8A29E",
                margin: "0 0 10px 2px",
              }}
            >
              View as
            </div>
            <div
              style={{
                display: "inline-flex",
                background: "#F0EEEC",
                borderRadius: 10,
                padding: 3,
              }}
            >
              <button onClick={() => setRole("customer")} style={role === "customer" ? segActive : segBase}>
                Customer
              </button>
              <button onClick={() => setRole("admin")} style={role === "admin" ? segActive : segBase}>
                Admin
              </button>
            </div>
            {role === "admin" && (
              <button
                className="ed-btn-dark"
                onClick={() => navigate("/admin")}
                style={{
                  marginTop: 12,
                  width: "100%",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "#1C1917",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: 11,
                  font: "600 14px Inter,sans-serif",
                  cursor: "pointer",
                }}
              >
                <ShieldIcon />
                Admin dashboard
              </button>
            )}
          </div>
        </aside>

        <div>
          <h2 style={{ font: "600 20px Inter,sans-serif", margin: "0 0 18px" }}>
            Order history
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {orders.map((o) => {
              const itemCount =
                o.items.length + (o.items.length === 1 ? " item" : " items");
              return (
                <div
                  key={o.id}
                  style={{
                    border: "1px solid #E7E5E4",
                    borderRadius: 18,
                    padding: 22,
                    background: "#fff",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          font: "700 16px Inter,sans-serif",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {o.id}
                      </div>
                      <div
                        style={{
                          font: "500 13px Inter,sans-serif",
                          color: "#78716C",
                          marginTop: 3,
                        }}
                      >
                        Placed {o.date} · {itemCount}
                      </div>
                    </div>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        padding: "5px 11px",
                        borderRadius: 9999,
                        font: "600 12px Inter,sans-serif",
                        ...statusStyle(o.status),
                      }}
                    >
                      {o.status}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                      marginTop: 18,
                      paddingTop: 18,
                      borderTop: "1px solid #E7E5E4",
                    }}
                  >
                    <div style={{ display: "flex", gap: 8 }}>
                      {o.items.map((t, i) => (
                        <div
                          key={i}
                          style={{
                            border: "1px solid #E7E5E4",
                            borderRadius: 2,
                            overflow: "hidden",
                            background: "#fff",
                          }}
                        >
                          <img
                            src={t.image}
                            alt=""
                            style={{
                              display: "block",
                              width: 40,
                              height: 50,
                              objectFit: "cover",
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                      <span
                        style={{
                          font: "700 17px Inter,sans-serif",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {formatINR(o.total)}
                      </span>
                      <button
                        onClick={() => viewOrder(o.id)}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: "#4F46E5",
                          font: "600 15px Inter,sans-serif",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        View order <ChevronRight />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const navItem: React.CSSProperties = {
  padding: "10px 14px",
  borderRadius: 10,
  color: "#57534E",
  font: "500 15px Inter,sans-serif",
};
