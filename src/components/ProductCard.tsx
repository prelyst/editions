import { useNavigate } from "react-router-dom";
import type { Product } from "../data/catalog";
import { formatINR } from "../format";
import { SHOW_PHOTOGRAPHER } from "../config";

type Variant = "home" | "plp" | "related";

export default function ProductCard({
  product,
  variant,
}: {
  product: Product;
  variant: Variant;
}) {
  const navigate = useNavigate();
  const priceLabel = "From " + formatINR(product.price);
  const infoMarginTop = variant === "related" ? 13 : 14;

  return (
    <div
      className="ed-card"
      onClick={() => navigate("/product/" + product.id)}
      style={{ cursor: "pointer" }}
    >
      <div
        className="ed-card-img"
        style={{
          border: "1px solid #E7E5E4",
          borderRadius: 3,
          overflow: "hidden",
          background: "#fff",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            display: "block",
            width: "100%",
            aspectRatio: "4 / 5",
            objectFit: "cover",
          }}
        />
      </div>
      <div style={{ marginTop: infoMarginTop }}>
        {variant === "plp" ? (
          <>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <div style={{ font: "600 15px Inter,sans-serif", letterSpacing: "-0.01em" }}>
                {product.title}
              </div>
              <div
                style={{
                  font: "600 15px Inter,sans-serif",
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                }}
              >
                {priceLabel}
              </div>
            </div>
            {SHOW_PHOTOGRAPHER && (
              <div
                style={{
                  font: "500 13px Inter,sans-serif",
                  color: "#78716C",
                  marginTop: 3,
                }}
              >
                {product.photographer}
              </div>
            )}
          </>
        ) : (
          <>
            <div style={{ font: "600 15px Inter,sans-serif", letterSpacing: "-0.01em" }}>
              {product.title}
            </div>
            {variant === "home" && SHOW_PHOTOGRAPHER && (
              <div
                style={{
                  font: "500 13px Inter,sans-serif",
                  color: "#78716C",
                  marginTop: 2,
                }}
              >
                {product.photographer}
              </div>
            )}
            <div
              style={{
                marginTop: variant === "home" ? 7 : 5,
                font: "600 15px Inter,sans-serif",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {priceLabel}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
