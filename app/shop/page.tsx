"use client";
export const dynamic = 'force-dynamic';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const products = [
  { id: 1, img: "/product-1.jpg", name: "Multi-Layered Red Velvet Cake", description: "Vibrant crimson layers and thick cream cheese frosting signal premium quality and", price: 1499, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "Decadent Round Chocolate Cake", description: "Decadent round chocolate cake with rich dark frosting, elegant swirls, and shaved", price: 200, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "My Brand Blueberry Cheesecake", description: "Decadent My Brand Blueberry Cheesecake with luscious glaze and plump fruit.", price: 300, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "Inviting Dessert Premium,", description: "This inviting dessert is a premium, circular caramel cake, likely a multi-layere", price: 400, badge: "" }
];

const filters = ["All", "Cakes", "Cheesecakes", "Celebration", "Bestsellers"];

const useCases = [
  { label: "Birthdays", emoji: null, img: "/product-1.jpg", note: "Make it unforgettable" },
  { label: "Anniversaries", emoji: null, img: "/product-2.jpg", note: "Celebrate together" },
  { label: "Corporate Gifting", emoji: null, img: "/product-3.jpg", note: "Impress every time" },
  { label: "Weddings", emoji: null, img: "/product-4.jpg", note: "Sweet beginnings" },
];

const aspectRatios = ["5/6", "4/5", "3/4", "5/6"];

