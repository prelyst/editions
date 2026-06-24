import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { PRODUCTS, CATS } from "../data/catalog";
import ProductCard from "../components/ProductCard";

type Sort = "featured" | "price-asc" | "price-desc";

const railBase: React.CSSProperties = {
  padding: "9px 16px",
  borderRadius: 9999,
  border: "1px solid #D6D3D1",
  background: "#fff",
  color: "#44403C",
  font: "500 14px/1 Inter,sans-serif",
  cursor: "pointer",
  transition: "border-color .15s,color .15s",
};
const railActive: React.CSSProperties = {
  padding: "9px 16px",
  borderRadius: 9999,
  border: "1px solid #4F46E5",
  background: "#EEF2FF",
  color: "#4F46E5",
  font: "600 14px/1 Inter,sans-serif",
  cursor: "pointer",
};

export default function PLP() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [sort, setSort] = useState<Sort>("featured");

  const activeCat = params.get("category") ?? "all";

  let products =
    activeCat === "all"
      ? PRODUCTS.slice()
      : PRODUCTS.filter((p) => p.category === activeCat);
  if (sort === "price-asc") products = products.slice().sort((a, b) => a.price - b.price);
  else if (sort === "price-desc")
    products = products.slice().sort((a, b) => b.price - a.price);

  const plpTitle = activeCat === "all" ? "Shop all prints" : activeCat;
  const plpCountLabel =
    products.length + (products.length === 1 ? " print" : " prints");

  const rail = [{ key: "all", label: "All prints" }].concat(
    CATS.map((c) => ({ key: c, label: c }))
  );

  const selectCat = (key: string) =>
    navigate(key === "all" ? "/shop" : "/shop?category=" + encodeURIComponent(key));

  return (
    <section style={{ maxWidth: 1180, margin: "0 auto", padding: "44px 32px 88px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 16,
          marginBottom: 34,
        }}
      >
        <div>
          <h1
            style={{
              font: "600 32px/1.1 Inter,sans-serif",
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            {plpTitle}
          </h1>
          <div
            style={{
              font: "500 14px Inter,sans-serif",
              color: "#78716C",
              marginTop: 8,
            }}
          >
            {plpCountLabel}
          </div>
        </div>
        <label
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            font: "500 14px Inter,sans-serif",
            color: "#57534E",
          }}
        >
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            style={{
              padding: "9px 12px",
              border: "1px solid #D6D3D1",
              borderRadius: 10,
              background: "#fff",
              font: "500 14px Inter,sans-serif",
              color: "#1C1917",
              cursor: "pointer",
            }}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginBottom: 36 }}>
        {rail.map((c) => {
          const active = activeCat === c.key;
          return (
            <button
              key={c.key}
              onClick={() => selectCat(c.key)}
              style={active ? railActive : railBase}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "40px 28px",
        }}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} variant="plp" />
        ))}
      </div>
    </section>
  );
}
