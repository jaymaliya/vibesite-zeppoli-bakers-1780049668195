"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const products = [
  { id: 1, img: "/product-1.jpg", name: "Multi-Layered Red Velvet Cake", description: "Vibrant crimson layers and thick cream cheese frosting signal premium quality and indulgence.", price: 1499 },
  { id: 2, img: "/product-2.jpg", name: "Decadent Round Chocolate Cake", description: "Decadent round chocolate cake with rich dark frosting, elegant swirls, and shaved chocolate topping.", price: 1299 },
  { id: 3, img: "/product-3.jpg", name: "My Brand Blueberry Cheesecake", description: "Decadent blueberry cheesecake with luscious glaze and plump fresh fruit.", price: 1199 },
  { id: 4, img: "/product-4.jpg", name: "Inviting Dessert Premium Caramel Cake", description: "A premium circular caramel cake with multi-layered richness and golden-hued frosting.", price: 1350 },
];

const reviews = [
  { name: "Priya Mehta", date: "12 Nov 2024", rating: 5, text: "Ordered the Red Velvet for my daughter's birthday — it was an absolute showstopper. The layers were incredibly moist and the cream cheese frosting was dreamy. Everyone asked where I got it!", avatar: "P" },
  { name: "Arjun Sharma", date: "4 Oct 2024", rating: 5, text: "I've had Red Velvet from many bakeries in Mumbai but this one is on a completely different level. That vibrant crimson against the pristine white frosting looks straight out of a patisserie. Tasted even better.", avatar: "A" },
  { name: "Neha Kapoor", date: "28 Sep 2024", rating: 5, text: "Packed beautifully, arrived cold and perfect. Every single slice looked as good as the photos. My guests genuinely thought I had ordered from a five-star hotel. Will be my default celebration cake.", avatar: "N" },
  { name: "Rohan Iyer", date: "15 Sep 2024", rating: 4, text: "Stunning presentation and incredible flavour. The crumb coating on the sides is a lovely touch. Minus one star only because delivery was slightly delayed — but the cake itself? Flawless.", avatar: "R" },
];

const useCases = [
  { label: "Birthdays", img: "/product-1.jpg", desc: "Make every birthday unforgettable with a statement centrepiece." },
  { label: "Anniversaries", img: "/product-1.jpg", desc: "Celebrate love with layers as deep as your feelings." },
  { label: "Office Parties", img: "/product-1.jpg", desc: "Impress the entire floor — one slice is never enough." },
];

const StarIcon = ({ filled }: { filled: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "var(--accent)" : "none"} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map(i => <StarIcon key={i} filled={i <= count} />)}
    </div>
  );
}

function ProductContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramImg   = searchParams.get('img')   ? decodeURIComponent(searchParams.get('img')!)   : null;
  const paramName  = searchParams.get('name')  ? decodeURIComponent(searchParams.get('name')!)  : null;
  const paramPrice = searchParams.get('price') ? Number(searchParams.get('price'))                : null;
  const displayImg = paramImg ?? "/product-1.jpg";
  const displayName = paramName ?? "Multi-Layered Red Velvet Cake";
  const displayPrice = paramPrice ?? 1499;

  const { addItem } = useCart() ?? { addItem: () => {} };

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState("500g (Serves 6–8)");
  const [isMobile, setIsMobile] = useState(false);

  const variants = ["500g (Serves 6–8)", "1kg (Serves 12–14)", "2kg (Serves 20+)"];
  const variantPrices: Record<string, number> = {
    "500g (Serves 6–8)": displayPrice,
    "1kg (Serves 12–14)": Math.round(displayPrice * 1.8),
    "2kg (Serves 20+)": Math.round(displayPrice * 3.2),
  };
  const currentPrice = variantPrices[selectedVariant];

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      .reveal { opacity: 1; transform: translateY(0); }
      .will-reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s cubic-bezier(0.4,0,0.2,1), transform 0.7s cubic-bezier(0.4,0,0.2,1); }
      .will-reveal.visible { opacity: 1; transform: translateY(0); }
    `;
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  useEffect(() => {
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
    return () => io.disconnect();
  }, []);

  const handleAddToCart = () => {
    addItem({ id: String(searchParams.get('id') ?? "product-1"), name: displayName, price: currentPrice, quantity, image: displayImg });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addItem({ id: String(searchParams.get('id') ?? "product-1"), name: displayName, price: currentPrice, quantity, image: displayImg });
    router.push('/checkout');
  };

  const recommended = products.filter(p => p.name !== displayName).slice(0, 3);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>
      <Navbar />

      {/* ── BREADCRUMB ── */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px 32px 0", display: "flex", gap: "8px", alignItems: "center", fontSize: "0.8rem", color: "var(--muted)" }}>
        <span onClick={() => router.push('/')} style={{ cursor: "pointer", transition: "color 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>Home</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        <span onClick={() => router.push('/shop')} style={{ cursor: "pointer", transition: "color 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--muted)")}>Shop</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
        <span style={{ color: "var(--text)", fontWeight: 500 }}>{displayName}</span>
      </div>

      {/* ── MAIN PRODUCT SECTION ── */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 32px", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "58fr 42fr", gap: "64px", alignItems: "flex-start" }}>

        {/* LEFT — Image */}
        <div>
          {/* Main Image */}
          <div style={{ overflow: "hidden", borderRadius: "24px", boxShadow: `0 40px 80px -20px #9E0E0F40`, position: "relative" }}>
            <img
              src={displayImg}
              alt={`${displayName} — Zeppoli Bakers premium cake`}
              style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", display: "block", transition: "transform 0.7s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
            {/* Fresh baked badge */}
            <div style={{ position: "absolute", top: "20px", left: "20px", background: "var(--primary)", color: "#faf5ee", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", padding: "6px 14px", borderRadius: "9999px" }}>
              Baked Fresh Daily
            </div>
          </div>

          {/* Trust Strip */}
          <div style={{ marginTop: "24px", display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
            {[
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 3h-8l-2 4h12l-2-4z"/></svg>, text: "Temperature-Controlled Packaging" },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, text: "No Artificial Preservatives" },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-5"/></svg>, text: "Free Delivery above ₹999" },
            ].map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", background: "#fff", border: "1px solid #9E0E0F20", borderRadius: "9999px", padding: "6px 14px", fontSize: "0.75rem", color: "var(--text)", fontWeight: 500 }}>
                {t.icon}
                {t.text}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Details */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px", position: isMobile ? "static" : "sticky", top: "100px" }}>

          {/* Eyebrow */}
          <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "var(--accent)" }}>
            Zeppoli Bakers · Signature Collection
          </span>

          {/* Name */}
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, fontStyle: "italic", letterSpacing: "-0.01em", lineHeight: 1.1, color: "var(--text)", margin: 0 }}>
            {displayName}
          </h1>

          {/* Rating Row */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {[1,2,3,4,5].map(i => <StarIcon key={i} filled={i <= 5} />)}
            </div>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 500 }}>4.9 · 214 reviews</span>
            <span style={{ fontSize: "0.75rem", background: "#9E0E0F15", color: "var(--primary)", padding: "2px 10px", borderRadius: "9999px", fontWeight: 600 }}>Best Seller</span>
          </div>

          {/* Price */}
          <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
            <span style={{ fontFamily: "var(--font-heading)", fontSize: "2.2rem", fontWeight: 700, color: "var(--accent)", letterSpacing: "-0.02em" }}>
              ₹{currentPrice.toLocaleString("en-IN")}
            </span>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)", textDecoration: "line-through" }}>
              ₹{Math.round(currentPrice * 1.15).toLocaleString("en-IN")}
            </span>
            <span style={{ fontSize: "0.75rem", background: "var(--primary)", color: "#faf5ee", padding: "3px 10px", borderRadius: "9999px", fontWeight: 700 }}>
              15% OFF
            </span>
          </div>

          {/* Description */}
          <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "var(--muted)", margin: 0, maxWidth: "440px" }}>
            {products.find(p => p.name === displayName)?.description ?? "A masterfully crafted celebration cake, baked fresh and delivered with care."}
          </p>

          {/* Variant Selector */}
          <div>
            <p style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700, color: "var(--text)", marginBottom: "10px" }}>Size</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {variants.map(v => (
                <button key={v} onClick={() => setSelectedVariant(v)}
                  style={{ padding: "10px 18px", borderRadius: "12px", border: selectedVariant === v ? "2px solid var(--accent)" : "2px solid #9E0E0F20", background: selectedVariant === v ? "#9D191B12" : "transparent", color: selectedVariant === v ? "var(--accent)" : "var(--muted)", fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: selectedVariant === v ? 700 : 500, cursor: "pointer", transition: "all 0.2s ease" }}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Eggless Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <p style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700, color: "var(--text)", margin: 0 }}>Eggless Option:</p>
            <span style={{ fontSize: "0.85rem", color: "var(--primary)", fontWeight: 600 }}>Available at no extra charge</span>
          </div>

          {/* Quantity Stepper */}
          <div>
            <p style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700, color: "var(--text)", marginBottom: "10px" }}>Quantity</p>
            <div style={{ display: "flex", alignItems: "center", gap: "0", border: "2px solid #9E0E0F20", borderRadius: "12px", overflow: "hidden", alignSelf: "flex-start", width: "fit-content" }}>
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                style={{ width: "44px", height: "44px", background: "transparent", border: "none", cursor: "pointer", fontSize: "1.3rem", color: "var(--text)", fontWeight: 300, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#9E0E0F10")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>−</button>
              <span style={{ minWidth: "48px", textAlign: "center", fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)" }}>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}
                style={{ width: "44px", height: "44px", background: "transparent", border: "none", cursor: "pointer", fontSize: "1.3rem", color: "var(--text)", fontWeight: 300, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#9E0E0F10")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>+</button>
            </div>
          </div>

          {/* CTA Buttons */}
          {!isMobile && (
            <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
              <button onClick={handleAddToCart}
                style={{ flex: 1, minWidth: "160px", padding: "16px 28px", borderRadius: "12px", border: "2px solid var(--primary)", background: added ? "var(--primary)" : "transparent", color: added ? "#faf5ee" : "var(--primary)", fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 700, cursor: "pointer", transition: "transform 0.15s ease, background 0.2s, color 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; if (!added) { e.currentTarget.style.background = "#9E0E0F10"; } }}
                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; if (!added) { e.currentTarget.style.background = "transparent"; } }}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}>
                {added ? "Added ✓" : "Add to Cart"}
              </button>
              <button onClick={handleBuyNow}
                style={{ flex: 1, minWidth: "160px", padding: "16px 28px", borderRadius: "12px", border: "none", background: "var(--primary)", color: "#faf5ee", fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 700, cursor: "pointer", boxShadow: "0 10px 30px -10px #9E0E0F80", transition: "transform 0.15s ease" }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}>
                Buy Now
              </button>
            </div>
          )}

          {/* Delivery info */}
          <div style={{ background: "#9E0E0F08", border: "1px solid #9E0E0F18", borderRadius: "12px", padding: "16px 20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              { icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 4v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>, text: "Free delivery on orders above ₹999" },
              { icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>, text: "Delivered within 24–48 hours of ordering" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.875rem", color: "var(--text)" }}>
                {item.icon}
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASE GALLERY — SIGNATURE ELEMENT ── */}
      <section className="reveal" style={{ background: "var(--primary)", padding: "80px 32px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "#faf5ee99" }}>Perfect For</span>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem,4vw,3.2rem)", fontStyle: "italic", fontWeight: 400, color: "#FAF5EE", margin: "8px 0 0", lineHeight: 1.1 }}>Every Occasion Worth Celebrating</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: "24px" }}>
            {useCases.map((uc, i) => (
              <div key={i}
                style={{ borderRadius: "20px", overflow: "hidden", position: "relative", cursor: "pointer", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)", boxShadow: "0 8px 30px -10px #00000040" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 50px -12px #00000060"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px -10px #00000040"; }}>
                <div style={{ overflow: "hidden", height: i === 1 ? "320px" : "260px" }}>
                  <img src={uc.img} alt={`Red Velvet cake for ${uc.label}`}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
                </div>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(to top, #1A0A0Aee 0%, transparent 100%)", padding: "32px 24px 24px" }}>
                  <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontStyle: "italic", color: "#FAF5EE", margin: "0 0 4px", fontWeight: 400 }}>{uc.label}</p>
                  <p style={{ fontSize: "0.85rem", color: "#faf5eecc", margin: 0, lineHeight: 1.5 }}>{uc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCT HIGHLIGHTS ── */}
      <section className="reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "var(--accent)" }}>What Makes It Special</span>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontStyle: "italic", fontWeight: 400, color: "var(--text)", margin: "8px 0 0", lineHeight: 1.1 }}>Crafted with Intention</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)", gap: "24px" }}>
          {[
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2"/><path d="M8 12l3 3 5-5"/></svg>, title: "Premium Dutch Cocoa", desc: "Imported cocoa for the deepest red hue" },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round"><path d="M4.5 9.5a7.5 7.5 0 1 0 15 0c0-.88-.15-1.72-.43-2.5H4.93A7.5 7.5 0 0 0 4.5 9.5z"/><path d="M9 17.5c0 2.5 1.5 4.5 3 4.5s3-2 3-4.5"/></svg>, title: "Tangy Cream Cheese", desc: "Signature frosting, balanced to perfection" },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>, title: "No Preservatives", desc: "Freshness you can taste, naturally" },
            { icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/><path d="M16 3h-8l-2 4h12l-2-4z"/></svg>, title: "Gift-Ready Packaging", desc: "Arrives in our signature crimson box" },
          ].map((h, i) => (
            <div key={i}
              style={{ background: "#fff", border: "1px solid #9E0E0F15", borderRadius: "16px", padding: "28px 22px", display: "flex", flexDirection: "column", gap: "12px", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)", boxShadow: "0 8px 30px -10px #9E0E0F20" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 50px -12px #9E0E0F40"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px -10px #9E0E0F20"; }}>
              <div style={{ width: "52px", height: "52px", background: "#9E0E0F10", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {h.icon}
              </div>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", fontWeight: 400, fontStyle: "italic", color: "var(--text)", margin: 0 }}>{h.title}</p>
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.6, margin: 0 }}>{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="reveal" style={{ background: "#9E0E0F08", padding: "80px 32px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "48px" }}>
            <div>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "var(--accent)" }}>Verified Reviews</span>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontStyle: "italic", fontWeight: 400, color: "var(--text)", margin: "8px 0 0", lineHeight: 1.1 }}>What Our Guests Say</h2>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ display: "flex", gap: "2px" }}>
                {[1,2,3,4,5].map(i => <StarIcon key={i} filled={true} />)}
              </div>
              <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)" }}>4.9</span>
              <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>from 214 reviews</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: "24px" }}>
            {reviews.map((r, i) => (
              <div key={i}
                style={{ background: "#fff", border: "1px solid #9E0E0F12", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "16px", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)", boxShadow: "0 8px 30px -10px #9E0E0F18" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 50px -12px #9E0E0F35"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px -10px #9E0E0F18"; }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontWeight: 700, color: "#faf5ee", flexShrink: 0 }}>
                    {r.avatar}
                  </div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text)", margin: 0 }}>{r.name}</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--muted)", margin: "2px 0 0" }}>{r.date}</p>
                  </div>
                  <div style={{ marginLeft: "auto" }}>
                    <Stars count={r.rating} />
                  </div>
                </div>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "var(--text)", margin: 0, fontStyle: "italic" }}>"{r.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--primary)" stroke="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  <span style={{ fontSize: "0.72rem", color: "var(--primary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>Verified Purchase</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── YOU MIGHT ALSO LIKE ── */}
      <section className="reveal" style={{ maxWidth: "1280px", margin: "0 auto", padding: "80px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 700, color: "var(--accent)" }}>More from Zeppoli</span>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem,3.5vw,2.8rem)", fontStyle: "italic", fontWeight: 400, color: "var(--text)", margin: "8px 0 0", lineHeight: 1.1 }}>You Might Also Like</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(3, 1fr)", gap: "32px" }}>
          {recommended.map(p => (
            <article key={p.id}
              style={{ cursor: "pointer", transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)", boxShadow: "0 8px 30px -10px #9E0E0F20", borderRadius: "16px", overflow: "hidden", background: "#fff", border: "1px solid #9E0E0F10" }}
              onClick={() => router.push(`/product?id=${p.id}&name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 50px -12px #9E0E0F40"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px -10px #9E0E0F20"; }}>
              <div style={{ overflow: "hidden" }}>
                <img src={p.img} alt={p.name}
                  style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block", transition: "transform 0.6s ease" }}
                  onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")} />
              </div>
              <div style={{ padding: "20px 20px 24px" }}>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontStyle: "italic", fontWeight: 400, color: "var(--text)", margin: "0 0 6px", lineHeight: 1.2 }}>{p.name}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--muted)", lineHeight: 1.5, margin: "0 0 14px" }}>{p.description}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", fontWeight: 700, color: "var(--accent)" }}>₹{p.price.toLocaleString("en-IN")}</span>
                  <button
                    onClick={ev => { ev.stopPropagation(); router.push(`/product?id=${p.id}&name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`); }}
                    style={{ padding: "8px 18px", borderRadius: "9999px", border: "1.5px solid var(--primary)", background: "transparent", color: "var(--primary)", fontSize: "0.8rem", fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)", transition: "transform 0.15s ease, background 0.15s, color 0.15s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "#faf5ee"; e.currentTarget.style.transform = "scale(1.02)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--primary)"; e.currentTarget.style.transform = "scale(1)"; }}
                    onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                    onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}>
                    View Product
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <Footer />

      {/* ── STICKY MOBILE BAR ── */}
      {isMobile && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, padding: "14px 20px", background: "var(--bg)", borderTop: "1px solid #9E0E0F20", display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 50, boxShadow: "0 -8px 24px -4px #9E0E0F20" }}>
          <div>
            <p style={{ fontSize: "0.7rem", color: "var(--muted)", margin: "0 0 2px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Total</p>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.4rem", color: "var(--accent)" }}>₹{(currentPrice * quantity).toLocaleString("en-IN")}</span>
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={handleAddToCart}
              style={{ padding: "12px 20px", borderRadius: "12px", border: "2px solid var(--primary)", background: added ? "var(--primary)" : "transparent", color: added ? "#faf5ee" : "var(--primary)", fontFamily: "var(--font-body)", fontSize: "0.9rem", fontWeight: 700, cursor: "pointer", transition: "transform 0.15s ease" }}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}>
              {added ? "Added ✓" : "Add to Cart"}
            </button>
            <button onClick={handleBuyNow}
              style={{ padding: "12px 20px", borderRadius: "12px", border: "none", background: "var(--primary)", color: "#faf5ee", fontFamily: "var(--font-body)", fontSize: "0.9rem", fontWeight: 700, cursor: "pointer", boxShadow: "0 6px 20px -6px #9E0E0F80", transition: "transform 0.15s ease" }}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.97)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}>
              Buy Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--bg)" }} />}>
      <ProductContent />
    </Suspense>
  );
}