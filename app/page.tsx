"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../components/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const products = [
  {
    id: 1,
    img: "/product-1.jpg",
    name: "Multi-Layered Red Velvet Cake",
    description: "Vibrant crimson layers and thick cream cheese frosting signal premium quality and indulgence.",
    price: 1499,
  },
  {
    id: 2,
    img: "/product-2.jpg",
    name: "Decadent Round Chocolate Cake",
    description: "Decadent round chocolate cake with rich dark frosting, elegant swirls, and shaved chocolate topping.",
    price: 200,
  },
  {
    id: 3,
    img: "/product-3.jpg",
    name: "My Brand Blueberry Cheesecake",
    description: "Decadent My Brand Blueberry Cheesecake with luscious glaze and plump fruit.",
    price: 300,
  },
  {
    id: 4,
    img: "/product-4.jpg",
    name: "Inviting Dessert Premium,",
    description: "This inviting dessert is a premium, circular caramel cake, likely a multi-layere",
    price: 400,
  },
];

const faqs = [
  {
    q: "Do you deliver across India?",
    a: "Yes! We deliver to all major cities and towns across India. Orders above ₹999 get free delivery. Cakes are packed in temperature-controlled boxes to ensure freshness.",
  },
  {
    q: "Can I customise a cake for a special occasion?",
    a: "Absolutely. We take custom orders for birthdays, anniversaries, weddings, and corporate events. Contact us at least 48 hours in advance for custom creations.",
  },
  {
    q: "Are your cakes made fresh daily?",
    a: "Every cake is baked fresh on the day of dispatch. We use no artificial preservatives — just real butter, premium chocolate, and honest ingredients.",
  },
  {
    q: "What is the shelf life of your cakes?",
    a: "Our cakes stay at their best for 3 days when refrigerated. We recommend consuming within 24 hours for the freshest experience. Do not freeze.",
  },
  {
    q: "Do you offer eggless options?",
    a: "Yes! Most of our cakes are available in eggless variants at no additional charge. Simply select the eggless option on the product page.",
  },
];

const benefits = [
  {
    label: "Baked Fresh Daily",
    sub: "No preservatives, ever",
    svg: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 22c0-5.523 4.477-10 10-10s10 4.477 10 10" />
        <path d="M3 22h26" />
        <path d="M16 12V8" />
        <path d="M12 8h8" />
        <circle cx="16" cy="6" r="2" />
      </svg>
    ),
  },
  {
    label: "Premium Ingredients",
    sub: "Sourced from trusted farms",
    svg: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 3l3.09 6.26L26 10.27l-5 4.87 1.18 6.88L16 18.77l-6.18 3.25L11 15.14 6 10.27l6.91-1.01L16 3z" />
      </svg>
    ),
  },
  {
    label: "Celebration-Ready",
    sub: "Packaged for gifting & events",
    svg: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="14" width="24" height="14" rx="2" />
        <path d="M4 14h24" />
        <path d="M16 14V28" />
        <path d="M16 14c0 0-2-6 0-8 2-2 4 2 0 8" />
        <path d="M16 14c0 0 2-6 0-8-2-2-4 2 0 8" />
      </svg>
    ),
  },
];

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "The Red Velvet cake was absolutely stunning. The cream cheese frosting was perfectly tangy and the cake itself was so moist. Ordered for my daughter's birthday — everyone was floored.",
    img: "https://api.dicebear.com/7.x/notionists/svg?seed=priya&backgroundColor=ffd5dc",
  },
  {
    name: "Arjun Mehta",
    location: "Bengaluru",
    rating: 5,
    text: "Zeppoli never disappoints. The Chocolate Cake arrived perfectly packaged and tasted like something from a Paris patisserie. Will be ordering every month.",
    img: "https://api.dicebear.com/7.x/notionists/svg?seed=arjun&backgroundColor=d1e8ff",
  },
  {
    name: "Sneha Iyer",
    location: "Chennai",
    rating: 5,
    text: "Ordered the Blueberry Cheesecake for a dinner party and it was the showstopper of the evening. The glaze was luscious. Truly premium quality.",
    img: "https://api.dicebear.com/7.x/notionists/svg?seed=sneha&backgroundColor=d6f5d6",
  },
];

const useCases = [
  { label: "Birthday Celebrations", img: "/product-1.jpg" },
  { label: "Anniversary Gifting", img: "/product-2.jpg" },
  { label: "Corporate Events", img: "/product-3.jpg" },
  { label: "Festive Occasions", img: "/product-4.jpg" },
];

