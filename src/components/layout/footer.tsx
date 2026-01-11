"use client";

import Link from "next/link";
import { Linkedin, Youtube, MessageCircle, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="dark-section relative">
      {/* Main Footer Content */}
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12 pt-20 pb-12">
        {/* Top Row - Logo and Back to Top */}
        <div className="flex items-center justify-between mb-16">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-2xl font-[family-name:var(--font-display)] font-medium text-white">
              RIFE
            </span>
            <span className="text-xs font-medium tracking-widest uppercase text-white/40">
              India
            </span>
          </Link>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors group"
          >
            Back to top
            <ArrowUp className="size-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {/* Solutions Column */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-6 tracking-wide">
              Solutions
            </h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>
                <Link
                  href="#healthcare"
                  className="hover:text-white transition-colors"
                >
                  Healthcare
                </Link>
              </li>
              <li>
                <Link
                  href="#corporate"
                  className="hover:text-white transition-colors"
                >
                  Corporate
                </Link>
              </li>
              <li>
                <Link
                  href="#education"
                  className="hover:text-white transition-colors"
                >
                  Education
                </Link>
              </li>
              <li>
                <Link
                  href="#hospitality"
                  className="hover:text-white transition-colors"
                >
                  Hospitality
                </Link>
              </li>
            </ul>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-6 tracking-wide">
              Products
            </h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>
                <Link
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  Monitor Arms
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  Standing Desks
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  Hospital Carts
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  AI & Robotics
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-6 tracking-wide">
              Company
            </h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>
                <Link
                  href="#about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="hover:text-white transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-6 tracking-wide">
              Connect
            </h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li>
                <a
                  href="mailto:sales@rifeindia.com"
                  className="hover:text-white transition-colors"
                >
                  sales@rifeindia.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919899250704"
                  className="hover:text-white transition-colors"
                >
                  +91-989-925-0704
                </a>
              </li>
              <li className="text-white/40">
                Delhi, India
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/40">
            &copy; 2025 RIFE Technologies India. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-white/40 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-5" />
            </a>
            <a
              href="#"
              className="text-white/40 hover:text-white transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="size-5" />
            </a>
            <a
              href="#"
              className="text-white/40 hover:text-white transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
