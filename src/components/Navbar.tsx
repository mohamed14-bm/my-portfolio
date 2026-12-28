"use client";

import { useState, useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/components/ThemeContext";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const emptySubscribe = () => () => {};
const badgeRadius = { borderRadius: "120px 15px 100px 12px / 12px 100px 12px 120px" };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the phone menu on Escape, an outside tap, or when the viewport grows past `sm`.
  useEffect(() => {
    if (!menuOpen) return;
    const wide = window.matchMedia("(min-width: 640px)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onWide = () => {
      if (wide.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  const isDark = theme === "dark";
  const solid = scrolled || menuOpen;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-150 pt-[env(safe-area-inset-top)] ${
        solid
          ? "bg-paper/95 border-b-2 border-border shadow-sketch-sm"
          : "bg-transparent border-b-2 border-transparent"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 h-16 sm:h-18">
        {/* Brand */}
        <Link
          href="#"
          className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
          }}
        >
          {/* Hand-stamped wobbly monogram badge */}
          <span
            className="w-10 h-10 shrink-0 border-2 border-border bg-paper-bright text-foreground group-hover:bg-accent group-hover:text-white flex items-center justify-center font-heading text-lg font-bold shadow-sketch-sm -rotate-2 group-hover:rotate-1 transition-all duration-100"
            style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
          >
            MB
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-heading font-bold text-lg sm:text-xl tracking-tight text-foreground leading-none truncate">
              Mohamed Bennamane
            </span>
            <span className="font-body text-sm text-muted hidden sm:block leading-tight">
              NHSAST &middot; Autonomous Systems &amp; Robotics
            </span>
          </div>
        </Link>

        {/* Nav Links + Theme Toggle + Phone menu */}
        <div className="flex items-center gap-2.5 sm:gap-6 shrink-0">
          <nav className="hidden sm:flex items-center gap-2" aria-label="Main">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="px-3 py-1 font-body text-lg font-bold text-muted hover:text-foreground wavy-hover transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Hand-drawn Theme Toggle Button (space reserved before hydration to avoid a shift) */}
          {mounted ? (
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center w-11 h-11 sm:w-auto sm:h-auto px-0 sm:px-3 sm:py-1.5 border-2 border-border bg-paper-bright text-foreground shadow-sketch-sm transition-all duration-100 cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-sketch-none"
              style={badgeRadius}
              aria-label={`Switch to ${isDark ? "Warm Paper" : "Chalkboard"} mode`}
            >
              {isDark ? (
                <Sun size={16} className="text-accent stroke-[2.5] my-[3px]" />
              ) : (
                <Moon size={16} className="text-secondary-accent stroke-[2.5] my-[3px]" />
              )}
            </button>
          ) : (
            <span className="block w-11 h-11 sm:w-[46px] sm:h-[38px]" aria-hidden="true" />
          )}

          {/* Phone menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="sm:hidden inline-flex items-center justify-center w-11 h-11 border-2 border-border bg-paper-bright text-foreground shadow-sketch-sm transition-all duration-100 cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-sketch-none rotate-1"
            style={badgeRadius}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={19} className="stroke-[2.5]" /> : <Menu size={19} className="stroke-[2.5]" />}
          </button>
        </div>
      </div>

      {/* Phone menu: a strip of sticky-note links that unfolds under the bar */}
      <nav
        id="mobile-menu"
        aria-label="Main"
        data-open={menuOpen}
        inert={!menuOpen}
        className={`mobile-menu sm:hidden grid grid-cols-[minmax(0,1fr)] ${menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden min-w-0">
          <ul className="px-4 pt-2 pb-4 grid grid-cols-2 gap-3">
            {navItems.map((item, i) => (
              <li key={item.label} style={{ "--i": i } as CSSProperties}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`mobile-menu-link flex items-center justify-center min-h-12 border-2 border-border bg-paper-bright font-heading text-lg font-bold text-foreground shadow-sketch-sm active:bg-accent active:text-white ${
                    i % 2 ? "rotate-1" : "-rotate-1"
                  }`}
                  style={badgeRadius}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Scroll-linked ink line (CSS scroll timeline, no JS) */}
      <div className="scroll-ink" aria-hidden="true" />
    </header>
  );
}
