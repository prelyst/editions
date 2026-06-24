import { useNavigate } from "react-router-dom";
import { PRODUCTS, CATS } from "../data/catalog";
import ProductCard from "../components/ProductCard";
import { ArrowRight } from "../components/Icons";

const collections = CATS.map((c) => {
  const items = PRODUCTS.filter((p) => p.category === c);
  return { label: c, count: items.length + " prints", image: items[0].image };
});

const homeFeatured = PRODUCTS.slice(0, 8);

const features = [
  {
    title: "Archival quality",
    body: "Giclée printed on 310 gsm cotton rag, rated to last 100+ years without fading.",
  },
  {
    title: "Sustainably framed",
    body: "Frames are milled from FSC-certified timber and assembled to order in India.",
  },
  {
    title: "Ships in 5 days",
    body: "Carefully boxed and tracked. Free returns within 30 days, no questions asked.",
  },
];

export default function Home() {
  const navigate = useNavigate();
  const goCategory = (c: string) =>
    navigate("/shop?category=" + encodeURIComponent(c));

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        style={{
          position: "relative",
          borderBottom: "1px solid #1C1917",
          background: "#FAFAF9",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 32px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              alignItems: "center",
              minHeight: 620,
            }}
          >
            <div style={{ padding: "80px 64px 80px 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span
                  style={{
                    height: 1,
                    width: 46,
                    background: "#1C1917",
                    display: "block",
                  }}
                />
                <span
                  style={{
                    font: "600 12px/1 Inter,sans-serif",
                    letterSpacing: ".24em",
                    textTransform: "uppercase",
                    color: "#44403C",
                  }}
                >
                  Est. 2021 — New Delhi
                </span>
              </div>
              <h1
                style={{
                  fontFamily: "'Bodoni Moda',Georgia,serif",
                  fontWeight: 500,
                  fontSize: "clamp(46px,5.4vw,80px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.01em",
                  margin: "26px 0 0",
                  color: "#1C1917",
                }}
              >
                Prints worth
                <br />
                <span style={{ fontStyle: "italic", fontWeight: 400 }}>living</span> with.
              </h1>
              <p
                style={{
                  fontSize: 17,
                  lineHeight: 1.6,
                  color: "#57534E",
                  maxWidth: "38ch",
                  margin: "28px 0 0",
                }}
              >
                Limited-run, museum-grade archival prints from independent
                photographers — signed, numbered, and shipped framed.
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  marginTop: 38,
                  flexWrap: "wrap",
                }}
              >
                <button
                  className="ed-btn-dark"
                  onClick={() => navigate("/shop")}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    whiteSpace: "nowrap",
                    background: "#1C1917",
                    color: "#fff",
                    border: "none",
                    borderRadius: 9999,
                    padding: "15px 28px",
                    font: "600 15px/1 Inter,sans-serif",
                    cursor: "pointer",
                  }}
                >
                  Shop all prints <ArrowRight />
                </button>
                <span style={{ font: "500 14px Inter,sans-serif", color: "#78716C" }}>
                  Archival paper · Ships in 5 days
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            right: 0,
            width: "50vw",
          }}
        >
          <img
            src="https://picsum.photos/seed/coast77/1400/1700"
            alt="Coastal landscape"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(105deg, rgba(28,25,23,0) 62%, rgba(28,25,23,.24) 100%)",
            }}
          />
          <figure
            style={{
              position: "absolute",
              left: 34,
              bottom: 30,
              margin: 0,
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "9px 16px",
              background: "rgba(250,250,249,.86)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              borderRadius: 9999,
            }}
          >
            <span
              style={{
                font: "600 12px/1 Inter,sans-serif",
                letterSpacing: ".04em",
                color: "#1C1917",
              }}
            >
              Coastal fog
            </span>
            <span
              style={{
                width: 3,
                height: 3,
                borderRadius: 9999,
                background: "#A8A29E",
              }}
            />
            <span style={{ font: "500 12px/1 Inter,sans-serif", color: "#78716C" }}>
              Maya Iyer · № 04 / 50
            </span>
          </figure>
        </div>
      </section>

      {/* ===== COLLECTIONS ===== */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "80px 32px 0" }}>
        <h2
          style={{
            font: "600 24px/1.1 Inter,sans-serif",
            letterSpacing: "-0.02em",
            margin: "0 0 28px",
          }}
        >
          Shop by collection
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5,1fr)",
            gap: 20,
          }}
        >
          {collections.map((c) => (
            <button
              key={c.label}
              className="ed-collection"
              onClick={() => goCategory(c.label)}
              style={{
                display: "block",
                padding: 0,
                border: "none",
                background: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <div
                className="ed-collection-img"
                style={{
                  border: "1px solid #E7E5E4",
                  borderRadius: 3,
                  overflow: "hidden",
                  aspectRatio: "4 / 5",
                  background: "#F5F4F2",
                }}
              >
                <img
                  src={c.image}
                  alt={c.label}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 11,
                  font: "600 15px Inter,sans-serif",
                  letterSpacing: "-0.01em",
                }}
              >
                {c.label}
              </div>
              <div
                style={{
                  font: "500 13px Inter,sans-serif",
                  color: "#78716C",
                  marginTop: 1,
                }}
              >
                {c.count}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ===== NEW THIS WEEK ===== */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "72px 32px 92px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: 28,
          }}
        >
          <h2
            style={{
              font: "600 24px/1.1 Inter,sans-serif",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            New this week
          </h2>
          <button
            onClick={() => navigate("/shop")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              font: "600 14px Inter,sans-serif",
              color: "#4F46E5",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            View all <ArrowRight size={15} strokeWidth={2} />
          </button>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "36px 28px",
          }}
        >
          {homeFeatured.map((p) => (
            <ProductCard key={p.id} product={p} variant="home" />
          ))}
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section style={{ borderTop: "1px solid #E7E5E4" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "64px 32px",
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 56,
          }}
        >
          {features.map((f) => (
            <div key={f.title}>
              <h4 style={{ font: "600 16px Inter,sans-serif", margin: "0 0 8px" }}>
                {f.title}
              </h4>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: "#57534E",
                  margin: 0,
                }}
              >
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
