"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function CheckoutPage() {
  const router = useRouter();
  const { items = [], clearCart } = useCart() ?? {};

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin, setPin] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [payData, setPayData] = useState<any>(null);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [upiTxnId, setUpiTxnId] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [paymentLaunched, setPaymentLaunched] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(/Android|iPhone|iPad/i.test(navigator.userAgent));
  }, []);

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = "Valid email is required";
    if (!phone.trim() || !/^\d{10}$/.test(phone)) e.phone = "Enter a valid 10-digit phone number";
    if (!address.trim()) e.address = "Address is required";
    if (!city.trim()) e.city = "City is required";
    if (!state.trim()) e.state = "State is required";
    if (!pin.trim() || !/^\d{6}$/.test(pin)) e.pin = "Enter a valid 6-digit PIN code";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleProceed() {
    if (!validate()) return;
    setPaying(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          customerName: name,
          customerPhone: phone,
          customerAddress: address + " " + city + " " + state + " " + pin,
          items: JSON.stringify(items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price }))),
        }),
      });
      const data = await res.json();
      setPayData(data);
    } catch (_e) {
      setPaying(false);
    }
  }

  async function payNow() {
    if (typeof (window as any).PaymentRequest !== "undefined") {
      try {
        const req = new (window as any).PaymentRequest(
          [{ supportedMethods: "https://tez.google.com/pay", data: { pa: payData.upiId, tr: payData.orderId, am: String(payData.amount), cu: "INR" } }],
          { total: { label: "Total", amount: { currency: "INR", value: String(payData.amount) } } }
        );
        const canPay = await req.canMakePayment();
        if (canPay) {
          const response = await req.show();
          await response.complete("success");
          setPaymentLaunched(true);
          return;
        }
      } catch (_e) {}
    }
    window.location.href = `upi://pay?pa=${encodeURIComponent(payData.upiId)}&am=${payData.amount}&cu=INR`;
    setTimeout(() => setPaymentLaunched(true), 4000);
  }

  async function handleConfirm() {
    setConfirming(true);
    try {
      await fetch("/api/upi-confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: payData.orderId,
          customerName: name,
          customerPhone: phone,
          customerAddress: address + " " + city + " " + state + " " + pin,
          items: JSON.stringify(items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price }))),
          brandName: "Zeppoli Bakers",
          amount: payData.amount,
          upiTxnId,
        }),
      });
      setPaid(true);
      clearCart?.();
    } catch (_e) {
      setConfirming(false);
    }
  }

  const fieldStyle = (hasError: boolean): React.CSSProperties => ({
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    border: `1.5px solid ${hasError ? "#9E0E0F" : "rgba(26,10,10,0.15)"}`,
    background: "#fff",
    fontSize: "0.9375rem",
    color: "var(--text)",
    fontFamily: "var(--font-body)",
    outline: "none",
    transition: "border-color 0.2s ease",
    boxSizing: "border-box",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.75rem",
    fontWeight: 600,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--muted)",
    marginBottom: "6px",
    fontFamily: "var(--font-body)",
  };

  if (items.length === 0 && !paid) {
    return (
      <>
        <Navbar />
        <main style={{ backgroundColor: "var(--bg)", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 24px", fontFamily: "var(--font-body)" }}>
          <div style={{ textAlign: "center", maxWidth: "440px" }}>
            <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "rgba(158,14,15,0.08)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="14" cy="30" r="2" />
                <circle cx="28" cy="30" r="2" />
                <path d="M3 3h4l3.5 17h15L28 10H10" />
              </svg>
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 400, color: "var(--text)", marginBottom: "12px", lineHeight: 1.1 }}>
              Your cart is empty
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.7, fontSize: "1rem", marginBottom: "32px" }}>
              Looks like you haven't added anything yet. Head to our shop to discover something delicious.
            </p>
            <button
              onClick={() => router.push("/shop")}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              style={{ padding: "14px 40px", borderRadius: "12px", border: "none", cursor: "pointer", background: "var(--primary)", color: "#fff", fontWeight: 700, fontSize: "0.9375rem", fontFamily: "var(--font-body)", letterSpacing: "0.04em", transition: "transform 0.15s ease", boxShadow: "0 10px 30px -10px #9E0E0F80" }}
            >
              Start Shopping
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main style={{ backgroundColor: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-body)" }}>

        {/* Page Header */}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "56px 32px 32px" }}>
          <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.2em", fontWeight: 600, color: "var(--accent)", display: "block", marginBottom: "8px" }}>Almost there</span>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 400, color: "var(--text)", lineHeight: 1.05, letterSpacing: "-0.01em", margin: 0 }}>
            Complete Your Order
          </h1>
        </div>

        {/* Main Layout */}
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px 96px", display: "grid", gridTemplateColumns: "1fr", gap: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,420px)", gap: "40px", alignItems: "start" }}>

            {/* LEFT — Delivery Form */}
            <section style={{ background: "#fff", borderRadius: "20px", padding: "40px", boxShadow: "0 4px 32px -8px #9E0E0F20", border: "1px solid rgba(158,14,15,0.08)" }}>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.5rem", fontWeight: 400, color: "var(--text)", margin: "0 0 32px", letterSpacing: "-0.01em" }}>
                Delivery Details
              </h2>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {/* Full Name */}
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={labelStyle}>Full Name</label>
                  <input
                    value={name}
                    onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: "" })); }}
                    placeholder="Priya Sharma"
                    style={fieldStyle(!!errors.name)}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = errors.name ? "#9E0E0F" : "rgba(26,10,10,0.15)")}
                  />
                  {errors.name && <span style={{ fontSize: "0.75rem", color: "#9E0E0F", marginTop: "4px", display: "block" }}>{errors.name}</span>}
                </div>

                {/* Email */}
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: "" })); }}
                    placeholder="priya@example.com"
                    style={fieldStyle(!!errors.email)}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = errors.email ? "#9E0E0F" : "rgba(26,10,10,0.15)")}
                  />
                  {errors.email && <span style={{ fontSize: "0.75rem", color: "#9E0E0F", marginTop: "4px", display: "block" }}>{errors.email}</span>}
                </div>

                {/* Phone */}
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "").slice(0, 10)); setErrors((p) => ({ ...p, phone: "" })); }}
                    placeholder="9876543210"
                    style={fieldStyle(!!errors.phone)}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = errors.phone ? "#9E0E0F" : "rgba(26,10,10,0.15)")}
                  />
                  {errors.phone && <span style={{ fontSize: "0.75rem", color: "#9E0E0F", marginTop: "4px", display: "block" }}>{errors.phone}</span>}
                </div>

                {/* Address */}
                <div style={{ gridColumn: "1 / -1" }}>
                  <label style={labelStyle}>Street Address</label>
                  <input
                    value={address}
                    onChange={(e) => { setAddress(e.target.value); setErrors((p) => ({ ...p, address: "" })); }}
                    placeholder="Flat 4B, Rose Garden Apartments, MG Road"
                    style={fieldStyle(!!errors.address)}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = errors.address ? "#9E0E0F" : "rgba(26,10,10,0.15)")}
                  />
                  {errors.address && <span style={{ fontSize: "0.75rem", color: "#9E0E0F", marginTop: "4px", display: "block" }}>{errors.address}</span>}
                </div>

                {/* City */}
                <div>
                  <label style={labelStyle}>City</label>
                  <input
                    value={city}
                    onChange={(e) => { setCity(e.target.value); setErrors((p) => ({ ...p, city: "" })); }}
                    placeholder="Mumbai"
                    style={fieldStyle(!!errors.city)}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = errors.city ? "#9E0E0F" : "rgba(26,10,10,0.15)")}
                  />
                  {errors.city && <span style={{ fontSize: "0.75rem", color: "#9E0E0F", marginTop: "4px", display: "block" }}>{errors.city}</span>}
                </div>

                {/* State */}
                <div>
                  <label style={labelStyle}>State</label>
                  <input
                    value={state}
                    onChange={(e) => { setState(e.target.value); setErrors((p) => ({ ...p, state: "" })); }}
                    placeholder="Maharashtra"
                    style={fieldStyle(!!errors.state)}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = errors.state ? "#9E0E0F" : "rgba(26,10,10,0.15)")}
                  />
                  {errors.state && <span style={{ fontSize: "0.75rem", color: "#9E0E0F", marginTop: "4px", display: "block" }}>{errors.state}</span>}
                </div>

                {/* PIN */}
                <div>
                  <label style={labelStyle}>PIN Code</label>
                  <input
                    value={pin}
                    onChange={(e) => { setPin(e.target.value.replace(/\D/g, "").slice(0, 6)); setErrors((p) => ({ ...p, pin: "" })); }}
                    placeholder="400001"
                    style={fieldStyle(!!errors.pin)}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = errors.pin ? "#9E0E0F" : "rgba(26,10,10,0.15)")}
                  />
                  {errors.pin && <span style={{ fontSize: "0.75rem", color: "#9E0E0F", marginTop: "4px", display: "block" }}>{errors.pin}</span>}
                </div>
              </div>

              {/* Payment info strip */}
              <div style={{ marginTop: "28px", padding: "16px 20px", background: "rgba(158,14,15,0.05)", borderRadius: "12px", display: "flex", alignItems: "center", gap: "12px" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                  <line x1="1" y1="10" x2="23" y2="10" />
                </svg>
                <span style={{ fontSize: "0.8125rem", color: "var(--muted)", lineHeight: 1.5 }}>Pay securely via UPI — Google Pay, PhonePe, Paytm, or any UPI app. No card details needed.</span>
              </div>

              {/* Proceed Button */}
              <button
                onClick={handleProceed}
                disabled={paying}
                onMouseEnter={(e) => { if (!paying) e.currentTarget.style.transform = "scale(1.02)"; }}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                style={{ marginTop: "28px", width: "100%", padding: "16px 40px", borderRadius: "12px", border: "none", cursor: paying ? "not-allowed" : "pointer", background: paying ? "var(--muted)" : "var(--primary)", color: "#fff", fontWeight: 700, fontSize: "1rem", fontFamily: "var(--font-body)", letterSpacing: "0.04em", transition: "transform 0.15s ease, background 0.2s", boxShadow: paying ? "none" : "0 10px 30px -10px #9E0E0F80" }}
              >
                {paying ? "Setting up payment…" : `Proceed to Pay — ₹${total.toLocaleString("en-IN")}`}
              </button>

              <button
                onClick={() => router.push("/shop")}
                style={{ marginTop: "12px", width: "100%", padding: "12px 40px", borderRadius: "12px", border: "1.5px solid rgba(158,14,15,0.2)", cursor: "pointer", background: "transparent", color: "var(--primary)", fontWeight: 600, fontSize: "0.9rem", fontFamily: "var(--font-body)", letterSpacing: "0.04em", transition: "border-color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(158,14,15,0.2)")}
              >
                Continue Shopping
              </button>
            </section>

            {/* RIGHT — Order Summary */}
            <aside>
              <div style={{ background: "#fff", borderRadius: "20px", padding: "32px", boxShadow: "0 4px 32px -8px #9E0E0F20", border: "1px solid rgba(158,14,15,0.08)", position: "sticky", top: "100px" }}>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 400, color: "var(--text)", margin: "0 0 24px", letterSpacing: "-0.01em" }}>
                  Order Summary
                </h2>

                {/* Items */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
                  {items.map((item) => (
                    <div key={item.id} style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                      <div style={{ width: "56px", height: "56px", borderRadius: "10px", overflow: "hidden", flexShrink: 0, background: "var(--bg)" }}>
                        <img src={item.image || "/product-1.jpg"} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--text)", margin: 0, lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                        <p style={{ fontSize: "0.8rem", color: "var(--muted)", margin: "2px 0 0", fontFamily: "var(--font-body)" }}>Qty: {item.quantity}</p>
                      </div>
                      <span style={{ fontWeight: 700, color: "var(--accent)", fontSize: "0.9375rem", flexShrink: 0, fontFamily: "var(--font-body)" }}>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: "rgba(26,10,10,0.08)", marginBottom: "20px" }} />

                {/* Price breakdown */}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "var(--muted)" }}>
                    <span>Subtotal</span>
                    <span style={{ color: "var(--text)", fontWeight: 500 }}>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "var(--muted)" }}>
                    <span>Delivery</span>
                    {shipping === 0 ? (
                      <span style={{ color: "#2d8a4e", fontWeight: 600 }}>FREE</span>
                    ) : (
                      <span style={{ color: "var(--text)", fontWeight: 500 }}>₹{shipping}</span>
                    )}
                  </div>
                  {shipping === 0 && (
                    <div style={{ background: "rgba(45,138,78,0.08)", borderRadius: "8px", padding: "8px 12px", fontSize: "0.775rem", color: "#2d8a4e", fontWeight: 600 }}>
                      🎉 You qualify for free delivery!
                    </div>
                  )}
                  {shipping > 0 && (
                    <div style={{ background: "rgba(158,14,15,0.06)", borderRadius: "8px", padding: "8px 12px", fontSize: "0.775rem", color: "var(--muted)" }}>
                      Add ₹{(500 - subtotal).toLocaleString("en-IN")} more for free delivery
                    </div>
                  )}
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: "rgba(26,10,10,0.08)", margin: "20px 0" }} />

                {/* Total */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.1rem", fontWeight: 400, color: "var(--text)" }}>Total</span>
                  <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.6rem", fontWeight: 400, color: "var(--primary)" }}>₹{total.toLocaleString("en-IN")}</span>
                </div>

                {/* Trust strip */}
                <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  {[
                    { icon: "🔒", label: "100% Secure UPI Payment" },
                    { icon: "🎂", label: "Baked Fresh & Delivered Chilled" },
                    { icon: "📦", label: "Tamper-proof celebration packaging" },
                  ].map((t) => (
                    <div key={t.label} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.775rem", color: "var(--muted)" }}>
                      <span>{t.icon}</span>
                      <span>{t.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* UPI Payment Overlay */}
      {payData && !paid && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,2,2,0.72)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
          <div style={{ background: "#fff", borderRadius: "20px", padding: "28px", maxWidth: "420px", width: "100%", boxShadow: "0 40px 80px -20px #9E0E0F60", position: "relative" }}>

            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
              <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 400, color: "var(--text)", letterSpacing: "-0.01em" }}>Zeppoli Bakers</span>
              <button
                onClick={() => { setPayData(null); setPaying(false); setPaymentLaunched(false); }}
                style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1.5px solid rgba(26,10,10,0.15)", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text)", fontSize: "1rem", transition: "background 0.15s" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(158,14,15,0.07)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M1 1l12 12M13 1L1 13" />
                </svg>
              </button>
            </div>

            {/* Amount */}
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <span style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.2rem, 6vw, 3rem)", fontWeight: 400, color: "var(--primary)", display: "block", letterSpacing: "-0.02em" }}>
                ₹{payData.amount?.toLocaleString("en-IN")}
              </span>
              <span style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: "4px", display: "block" }}>Order #{payData.orderId?.slice(-8)}</span>
            </div>

            {/* Mobile: Pay Button */}
            {isMobile ? (
              <div style={{ marginBottom: "20px" }}>
                {!paymentLaunched ? (
                  <>
                    <button
                      onClick={payNow}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      style={{ width: "100%", padding: "16px", borderRadius: "12px", border: "none", cursor: "pointer", background: "var(--primary)", color: "#fff", fontWeight: 700, fontSize: "1rem", fontFamily: "var(--font-body)", transition: "transform 0.15s ease", boxShadow: "0 10px 30px -10px #9E0E0F80", marginBottom: "8px" }}
                    >
                      Pay ₹{payData.amount?.toLocaleString("en-IN")} Now
                    </button>
                    <p style={{ textAlign: "center", fontSize: "0.775rem", color: "var(--muted)", margin: 0 }}>Opens Google Pay · PhonePe · Paytm</p>
                  </>
                ) : (
                  <div style={{ background: "rgba(45,138,78,0.1)", borderRadius: "12px", padding: "14px 20px", textAlign: "center" }}>
                    <span style={{ fontSize: "0.9rem", color: "#2d8a4e", fontWeight: 600 }}>Payment app opened — confirm below</span>
                  </div>
                )}
              </div>
            ) : (
              /* Desktop: QR Code */
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "20px", gap: "12px" }}>
                <div style={{ padding: "12px", background: "var(--bg)", borderRadius: "14px", border: "1.5px solid rgba(158,14,15,0.12)" }}>
                  {payData.qrBase64 ? (
                    <img src={`data:image/png;base64,${payData.qrBase64}`} width={200} height={200} alt="UPI QR Code" style={{ display: "block", borderRadius: "4px" }} />
                  ) : (
                    <div style={{ width: 200, height: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "#f0e8e8", borderRadius: "4px", flexDirection: "column", gap: "8px" }}>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7" />
                        <rect x="14" y="3" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" />
                        <rect x="14" y="14" width="3" height="3" />
                        <rect x="18" y="14" width="3" height="3" />
                        <rect x="14" y="18" width="3" height="3" />
                        <rect x="18" y="18" width="3" height="3" />
                      </svg>
                      <span style={{ fontSize: "0.75rem", color: "var(--muted)", textAlign: "center" }}>QR will appear here</span>
                    </div>
                  )}
                </div>
                <p style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--muted)", margin: 0 }}>Scan with any UPI app — Google Pay, PhonePe, Paytm</p>
              </div>
            )}

            {/* Divider */}
            <div style={{ height: "1px", background: "rgba(26,10,10,0.1)", marginBottom: "20px" }} />

            {/* Confirm section */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <label style={{ ...labelStyle, marginBottom: "0" }}>UPI Transaction ID (optional)</label>
              <input
                value={upiTxnId}
                onChange={(e) => setUpiTxnId(e.target.value)}
                placeholder="e.g. 408923517823"
                style={{ ...fieldStyle(false), marginBottom: "4px" }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--primary)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(26,10,10,0.15)")}
              />
              <button
                onClick={handleConfirm}
                disabled={confirming}
                onMouseEnter={(e) => { if (!confirming) e.currentTarget.style.transform = "scale(1.02)"; }}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                style={{ width: "100%", padding: "14px", borderRadius: "12px", border: "none", cursor: confirming ? "not-allowed" : "pointer", background: confirming ? "var(--muted)" : "var(--text)", color: "#FAF5EE", fontWeight: 700, fontSize: "0.9375rem", fontFamily: "var(--font-body)", transition: "transform 0.15s ease, background 0.2s" }}
              >
                {confirming ? "Confirming…" : "I've Paid — Confirm Order"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Overlay */}
      {paid && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(10,2,2,0.8)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
          <div style={{ background: "#fff", borderRadius: "20px", padding: "48px 32px", maxWidth: "400px", width: "100%", textAlign: "center", boxShadow: "0 40px 80px -20px #9E0E0F60" }}>
            <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "rgba(45,138,78,0.1)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#2d8a4e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6,18 14,26 30,10" />
              </svg>
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "2rem", fontWeight: 400, color: "var(--text)", margin: "0 0 8px", letterSpacing: "-0.01em" }}>Order Confirmed!</h2>
            {payData && (
              <p style={{ fontSize: "0.875rem", color: "var(--muted)", marginBottom: "8px" }}>Order #{payData.orderId?.slice(-8)}</p>
            )}
            <p style={{ fontSize: "0.9375rem", color: "var(--muted)", lineHeight: 1.6, marginBottom: "32px" }}>
              We'll ship soon! Your fresh cake is being prepared with love. Check your email for updates.
            </p>
            <button
              onClick={() => router.push("/")}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              style={{ padding: "14px 40px", borderRadius: "12px", border: "none", cursor: "pointer", background: "var(--primary)", color: "#fff", fontWeight: 700, fontSize: "0.9375rem", fontFamily: "var(--font-body)", letterSpacing: "0.04em", transition: "transform 0.15s ease", boxShadow: "0 10px 30px -10px #9E0E0F80" }}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      <Footer />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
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
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: var(--font-body); background: var(--bg); }
        @media (max-width: 860px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
          .checkout-grid > aside > div { position: static !important; }
        }
      `}</style>
    </>
  );
}