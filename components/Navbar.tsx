"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [badgePop, setBadgePop] = useState(false);
  const prevTotalRef = useRef(totalItems);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (prevTotalRef.current !== totalItems) {
      setBadgePop(true);
      const t = setTimeout(() => setBadgePop(false), 350);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  function scrollToAbout() {
    setMenuOpen(false);
    const el = document.getElementById("about");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  const navLinks = (
    <>
      <button
        onClick={() => { setMenuOpen(false); router.push("/shop"); }}
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.9375rem",
          fontWeight: 500,
          color: "var(--text)",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "8px 12px",
          borderRadius: "8px",
          transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s cubic-bezier(0.4,0,0.2,1)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.07)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
          (e.currentTarget as HTMLButtonElement).style.background = "none";
        }}
      >
        Shop
      </button>

      <button
        onClick={scrollToAbout}
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.9375rem",
          fontWeight: 500,
          color: "var(--text)",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "8px 12px",
          borderRadius: "8px",
          transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s cubic-bezier(0.4,0,0.2,1)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.07)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
          (e.currentTarget as HTMLButtonElement).style.background = "none";
        }}
      >
        About
      </button>

      <button
        onClick={scrollToAbout}
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.9375rem",
          fontWeight: 500,
          color: "var(--text)",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "8px 12px",
          borderRadius: "8px",
          transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s cubic-bezier(0.4,0,0.2,1)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.07)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
          (e.currentTarget as HTMLButtonElement).style.background = "none";
        }}
      >
        Custom Orders
      </button>

      <button
        onClick={scrollToAbout}
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.9375rem",
          fontWeight: 500,
          color: "var(--text)",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "8px 12px",
          borderRadius: "8px",
          transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s cubic-bezier(0.4,0,0.2,1)",
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
          (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.07)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
          (e.currentTarget as HTMLButtonElement).style.background = "none";
        }}
      >
        Contact
      </button>
    </>
  );

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "var(--bg)",
          boxShadow: scrolled
            ? "0 2px 24px 0 rgba(158,14,15,0.10)"
            : "0 1px 0 0 rgba(26,10,10,0.06)",
          transition: "box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <nav
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 24px",
            height: "68px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
          aria-label="Main navigation"
        >
          {/* Logo */}
          <img
            src="/logo.png"
            alt="Zeppoli Bakers logo"
            style={{ height: "40px", objectFit: "contain", cursor: "pointer" }}
            onClick={() => router.push("/")}
            className="cursor-pointer"
          />

          {/* Desktop nav links */}
          <div
            className="hidden md:flex"
            style={{ alignItems: "center", gap: "4px" }}
          >
            {navLinks}
          </div>

          {/* Right side: cart + hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Cart icon */}
            <button
              onClick={() => router.push("/checkout")}
              aria-label={`View cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              style={{
                position: "relative",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "none";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "2px solid var(--primary)";
                (e.currentTarget as HTMLButtonElement).style.outlineOffset = "2px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--text)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {totalItems > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "2px",
                    right: "2px",
                    background: "var(--primary)",
                    color: "#FAF5EE",
                    borderRadius: "9999px",
                    minWidth: "18px",
                    height: "18px",
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    fontFamily: "var(--font-body)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 4px",
                    transform: badgePop ? "scale(1.35)" : "scale(1)",
                    transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                    pointerEvents: "none",
                  }}
                  aria-hidden="true"
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <button
              className="flex md:hidden"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "background 0.2s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "none";
              }}
            >
              {menuOpen ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--text)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full overlay menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          style={{
            position: "fixed",
            inset: 0,
            top: "68px",
            zIndex: 49,
            background: "var(--bg)",
            display: "flex",
            flexDirection: "column",
            padding: "32px 24px",
            gap: "8px",
            boxShadow: "0 8px 32px rgba(158,14,15,0.10)",
          }}
          className="md:hidden"
        >
          <button
            onClick={() => { setMenuOpen(false); router.push("/shop"); }}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              fontWeight: 500,
              color: "var(--text)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "16px 16px",
              borderRadius: "12px",
              textAlign: "left",
              transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              (e.currentTarget as HTMLButtonElement).style.background = "none";
            }}
          >
            Shop
          </button>

          <button
            onClick={scrollToAbout}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              fontWeight: 500,
              color: "var(--text)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "16px 16px",
              borderRadius: "12px",
              textAlign: "left",
              transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              (e.currentTarget as HTMLButtonElement).style.background = "none";
            }}
          >
            About
          </button>

          <button
            onClick={scrollToAbout}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              fontWeight: 500,
              color: "var(--text)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "16px 16px",
              borderRadius: "12px",
              textAlign: "left",
              transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              (e.currentTarget as HTMLButtonElement).style.background = "none";
            }}
          >
            Custom Orders
          </button>

          <button
            onClick={scrollToAbout}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1.125rem",
              fontWeight: 500,
              color: "var(--text)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "16px 16px",
              borderRadius: "12px",
              textAlign: "left",
              transition: "color 0.2s cubic-bezier(0.4,0,0.2,1), background 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--primary)";
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(158,14,15,0.07)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "var(--text)";
              (e.currentTarget as HTMLButtonElement).style.background = "none";
            }}
          >
            Contact
          </button>

          <div
            style={{
              marginTop: "16px",
              padding: "16px",
              borderTop: "1px solid rgba(158,14,15,0.12)",
            }}
          >
            <button
              onClick={() => { setMenuOpen(false); router.push("/checkout"); }}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                fontWeight: 600,
                color: "#FAF5EE",
                background: "var(--primary)",
                border: "none",
                cursor: "pointer",
                padding: "14px 24px",
                borderRadius: "12px",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), opacity 0.25s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
              }}
              onMouseDown={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
              }}
              onMouseUp={(e) => {
                (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              View Cart
              {totalItems > 0 && (
                <span
                  style={{
                    background: "#FAF5EE",
                    color: "var(--primary)",
                    borderRadius: "9999px",
                    minWidth: "22px",
                    height: "22px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "0 5px",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      )}
    </>
  );
}