export default function HomePage() {
  const router = useRouter();
  const { addItem } = useCart();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [subStatus, setSubStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [addedId, setAddedId] = useState<number | null>(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,300;1,9..144,400;1,9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
      :root {
        --bg: #FAF5EE;
        --surface: #C4763A;
        --primary: #9E0E0F;
        --accent: #9D191B;
        --text: #1A0A0A;
        --muted: #B07070;
        --font-heading: 'Fraunces', serif;
        --font-body: 'Plus Jakarta Sans', sans-serif;
      }
      body { background: var(--bg); color: var(--text); font-family: var(--font-body); }
      .reveal { opacity: 1; transform: translateY(0); transition: opacity 0.7s ease, transform 0.7s ease; }
      .will-reveal { opacity: 0; transform: translateY(28px); }
      .visible { opacity: 1 !important; transform: translateY(0) !important; }
      .faq-body { overflow: hidden; transition: max-height 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease; }
    `;
    document.head.appendChild(style);

    const els = document.querySelectorAll(".reveal");
    const vp = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > vp) {
        el.classList.add("will-reveal");
      } else {
        el.classList.add("visible");
      }
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("will-reveal");
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      document.head.removeChild(style);
    };
  }, []);

  const handleAddToCart = (p: typeof products[0]) => {
    addItem({ id: String(p.id), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedId(p.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setSubStatus("done");
      setEmail("");
    } catch {
      setSubStatus("error");
    }
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
      <Navbar />

      {/* ── HERO: Collage Layout ── */}
      <section
        style={{
          background: "var(--bg)",
          padding: "0",
          minHeight: "100vh",
          display: "flex",
          alignItems: "stretch",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "auto",
            gap: "0",
            minHeight: "100vh",
          }}
        >
          {/* Left column: headline anchored, collage images */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "120px 48px 80px 64px",
              position: "relative",
            }}
          >
            {/* Trust pill */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "32px" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(158,14,15,0.08)",
                  color: "var(--primary)",
                  padding: "6px 14px",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  fontFamily: "var(--font-body)",
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--primary)"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/></svg>
                4.9 · 2,400+ Happy Customers
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(196,118,58,0.1)",
                  color: "var(--surface)",
                  padding: "6px 14px",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  fontFamily: "var(--font-body)",
                }}
              >
                Free Delivery above ₹999
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  background: "rgba(26,10,10,0.06)",
                  color: "var(--text)",
                  padding: "6px 14px",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  fontFamily: "var(--font-body)",
                }}
              >
                🇮🇳 Made in India
              </span>
            </div>

            {/* Big headline */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <p
                style={{
                  fontSize: "0.72rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.22em",
                  fontWeight: 700,
                  color: "var(--muted)",
                  marginBottom: "16px",
                  fontFamily: "var(--font-body)",
                }}
              >
                Artisan Patisserie — Since 2019
              </p>
              <h1
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(3.2rem, 5.5vw, 6rem)",
                  fontWeight: 700,
                  lineHeight: 1.0,
                  letterSpacing: "-0.025em",
                  color: "var(--text)",
                  marginBottom: "24px",
                }}
              >
                Every Bite,<br />
                <em style={{ color: "var(--primary)", fontStyle: "italic" }}>A Reason</em>
                <br />
                to Celebrate.
              </h1>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.75,
                  color: "var(--muted)",
                  maxWidth: "400px",
                  marginBottom: "40px",
                  fontFamily: "var(--font-body)",
                }}
              >
                Handcrafted cakes made with premium ingredients, baked fresh daily — for your most indulgent moments.
              </p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <button
                  onClick={() => router.push("/shop")}
                  style={{
                    padding: "16px 40px",
                    borderRadius: "12px",
                    border: "none",
                    cursor: "pointer",
                    background: "var(--primary)",
                    color: "#FAF5EE",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    fontFamily: "var(--font-body)",
                    letterSpacing: "0.03em",
                    boxShadow: "0 12px 32px -10px #9E0E0F80",
                    transition: "transform 0.15s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                  onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                >
                  Shop Now
                </button>
                <button
                  onClick={() => document.getElementById("use-cases")?.scrollIntoView({ behavior: "smooth" })}
                  style={{
                    padding: "16px 32px",
                    borderRadius: "12px",
                    border: "2px solid rgba(158,14,15,0.25)",
                    cursor: "pointer",
                    background: "transparent",
                    color: "var(--primary)",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    fontFamily: "var(--font-body)",
                    transition: "transform 0.15s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                  onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                >
                  Our Occasions
                </button>
              </div>
            </div>

            {/* Bottom accent text */}
            <p
              style={{
                marginTop: "48px",
                fontSize: "0.8rem",
                color: "var(--muted)",
                fontFamily: "var(--font-heading)",
                fontStyle: "italic",
                letterSpacing: "0.04em",
              }}
            >
              "Baked with obsession. Delivered with love."
            </p>
          </div>

          {/* Right column: collage of 3 images */}
          <div
            style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1fr 1fr",
              gap: "12px",
              padding: "80px 48px 80px 24px",
            }}
          >
            {/* Large featured image — spans both rows on left */}
            <div
              style={{
                gridRow: "1 / 3",
                overflow: "hidden",
                borderRadius: "20px",
                boxShadow: "0 32px 64px -20px #9E0E0F50",
                cursor: "pointer",
              }}
              onClick={() =>
                router.push(
                  `/product?name=${encodeURIComponent(products[0].name)}&price=${products[0].price}&img=${encodeURIComponent(products[0].img)}`
                )
              }
            >
              <img
                src="/product-1.jpg"
                alt="Multi-Layered Red Velvet Cake by Zeppoli Bakers"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.7s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>

            {/* Top-right image */}
            <div
              style={{
                overflow: "hidden",
                borderRadius: "16px",
                boxShadow: "0 16px 40px -12px #9E0E0F40",
                cursor: "pointer",
              }}
              onClick={() =>
                router.push(
                  `/product?name=${encodeURIComponent(products[1].name)}&price=${products[1].price}&img=${encodeURIComponent(products[1].img)}`
                )
              }
            >
              <img
                src="/product-2.jpg"
                alt="Decadent Round Chocolate Cake by Zeppoli Bakers"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.7s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>

            {/* Bottom-right image + price overlay */}
            <div
              style={{
                overflow: "hidden",
                borderRadius: "16px",
                boxShadow: "0 16px 40px -12px #9E0E0F40",
                cursor: "pointer",
                position: "relative",
              }}
              onClick={() =>
                router.push(
                  `/product?name=${encodeURIComponent(products[2].name)}&price=${products[2].price}&img=${encodeURIComponent(products[2].img)}`
                )
              }
            >
              <img
                src="/product-3.jpg"
                alt="My Brand Blueberry Cheesecake by Zeppoli Bakers"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.7s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "12px",
                  left: "12px",
                  background: "var(--primary)",
                  color: "#FAF5EE",
                  padding: "6px 14px",
                  borderRadius: "9999px",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.04em",
                }}
              >
                from ₹300
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ROW ── */}
      <section
        className="reveal"
        style={{
          background: "var(--primary)",
          padding: "64px 48px",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "40px",
          }}
        >
          {benefits.map((b, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "16px",
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: "rgba(250,245,238,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#FAF5EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {i === 0 && (
                    <>
                      <path d="M4 26c0-6.627 5.373-12 12-12s12 5.373 12 12" />
                      <path d="M2 26h28" />
                      <path d="M16 14V9" />
                      <rect x="12" y="7" width="8" height="3" rx="1.5" />
                      <circle cx="16" cy="5" r="2" />
                    </>
                  )}
                  {i === 1 && (
                    <path d="M16 3l3.09 6.26L26 10.27l-5 4.87 1.18 6.88L16 18.77l-6.18 3.25L11 15.14 6 10.27l6.91-1.01L16 3z" />
                  )}
                  {i === 2 && (
                    <>
                      <rect x="4" y="14" width="24" height="14" rx="2" />
                      <path d="M4 14h24" />
                      <path d="M16 14V28" />
                      <path d="M16 14c0-3-2-7 0-9 2-2 4 0 0 9" />
                      <path d="M16 14c0-3 2-7 0-9-2-2-4 0 0 9" />
                    </>
                  )}
                </svg>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#FAF5EE",
                    marginBottom: "6px",
                  }}
                >
                  {b.label}
                </p>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(250,245,238,0.7)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {b.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: "96px 48px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "56px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <p
                style={{
                  fontSize: "0.72rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.22em",
                  fontWeight: 700,
                  color: "var(--muted)",
                  marginBottom: "8px",
                  fontFamily: "var(--font-body)",
                }}
              >
                Our Bestsellers
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2rem, 3.5vw, 3.2rem)",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  color: "var(--text)",
                }}
              >
                Crafted to{" "}
                <em style={{ color: "var(--primary)", fontStyle: "italic" }}>Impress</em>
              </h2>
            </div>
            <button
              onClick={() => router.push("/shop")}
              style={{
                padding: "12px 28px",
                borderRadius: "12px",
                border: "2px solid var(--primary)",
                cursor: "pointer",
                background: "transparent",
                color: "var(--primary)",
                fontWeight: 600,
                fontSize: "0.9rem",
                fontFamily: "var(--font-body)",
                transition: "transform 0.15s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              View All
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "32px",
            }}
          >
            {products.map((p) => (
              <article
                key={p.id}
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  border: "1px solid rgba(158,14,15,0.1)",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                  boxShadow: "0 8px 30px -10px #9E0E0F30",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px -12px #9E0E0F50";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 30px -10px #9E0E0F30";
                }}
                onClick={() =>
                  router.push(
                    `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                  )
                }
              >
                <div style={{ overflow: "hidden", aspectRatio: "4/3" }}>
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <div style={{ padding: "20px 20px 24px" }}>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      color: "var(--text)",
                      marginBottom: "6px",
                      lineHeight: 1.3,
                    }}
                  >
                    {p.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--muted)",
                      lineHeight: 1.6,
                      marginBottom: "16px",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {p.description}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.3rem",
                        fontWeight: 700,
                        color: "var(--primary)",
                      }}
                    >
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(p);
                      }}
                      style={{
                        padding: "9px 20px",
                        borderRadius: "10px",
                        border: "none",
                        cursor: "pointer",
                        background: addedId === p.id ? "#2d7a3a" : "var(--primary)",
                        color: "#FAF5EE",
                        fontWeight: 600,
                        fontSize: "0.82rem",
                        fontFamily: "var(--font-body)",
                        transition: "transform 0.15s ease, background 0.3s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                    >
                      {addedId === p.id ? "✓ Added" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE-CASE GALLERY (Signature Element) ── */}
      <section
        id="use-cases"
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: "0 0 96px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 48px" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p
              style={{
                fontSize: "0.72rem",
                textTransform: "uppercase",
                letterSpacing: "0.22em",
                fontWeight: 700,
                color: "var(--muted)",
                marginBottom: "8px",
                fontFamily: "var(--font-body)",
              }}
            >
              Every Occasion, a Cake Worth Remembering
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text)",
              }}
            >
              Cakes for{" "}
              <em style={{ color: "var(--primary)", fontStyle: "italic" }}>Every Moment</em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            {useCases.map((uc, i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "20px",
                  cursor: "pointer",
                  aspectRatio: i % 2 === 0 ? "3/4" : "3/3.5",
                  boxShadow: "0 12px 32px -10px #9E0E0F40",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onClick={() => router.push("/shop")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 24px 48px -12px #9E0E0F50";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 12px 32px -10px #9E0E0F40";
                }}
              >
                <img
                  src={uc.img}
                  alt={uc.label}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.7s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(26,10,10,0.72) 0%, transparent 55%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "20px",
                    right: "20px",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      color: "#FAF5EE",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {uc.label}
                  </p>
                  <p
                    style={{
                      fontSize: "0.78rem",
                      color: "rgba(250,245,238,0.7)",
                      marginTop: "4px",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    Shop the collection →
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section
        className="reveal"
        style={{
          background: "#FAF0E8",
          padding: "96px 48px",
        }}
      >
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p
              style={{
                fontSize: "0.72rem",
                textTransform: "uppercase",
                letterSpacing: "0.22em",
                fontWeight: 700,
                color: "var(--muted)",
                marginBottom: "8px",
                fontFamily: "var(--font-body)",
              }}
            >
              Got Questions?
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text)",
              }}
            >
              Frequently Asked
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  borderBottom: "1px solid rgba(158,14,15,0.15)",
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "24px 0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                    outline: "none",
                  }}
                  aria-expanded={openFaq === i}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: openFaq === i ? "var(--primary)" : "var(--text)",
                      transition: "color 0.25s ease",
                    }}
                  >
                    {faq.q}
                  </span>
                  <span
                    style={{
                      flexShrink: 0,
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: openFaq === i ? "var(--primary)" : "rgba(158,14,15,0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background 0.25s ease, transform 0.3s ease",
                      transform: openFaq === i ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke={openFaq === i ? "#FAF5EE" : "var(--primary)"} strokeWidth="2" strokeLinecap="round">
                      <path d="M7 2v10M2 7h10" />
                    </svg>
                  </span>
                </button>
                <div
                  className="faq-body"
                  style={{
                    maxHeight: openFaq === i ? "300px" : "0",
                    opacity: openFaq === i ? 1 : 0,
                  }}
                >
                  <p
                    style={{
                      padding: "0 40px 24px 0",
                      fontSize: "0.95rem",
                      lineHeight: 1.75,
                      color: "var(--muted)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section
        className="reveal"
        style={{
          background: "var(--bg)",
          padding: "96px 48px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <p
              style={{
                fontSize: "0.72rem",
                textTransform: "uppercase",
                letterSpacing: "0.22em",
                fontWeight: 700,
                color: "var(--muted)",
                marginBottom: "8px",
                fontFamily: "var(--font-body)",
              }}
            >
              What People Are Saying
            </p>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--text)",
              }}
            >
              Loved by{" "}
              <em style={{ color: "var(--primary)", fontStyle: "italic" }}>Sweet Souls</em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "28px",
            }}
          >
            {reviews.map((r, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "32px",
                  boxShadow: "0 8px 30px -10px #9E0E0F30",
                  border: "1px solid rgba(158,14,15,0.08)",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 20px 50px -12px #9E0E0F50";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 30px -10px #9E0E0F30";
                }}
              >
                {/* Stars */}
                <div style={{ display: "flex", gap: "3px", marginBottom: "16px" }}>
                  {Array.from({ length: r.rating }).map((_, si) => (
                    <svg key={si} width="16" height="16" viewBox="0 0 24 24" fill="var(--primary)">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                  ))}
                </div>
                <p
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.75,
                    color: "var(--text)",
                    marginBottom: "24px",
                    fontFamily: "var(--font-body)",
                    fontStyle: "italic",
                  }}
                >
                  "{r.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      overflow: "hidden",
                      border: "2px solid rgba(158,14,15,0.2)",
                      flexShrink: 0,
                      background: "#f0e6e6",
                    }}
                  >
                    <img src={r.img} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: "var(--text)",
                      }}
                    >
                      {r.name}
                    </p>
                    <p
                      style={{
                        fontSize: "0.78rem",
                        color: "var(--muted)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {r.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section
        className="reveal"
        style={{
          background: "var(--primary)",
          padding: "96px 48px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "rgba(250,245,238,0.05)",
            top: "-160px",
            right: "-80px",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "250px",
            height: "250px",
            borderRadius: "50%",
            background: "rgba(250,245,238,0.05)",
            bottom: "-80px",
            left: "-60px",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          <p
            style={{
              fontSize: "0.72rem",
              textTransform: "uppercase",
              letterSpacing: "0.22em",
              fontWeight: 700,
              color: "rgba(250,245,238,0.6)",
              marginBottom: "12px",
              fontFamily: "var(--font-body)",
            }}
          >
            Stay in the Loop
          </p>
          <h2
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#FAF5EE",
              marginBottom: "16px",
              lineHeight: 1.1,
            }}
          >
            First Bite of Every
            <br />
            <em style={{ fontStyle: "italic" }}>New Creation</em>
          </h2>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.7,
              color: "rgba(250,245,238,0.7)",
              marginBottom: "40px",
              fontFamily: "var(--font-body)",
            }}
          >
            New flavours, seasonal drops, and exclusive subscriber offers — delivered to your inbox.
          </p>

          {subStatus === "done" ? (
            <div
              style={{
                background: "rgba(250,245,238,0.15)",
                borderRadius: "16px",
                padding: "24px 32px",
                color: "#FAF5EE",
                fontFamily: "var(--font-heading)",
                fontSize: "1.2rem",
                fontWeight: 700,
              }}
            >
              You're on the list! 🎂 Watch your inbox.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  flex: "1",
                  minWidth: "240px",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  border: "none",
                  background: "rgba(250,245,238,0.15)",
                  color: "#FAF5EE",
                  fontSize: "0.95rem",
                  fontFamily: "var(--font-body)",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                disabled={subStatus === "loading"}
                style={{
                  padding: "16px 36px",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  background: "#FAF5EE",
                  color: "var(--primary)",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  fontFamily: "var(--font-body)",
                  transition: "transform 0.15s ease",
                  opacity: subStatus === "loading" ? 0.7 : 1,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                {subStatus === "loading" ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
          )}
          {subStatus === "error" && (
            <p style={{ marginTop: "12px", color: "rgba(250,245,238,0.7)", fontSize: "0.85rem", fontFamily: "var(--font-body)" }}>
              Something went wrong. Please try again.
            </p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}