export default function ShopPage() {
  const { addItem } = useCart() ?? { addItem: () => {} };
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");
  const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .reveal { }
      .will-reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
      .visible { opacity: 1 !important; transform: translateY(0) !important; }
    `;
    document.head.appendChild(style);

    const els = document.querySelectorAll(".reveal");
    const vp = window.innerHeight;
    els.forEach(el => {
      if (el.getBoundingClientRect().top > vp) {
        el.classList.add("will-reveal");
      } else {
        el.classList.add("visible");
      }
    });
    const io = new IntersectionObserver((entries) => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove("will-reveal");
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    }), { threshold: 0.08 });
    els.forEach(el => io.observe(el));
    return () => { io.disconnect(); document.head.removeChild(style); };
  }, []);

  function handleAddToCart(e: React.MouseEvent, p: typeof products[0]) {
    e.stopPropagation();
    addItem({ id: crypto.randomUUID(), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedIds(prev => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedIds(prev => ({ ...prev, [p.id]: false })), 1500);
  }

  function handleViewProduct(p: typeof products[0]) {
    router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`);
  }

  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
      <Navbar />

      {/* PAGE HEADER */}
      <section
        className="reveal"
        style={{
          backgroundColor: "var(--bg)",
          paddingTop: "120px",
          paddingBottom: "48px",
          paddingLeft: "clamp(24px, 5vw, 80px)",
          paddingRight: "clamp(24px, 5vw, 80px)",
          borderBottom: "1px solid rgba(158, 14, 15, 0.12)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px" }}>
            <div>
              <span style={{
                display: "block",
                fontSize: "0.7rem",
                textTransform: "uppercase",
                letterSpacing: "0.22em",
                fontWeight: 600,
                color: "var(--accent)",
                marginBottom: "12px",
                fontFamily: "var(--font-body)",
              }}>
                Handcrafted with love
              </span>
              <h1 style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(3rem, 6vw, 5.5rem)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
                color: "var(--text)",
                margin: 0,
              }}>
                Our Full Collection
              </h1>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
              {filters.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  style={{
                    padding: "10px 20px",
                    borderRadius: "9999px",
                    border: activeFilter === f ? "none" : "1.5px solid rgba(158,14,15,0.25)",
                    background: activeFilter === f ? "var(--primary)" : "transparent",
                    color: activeFilter === f ? "#FAF5EE" : "var(--text)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "transform 0.15s ease",
                    letterSpacing: "0.03em",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  onMouseDown={e => (e.currentTarget.style.transform = "scale(0.97)")}
                  onMouseUp={e => (e.currentTarget.style.transform = "scale(1.04)")}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Trust strip */}
          <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            marginTop: "32px",
            fontSize: "0.8rem",
            color: "var(--muted)",
            fontFamily: "var(--font-body)",
          }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--accent)" stroke="none">
                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
              </svg>
              4.9 · 2,400+ happy customers
            </span>
            <span>🇮🇳 Baked fresh in India, daily</span>
            <span>Free delivery on orders above ₹999</span>
            <span>Custom orders welcome — 48hr notice</span>
          </div>
        </div>
      </section>

      {/* MASONRY PRODUCT GRID */}
      <section
        className="reveal"
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "64px clamp(24px, 5vw, 80px)",
        }}
      >
        {/* Desktop masonry via CSS columns */}
        <div
          style={{
            columnCount: 3,
            columnGap: "24px",
          }}
          className="shop-masonry"
        >
          <style>{`
            @media (max-width: 900px) { .shop-masonry { column-count: 2 !important; } }
            @media (max-width: 580px) { .shop-masonry { column-count: 1 !important; } }
          `}</style>

          {products.map((p, i) => (
            <article
              key={p.id}
              onClick={() => handleViewProduct(p)}
              style={{
                breakInside: "avoid",
                display: "inline-block",
                width: "100%",
                marginBottom: "24px",
                background: "#FFFDF8",
                border: "1.5px solid rgba(158,14,15,0.1)",
                borderRadius: "16px",
                overflow: "hidden",
                cursor: "pointer",
                boxShadow: "0 8px 30px -10px rgba(158,14,15,0.15)",
                transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 20px 50px -12px rgba(158,14,15,0.28)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 30px -10px rgba(158,14,15,0.15)";
              }}
            >
              {/* Image with staggered aspect ratios for masonry feel */}
              <div style={{ overflow: "hidden", position: "relative" }}>
                <img
                  src={p.img}
                  alt={p.name}
                  style={{
                    width: "100%",
                    aspectRatio: aspectRatios[i],
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.6s ease",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                />
                {/* Price badge */}
                <div style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  background: "var(--primary)",
                  color: "#FAF5EE",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  padding: "6px 12px",
                  borderRadius: "9999px",
                  letterSpacing: "0.02em",
                }}>
                  ₹{p.price.toLocaleString("en-IN")}
                </div>
              </div>

              {/* Card body */}
              <div style={{ padding: "20px 20px 24px" }}>
                <h3 style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.35rem",
                  fontWeight: 400,
                  fontStyle: "italic",
                  color: "var(--text)",
                  margin: "0 0 8px 0",
                  lineHeight: 1.2,
                  letterSpacing: "-0.01em",
                }}>
                  {p.name}
                </h3>
                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.875rem",
                  lineHeight: 1.65,
                  color: "var(--muted)",
                  margin: "0 0 20px 0",
                }}>
                  {p.description}
                </p>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {/* View Product */}
                  <button
                    onClick={e => { e.stopPropagation(); handleViewProduct(p); }}
                    style={{
                      flex: "1 1 auto",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      border: "1.5px solid var(--primary)",
                      background: "transparent",
                      color: "var(--primary)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      letterSpacing: "0.03em",
                      transition: "transform 0.15s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                    onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                    onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
                  >
                    View Product
                  </button>

                  {/* Add to Cart */}
                  <button
                    onClick={e => handleAddToCart(e, p)}
                    style={{
                      flex: "1 1 auto",
                      padding: "12px 16px",
                      borderRadius: "12px",
                      border: "none",
                      background: addedIds[p.id] ? "#2D7A3A" : "var(--primary)",
                      color: "#FAF5EE",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      cursor: "pointer",
                      letterSpacing: "0.03em",
                      transition: "background 0.3s ease, transform 0.15s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                    onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                    onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
                  >
                    {addedIds[p.id] ? "Added ✓" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* USE-CASE GALLERY — SIGNATURE ELEMENT */}
      <section
        className="reveal"
        id="use-cases"
        style={{
          backgroundColor: "var(--primary)",
          padding: "80px clamp(24px, 5vw, 80px)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "48px" }}>
            <span style={{
              display: "block",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              fontWeight: 600,
              color: "rgba(250,245,238,0.6)",
              fontFamily: "var(--font-body)",
              marginBottom: "12px",
            }}>
              Every occasion deserves
            </span>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.2rem, 4vw, 3.8rem)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "#FAF5EE",
              margin: 0,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}>
              A Cake Worth Remembering
            </h2>
          </div>

          {/* Horizontal scroll gallery */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
          className="use-case-grid"
          >
            <style>{`
              @media (max-width: 900px) { .use-case-grid { grid-template-columns: repeat(2, 1fr) !important; } }
              @media (max-width: 500px) { .use-case-grid { grid-template-columns: 1fr !important; } }
            `}</style>

            {useCases.map((uc, i) => (
              <div
                key={uc.label}
                onClick={() => router.push("/shop")}
                style={{
                  cursor: "pointer",
                  borderRadius: "16px",
                  overflow: "hidden",
                  position: "relative",
                  boxShadow: "0 12px 40px -8px rgba(0,0,0,0.35)",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-6px) scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 24px 60px -10px rgba(0,0,0,0.45)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow = "0 12px 40px -8px rgba(0,0,0,0.35)";
                }}
              >
                <div style={{ overflow: "hidden", aspectRatio: "3/4" }}>
                  <img
                    src={uc.img}
                    alt={`${uc.label} celebration cake`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.6s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.07)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                {/* Gradient overlay */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(26,10,10,0.75) 0%, rgba(26,10,10,0.1) 55%, transparent 100%)",
                  borderRadius: "16px",
                }} />
                <div style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "20px",
                  right: "20px",
                }}>
                  <p style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.7rem",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    fontWeight: 600,
                    color: "rgba(250,245,238,0.7)",
                    margin: "0 0 4px 0",
                  }}>
                    {uc.note}
                  </p>
                  <h3 style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.5rem",
                    fontWeight: 400,
                    fontStyle: "italic",
                    color: "#FAF5EE",
                    margin: 0,
                    lineHeight: 1.15,
                  }}>
                    {uc.label}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "40px", textAlign: "center" }}>
            <button
              onClick={() => router.push("/shop")}
              style={{
                padding: "16px 48px",
                borderRadius: "12px",
                border: "2px solid rgba(250,245,238,0.5)",
                background: "transparent",
                color: "#FAF5EE",
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                transition: "transform 0.15s ease, background 0.25s ease",
              }}
              onMouseEnter={e => {
                (e.currentTarget.style.transform = "scale(1.02)");
                (e.currentTarget.style.background = "rgba(250,245,238,0.1)");
              }}
              onMouseLeave={e => {
                (e.currentTarget.style.transform = "scale(1)");
                (e.currentTarget.style.background = "transparent");
              }}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
            >
              Order for Your Occasion
            </button>
          </div>
        </div>
      </section>

      {/* WHY ZEPPOLI — 3-UP BENEFITS */}
      <section
        className="reveal"
        style={{
          padding: "80px clamp(24px, 5vw, 80px)",
          backgroundColor: "var(--bg)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span style={{
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              fontWeight: 600,
              color: "var(--accent)",
              fontFamily: "var(--font-body)",
            }}>
              Why choose us
            </span>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "var(--text)",
              margin: "12px 0 0 0",
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
            }}>
              The Zeppoli Promise
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "32px",
          }}>
            {[
              {
                svg: (
                  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 22c0-5.523 4.477-10 10-10s10 4.477 10 10" />
                    <path d="M3 22h26" />
                    <path d="M16 12V8" />
                    <path d="M12 8h8" />
                    <circle cx="16" cy="6" r="2" />
                  </svg>
                ),
                label: "Baked Fresh Daily",
                sub: "No preservatives, honest ingredients. Every cake leaves our kitchen the same day it's ordered.",
              },
              {
                svg: (
                  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 3l3.09 6.26L26 10.27l-5 4.87 1.18 6.88L16 18.77l-6.18 3.25L11 15.14 6 10.27l6.91-1.01L16 3z" />
                  </svg>
                ),
                label: "Premium Ingredients",
                sub: "Sourced from trusted farms across India. Real butter, Belgian chocolate, and single-origin flavours.",
              },
              {
                svg: (
                  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="14" width="24" height="14" rx="2" />
                    <path d="M4 14h24" />
                    <path d="M16 14V28" />
                    <path d="M16 14c0-2-2-6 0-8 2-2 4 2 0 8" />
                    <path d="M16 14c0-2 2-6 0-8-2-2-4 2 0 8" />
                  </svg>
                ),
                label: "Celebration-Ready",
                sub: "Packaged in signature boxes — elegant enough to gift straight from delivery.",
              },
            ].map((b, i) => (
              <div
                key={b.label}
                style={{
                  background: "#FFFDF8",
                  border: "1.5px solid rgba(158,14,15,0.1)",
                  borderRadius: "16px",
                  padding: "40px 32px",
                  boxShadow: "0 8px 30px -10px rgba(158,14,15,0.12)",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px -12px rgba(158,14,15,0.22)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 30px -10px rgba(158,14,15,0.12)";
                }}
              >
                <div style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "16px",
                  background: "rgba(158,14,15,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                }}>
                  {b.svg}
                </div>
                <h3 style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.4rem",
                  fontWeight: 400,
                  fontStyle: "italic",
                  color: "var(--text)",
                  margin: "0 0 12px 0",
                }}>
                  {b.label}
                </h3>
                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.9rem",
                  lineHeight: 1.7,
                  color: "var(--muted)",
                  margin: 0,
                }}>
                  {b.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section
        className="reveal"
        style={{
          padding: "80px clamp(24px, 5vw, 80px)",
          backgroundColor: "#F5EDE0",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span style={{
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              fontWeight: 600,
              color: "var(--accent)",
              fontFamily: "var(--font-body)",
            }}>
              From our community
            </span>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 400,
              fontStyle: "italic",
              color: "var(--text)",
              margin: "12px 0 0 0",
              lineHeight: 1.1,
            }}>
              They Loved Every Slice
            </h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}>
            {[
              {
                name: "Priya Sharma",
                location: "Mumbai",
                rating: 5,
                review: "The Red Velvet cake was absolutely stunning. My daughter's birthday was made magical — every guest asked where we ordered from!",
                initials: "PS",
                color: "#D4A0A0",
              },
              {
                name: "Arjun Mehra",
                location: "Delhi",
                rating: 5,
                review: "Ordered the chocolate cake for our office anniversary. The packaging was premium and the taste? Unbelievably good. Ordering again next month.",
                initials: "AM",
                color: "#A07050",
              },
              {
                name: "Kavitha Nair",
                location: "Bangalore",
                rating: 5,
                review: "The blueberry cheesecake was so fresh — you could taste the real fruit. Delivered cold and perfectly intact. This is our go-to bakery now.",
                initials: "KN",
                color: "#B07080",
              },
            ].map((r) => (
              <div
                key={r.name}
                style={{
                  background: "#FFFDF8",
                  border: "1.5px solid rgba(158,14,15,0.1)",
                  borderRadius: "16px",
                  padding: "32px",
                  boxShadow: "0 8px 30px -10px rgba(158,14,15,0.1)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px -12px rgba(158,14,15,0.2)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 30px -10px rgba(158,14,15,0.1)";
                }}
              >
                {/* Stars */}
                <div style={{ display: "flex", gap: "3px", marginBottom: "16px" }}>
                  {Array.from({ length: r.rating }).map((_, si) => (
                    <svg key={si} width="16" height="16" viewBox="0 0 24 24" fill="var(--accent)" stroke="none">
                      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                    </svg>
                  ))}
                </div>

                <p style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.95rem",
                  lineHeight: 1.75,
                  color: "var(--text)",
                  margin: "0 0 24px 0",
                  fontStyle: "italic",
                }}>
                  "{r.review}"
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: r.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-heading)",
                    fontSize: "1rem",
                    fontWeight: 400,
                    color: "#FAF5EE",
                    flexShrink: 0,
                  }}>
                    {r.initials}
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "0.9rem", color: "var(--text)", margin: 0 }}>{r.name}</p>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "var(--muted)", margin: "2px 0 0 0" }}>{r.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <NewsletterSection />

      <Footer />
    </div>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      className="reveal"
      style={{
        padding: "96px clamp(24px, 5vw, 80px)",
        backgroundColor: "var(--bg)",
        borderTop: "1px solid rgba(158,14,15,0.1)",
      }}
    >
      <div style={{
        maxWidth: "640px",
        margin: "0 auto",
        textAlign: "center",
      }}>
        <span style={{
          fontSize: "0.7rem",
          textTransform: "uppercase",
          letterSpacing: "0.22em",
          fontWeight: 600,
          color: "var(--accent)",
          fontFamily: "var(--font-body)",
          display: "block",
          marginBottom: "12px",
        }}>
          Stay in the loop
        </span>
        <h2 style={{
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(2rem, 4vw, 3.2rem)",
          fontWeight: 400,
          fontStyle: "italic",
          color: "var(--text)",
          margin: "0 0 16px 0",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
        }}>
          Fresh From the Oven
        </h2>
        <p style={{
          fontFamily: "var(--font-body)",
          fontSize: "1rem",
          lineHeight: 1.7,
          color: "var(--muted)",
          margin: "0 0 40px 0",
        }}>
          New flavours, seasonal specials, and exclusive offers — delivered to your inbox before anyone else.
        </p>

        {status === "success" ? (
          <div style={{
            padding: "20px 32px",
            borderRadius: "12px",
            background: "rgba(45,122,58,0.1)",
            border: "1.5px solid rgba(45,122,58,0.3)",
            fontFamily: "var(--font-body)",
            fontSize: "1rem",
            color: "#1F5C2A",
            fontWeight: 600,
          }}>
            You're on the list! Watch your inbox for something sweet.
          </div>
        ) : (
          <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{
                flex: "1 1 240px",
                padding: "16px 20px",
                borderRadius: "12px",
                border: "1.5px solid rgba(158,14,15,0.2)",
                background: "#FFFDF8",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
                color: "var(--text)",
                outline: "none",
              }}
              onFocus={e => (e.currentTarget.style.borderColor = "var(--primary)")}
              onBlur={e => (e.currentTarget.style.borderColor = "rgba(158,14,15,0.2)")}
            />
            <button
              type="submit"
              disabled={status === "loading"}
              style={{
                padding: "16px 36px",
                borderRadius: "12px",
                border: "none",
                background: "var(--primary)",
                color: "#FAF5EE",
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                fontWeight: 700,
                cursor: status === "loading" ? "not-allowed" : "pointer",
                letterSpacing: "0.04em",
                opacity: status === "loading" ? 0.7 : 1,
                transition: "transform 0.15s ease, opacity 0.2s ease",
                boxShadow: "0 10px 30px -10px rgba(158,14,15,0.4)",
              }}
              onMouseEnter={e => { if (status !== "loading") e.currentTarget.style.transform = "scale(1.02)"; }}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={e => { if (status !== "loading") e.currentTarget.style.transform = "scale(1.02)"; }}
            >
              {status === "loading" ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        )}

        {status === "error" && (
          <p style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "#C0392B", marginTop: "12px" }}>
            Something went wrong. Please try again.
          </p>
        )}
      </div>
    </section>
  );
}