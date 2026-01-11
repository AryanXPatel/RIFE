"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const solutionsLinks = [
    { href: "/solutions/healthcare", label: "Healthcare" },
    { href: "/#corporate", label: "Corporate" },
    { href: "/#education", label: "Education" },
    { href: "/#hospitality", label: "Hospitality" },
  ];

  const navLinks = [
    { href: "/#healthcare", label: "Products" },
    { href: "/#innovation", label: "Innovation" },
    { href: "/#trust", label: "About" },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-border-subtle/50 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="flex items-center justify-between px-6 lg:px-12 max-w-[1800px] mx-auto w-full">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div
            className={`text-2xl font-[family-name:var(--font-display)] font-medium tracking-tight transition-colors duration-300 ${
              scrolled ? "text-text-main" : "text-white"
            }`}
          >
            RIFE
          </div>
          <span
            className={`text-xs font-medium tracking-widest uppercase transition-colors duration-300 ${
              scrolled ? "text-text-muted" : "text-white/60"
            }`}
          >
            India
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <nav className="flex gap-8 items-center">
            {/* Solutions Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors duration-300 hover:opacity-70 ${
                  scrolled ? "text-text-main" : "text-white"
                }`}
              >
                Solutions
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${solutionsOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-border-subtle overflow-hidden transition-all duration-200 ${
                  solutionsOpen
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
              >
                {solutionsLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setSolutionsOpen(false)}
                    className="block px-4 py-3 text-sm text-text-main hover:bg-bg-light-subtle hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 hover:opacity-70 ${
                  scrolled ? "text-text-main" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            className={`text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-bg-dark text-white hover:bg-black"
                : "bg-white text-bg-dark hover:bg-white/90"
            }`}
          >
            Get Quote
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden transition-colors duration-300 ${
            scrolled ? "text-text-main" : "text-white"
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="size-6" />
          ) : (
            <Menu className="size-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-b border-border-subtle transition-all duration-300 ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col px-6 py-6 gap-2">
          {/* Solutions Section */}
          <div className="py-2">
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">Solutions</p>
            <div className="flex flex-col gap-1 pl-2">
              {solutionsLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-text-main hover:text-gold transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-border-subtle my-2" />

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-lg font-medium text-text-main hover:text-gold transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mt-4 text-center text-sm font-semibold px-6 py-3 rounded-full bg-bg-dark text-white hover:bg-black transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
