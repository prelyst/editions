import { useState } from "react";
import { useStore } from "../store";
import { formatINR } from "../format";
import { ADMIN_PER_PAGE } from "../data/orders";
import {
  SearchIcon,
  ShieldIcon,
  LockIcon,
  ChevronLeft,
  ChevronRight,
} from "../components/Icons";

const GRID_COLS: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "128px 1.6fr 116px 84px 116px 124px",
  gap: 16,
  alignItems: "center",
};

function adminChip(s: string): React.CSSProperties {
  const map: Record<string, React.CSSProperties> = {
    Processing: { background: "#FEF3C7", color: "#B45309" },
    Shipped: { background: "#EEF2FF", color: "#4F46E5" },
    Delivered: { background: "#DCFCE7", color: "#15803D" },
    Cancelled: { background: "#FEE2E2", color: "#B91C1C" },
  };
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "5px 12px",
    borderRadius: 9999,
    font: "600 12px Inter,sans-serif",
    whiteSpace: "nowrap",
    ...(map[s] || map.Processing),
  };
}

const pgBase: React.CSSProperties = {
  minWidth: 36,
  height: 36,
  padding: "0 9px",
  borderRadius: 9,
  border: "1px solid #D6D3D1",
  background: "#fff",
  color: "#44403C",
  font: "600 14px Inter,sans-serif",
  cursor: "pointer",
};
const pgActive: React.CSSProperties = {
  ...pgBase,
  border: "1px solid #1C1917",
  background: "#1C1917",
  color: "#fff",
};
const arrowBtn: React.CSSProperties = {
  width: 36,
  height: 36,
  borderRadius: 9,
  border: "1px solid #D6D3D1",
  background: "#fff",
  color: "#44403C",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const kpiCard: React.CSSProperties = {
  border: "1px solid #E7E5E4",
  borderRadius: 16,
  padding: "20px 22px",
  background: "#fff",
};
const kpiLabel: React.CSSProperties = {
  font: "600 12px Inter,sans-serif",
  letterSpacing: ".05em",
  textTransform: "uppercase",
  color: "#A8A29E",
};
const kpiValue: React.CSSProperties = {
  font: "700 28px Inter,sans-serif",
  fontVariantNumeric: "tabular-nums",
  marginTop: 8,
};

export default function Admin() {
  const { adminOrders, role, setRole } = useStore();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  if (role !== "admin") {
    return (
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "44px 32px 88px" }}>
        <div
          style={{
            border: "1px solid #E7E5E4",
            borderRadius: 18,
            padding: "72px 32px",
            textAlign: "center",
            background: "#fff",
            maxWidth: 520,
            margin: "40px auto",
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
              background: "#F5F5F4",
              color: "#78716C",
              marginBottom: 18,
            }}
          >
            <LockIcon />
          </div>
          <h3 style={{ font: "600 20px Inter,sans-serif", margin: "0 0 6px" }}>
            Restricted area
          </h3>
          <p style={{ fontSize: 15, color: "#57534E", margin: "0 0 22px" }}>
            The orders dashboard is only available to accounts with the admin role.
          </p>
          <button
            className="ed-btn-dark"
            onClick={() => setRole("admin")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#1C1917",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              padding: "12px 22px",
              font: "600 15px Inter,sans-serif",
              cursor: "pointer",
            }}
          >
            Switch to admin view
          </button>
        </div>
      </section>
    );
  }

  const revenue = adminOrders
    .filter((o) => o.status !== "Cancelled")
    .reduce((s, o) => s + o.total, 0);
  const pending = adminOrders.filter(
    (o) => o.status === "Processing" || o.status === "Shipped"
  ).length;

  const emailQ = email.trim().toLowerCase();
  const filtered = adminOrders.filter(
    (o) =>
      (status === "all" || o.status === status) &&
      (!emailQ || o.email.toLowerCase().includes(emailQ))
  );
  const perPage = ADMIN_PER_PAGE;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const curPage = Math.min(page, pages);
  const startIdx = (curPage - 1) * perPage;
  const rows = filtered.slice(startIdx, startIdx + perPage);

  const showingLabel =
    filtered.length === 0
      ? "No orders match your filters"
      : "Showing " +
        (startIdx + 1) +
        "–" +
        Math.min(startIdx + perPage, filtered.length) +
        " of " +
        filtered.length;

  const clearFilters = () => {
    setEmail("");
    setStatus("all");
    setPage(1);
  };

  return (
    <section style={{ maxWidth: 1180, margin: "0 auto", padding: "44px 32px 88px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
        <h1
          style={{
            font: "600 32px/1.1 Inter,sans-serif",
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          Orders
        </h1>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 9999,
            background: "#EEF2FF",
            color: "#4F46E5",
            font: "600 12px Inter,sans-serif",
          }}
        >
          <ShieldIcon width={13} strokeWidth={2.2} />
          Admin
        </span>
      </div>
      <p style={{ font: "500 14px Inter,sans-serif", color: "#78716C", margin: "0 0 28px" }}>
        Every order placed across the store, most recent first.
      </p>

      {/* KPIs */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 16,
          marginBottom: 28,
        }}
      >
        <div style={kpiCard}>
          <div style={kpiLabel}>Total orders</div>
          <div style={kpiValue}>{adminOrders.length}</div>
        </div>
        <div style={kpiCard}>
          <div style={kpiLabel}>Revenue</div>
          <div style={kpiValue}>{formatINR(revenue)}</div>
        </div>
        <div style={kpiCard}>
          <div style={kpiLabel}>Awaiting fulfilment</div>
          <div style={kpiValue}>{pending}</div>
        </div>
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div style={{ position: "relative", flex: 1, minWidth: 240 }}>
          <span
            style={{
              position: "absolute",
              left: 13,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#A8A29E",
              pointerEvents: "none",
            }}
          >
            <SearchIcon size={17} strokeWidth={2} />
          </span>
          <input
            className="ed-field"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setPage(1);
            }}
            placeholder="Filter by customer email"
            style={{
              width: "100%",
              padding: "11px 14px 11px 38px",
              border: "1px solid #D6D3D1",
              borderRadius: 10,
              font: "500 14px Inter,sans-serif",
              color: "#1C1917",
            }}
          />
        </div>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(1);
          }}
          style={{
            padding: "11px 14px",
            border: "1px solid #D6D3D1",
            borderRadius: 10,
            background: "#fff",
            font: "500 14px Inter,sans-serif",
            color: "#1C1917",
            cursor: "pointer",
          }}
        >
          <option value="all">All statuses</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <button
          className="ed-btn-ghost"
          onClick={clearFilters}
          style={{
            padding: "11px 16px",
            border: "1px solid #D6D3D1",
            borderRadius: 10,
            background: "#fff",
            color: "#57534E",
            font: "600 14px Inter,sans-serif",
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      </div>

      {/* Table */}
      <div
        style={{
          border: "1px solid #E7E5E4",
          borderRadius: 16,
          overflow: "hidden",
          background: "#fff",
        }}
      >
        <div
          style={{
            ...GRID_COLS,
            padding: "13px 20px",
            background: "#FAFAF9",
            borderBottom: "1px solid #E7E5E4",
            font: "600 11px Inter,sans-serif",
            letterSpacing: ".06em",
            textTransform: "uppercase",
            color: "#A8A29E",
          }}
        >
          <span>Order</span>
          <span>Customer</span>
          <span>Date</span>
          <span>Items</span>
          <span>Total</span>
          <span>Status</span>
        </div>
        {rows.length > 0 ? (
          rows.map((r) => (
            <div
              key={r.id}
              style={{
                ...GRID_COLS,
                padding: "15px 20px",
                borderTop: "1px solid #F0EEEC",
              }}
            >
              <span
                style={{
                  font: "600 14px Inter,sans-serif",
                  fontVariantNumeric: "tabular-nums",
                  color: "#1C1917",
                }}
              >
                {r.id}
              </span>
              <span style={{ minWidth: 0 }}>
                <span
                  style={{
                    display: "block",
                    font: "600 14px Inter,sans-serif",
                    color: "#1C1917",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {r.name}
                </span>
                <span
                  style={{
                    display: "block",
                    font: "500 13px Inter,sans-serif",
                    color: "#78716C",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {r.email}
                </span>
              </span>
              <span style={{ font: "500 14px Inter,sans-serif", color: "#57534E" }}>
                {r.date}
              </span>
              <span
                style={{
                  font: "500 14px Inter,sans-serif",
                  color: "#57534E",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {r.items + (r.items === 1 ? " item" : " items")}
              </span>
              <span
                style={{
                  font: "700 15px Inter,sans-serif",
                  fontVariantNumeric: "tabular-nums",
                  color: "#1C1917",
                }}
              >
                {formatINR(r.total)}
              </span>
              <span>
                <span style={adminChip(r.status)}>{r.status}</span>
              </span>
            </div>
          ))
        ) : (
          <div
            style={{
              padding: "56px 20px",
              textAlign: "center",
              font: "500 15px Inter,sans-serif",
              color: "#78716C",
            }}
          >
            No orders match your filters.
          </div>
        )}
      </div>

      {/* Pagination */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          marginTop: 18,
          flexWrap: "wrap",
        }}
      >
        <span style={{ font: "500 14px Inter,sans-serif", color: "#78716C" }}>
          {showingLabel}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <button
            className="ed-page-arrow"
            onClick={() => setPage(Math.max(1, curPage - 1))}
            aria-label="Previous page"
            style={arrowBtn}
          >
            <ChevronLeft />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              style={p === curPage ? pgActive : pgBase}
            >
              {p}
            </button>
          ))}
          <button
            className="ed-page-arrow"
            onClick={() => setPage(Math.min(pages, curPage + 1))}
            aria-label="Next page"
            style={arrowBtn}
          >
            <ChevronRight size={16} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
