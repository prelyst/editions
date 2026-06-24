import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PRODUCTS } from "../data/catalog";
import { formatINR } from "../format";
import { SHOW_PHOTOGRAPHER, DEFAULT_SIZE_LABEL, DEFAULT_FRAME_LABEL } from "../config";
import { useStore } from "../store";
import ProductCard from "../components/ProductCard";
import { StarIcon, MinusIcon, PlusIcon } from "../components/Icons";

export default function PDP() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToBag } = useStore();

  const [qty, setQty] = useState(1);

  // Reset quantity when navigating between products (e.g. via "related").
  useEffect(() => {
    setQty(1);
    window.scrollTo({ top: 0 });
  }, [id]);

  const cp = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
  const cpDesc =
    cp.title +
    " — a limited-edition print by " +
    cp.photographer +
    ". Archival giclée on 310 gsm cotton rag, signed and numbered in an edition of 50.";

  let related = PRODUCTS.filter((p) => p.category === cp.category && p.id !== cp.id);
  if (related.length < 4)
    related = related.concat(
      PRODUCTS.filter((p) => p.id !== cp.id && !related.find((r) => r.id === p.id))
    );
  related = related.slice(0, 4);

  const addFromPdp = () => {
    addToBag(cp.id, qty);
    navigate("/cart");
  };

  return (
    <section style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 32px 88px" }}>
      {/* breadcrumb */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          font: "500 14px Inter,sans-serif",
          color: "#78716C",
          marginBottom: 32,
        }}
      >
        <button
          className="ed-link"
          onClick={() => navigate("/shop")}
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            color: "#78716C",
            font: "inherit",
          }}
        >
          Shop all
        </button>
        <span>/</span>
        <span>{cp.category}</span>
        <span>/</span>
        <span style={{ color: "#1C1917" }}>{cp.title}</span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 400px",
          gap: 56,
          alignItems: "start",
        }}
      >
        <div
          style={{
            position: "sticky",
            top: 88,
            border: "1px solid #E7E5E4",
            borderRadius: 3,
            overflow: "hidden",
            background: "#fff",
          }}
        >
          <img
            src={cp.image}
            alt={cp.title}
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "4 / 5",
              objectFit: "cover",
            }}
          />
        </div>

        <div>
          <div
            style={{
              font: "600 12px Inter,sans-serif",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              color: "#4F46E5",
            }}
          >
            {cp.category}
          </div>
          <h1
            style={{
              font: "600 30px/1.14 Inter,sans-serif",
              letterSpacing: "-0.03em",
              margin: "12px 0 0",
            }}
          >
            {cp.title}
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 12 }}>
            {SHOW_PHOTOGRAPHER && (
              <span style={{ font: "500 15px Inter,sans-serif", color: "#57534E" }}>
                by {cp.photographer}
              </span>
            )}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                font: "500 14px Inter,sans-serif",
                color: "#57534E",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              <StarIcon />
              <strong style={{ fontWeight: 700, color: "#1C1917" }}>4.9</strong> (32)
            </span>
          </div>
          <div
            style={{
              font: "700 26px Inter,sans-serif",
              fontVariantNumeric: "tabular-nums",
              margin: "24px 0 0",
            }}
          >
            {formatINR(cp.price)}
          </div>

          {/* Fixed configuration — A4 print, black frame */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginTop: 16,
              padding: "8px 14px",
              borderRadius: 9999,
              background: "#F5F5F4",
              font: "500 13px Inter,sans-serif",
              color: "#57534E",
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: 9999,
                background: "#1C1917",
                border: "1px solid rgba(28,25,23,.18)",
              }}
            />
            {DEFAULT_SIZE_LABEL} print · {DEFAULT_FRAME_LABEL} frame
          </div>

          {/* Qty + Add */}
          <div style={{ display: "flex", gap: 12, marginTop: 30, alignItems: "stretch" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #D6D3D1",
                borderRadius: 10,
                overflow: "hidden",
              }}
            >
              <button
                className="ed-icon-btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease"
                style={stepBtn}
              >
                <MinusIcon />
              </button>
              <span
                style={{
                  minWidth: 36,
                  textAlign: "center",
                  font: "600 16px Inter,sans-serif",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {qty}
              </span>
              <button
                className="ed-icon-btn"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase"
                style={stepBtn}
              >
                <PlusIcon />
              </button>
            </div>
            <button
              className="ed-btn-indigo"
              onClick={addFromPdp}
              style={{
                flex: 1,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 9,
                background: "#4F46E5",
                color: "#fff",
                border: "none",
                borderRadius: 10,
                padding: "0 24px",
                height: 48,
                font: "600 15px Inter,sans-serif",
                cursor: "pointer",
              }}
            >
              Add to bag
            </button>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              marginTop: 26,
              paddingTop: 24,
              borderTop: "1px solid #E7E5E4",
              color: "#57534E",
              font: "500 14px Inter,sans-serif",
            }}
          >
            <span>Archival giclée, signed &amp; numbered — edition of 50</span>
            <span>Ships in 5 days · free returns within 30 days</span>
          </div>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.65,
              color: "#57534E",
              margin: "22px 0 0",
            }}
          >
            {cpDesc}
          </p>
        </div>
      </div>

      <div style={{ marginTop: 88 }}>
        <h2
          style={{
            font: "600 22px/1.1 Inter,sans-serif",
            letterSpacing: "-0.02em",
            margin: "0 0 28px",
          }}
        >
          You may also like
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 28,
          }}
        >
          {related.map((p) => (
            <ProductCard key={p.id} product={p} variant="related" />
          ))}
        </div>
      </div>
    </section>
  );
}

const stepBtn: React.CSSProperties = {
  width: 44,
  height: 48,
  border: "none",
  background: "#fff",
  cursor: "pointer",
  color: "#1C1917",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
