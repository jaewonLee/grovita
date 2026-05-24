"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { label: "회사소개", href: "#about" },
  { label: "사업영역", href: "#business" },
  { label: "제품", href: "#products" },
  { label: "연혁", href: "#history" },
  { label: "쇼핑몰", href: "#shopping" },
  { label: "문의", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0B2545]/95 backdrop-blur-md shadow-2xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center group"
          >
            <Image
              src="/grovita-logo.svg"
              alt="그로비타 Grovita"
              width={120}
              height={36}
              className="h-9 w-auto brightness-0 invert group-hover:opacity-80 transition-opacity duration-300"
            />
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 group ${
                  activeSection === link.href.slice(1)
                    ? "text-[#00B4D8]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#00B4D8] rounded-full transition-all duration-300 ${
                    activeSection === link.href.slice(1)
                      ? "w-6"
                      : "w-0 group-hover:w-6"
                  }`}
                />
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#shopping")}
              className="ml-4 px-5 py-2.5 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white text-sm font-bold rounded-full hover:shadow-lg hover:shadow-[#00B4D8]/40 hover:scale-105 transition-all duration-300"
            >
              쇼핑몰 바로가기
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 overflow-hidden ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#0B2545]/98 backdrop-blur-md px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left px-4 py-3 text-white/80 hover:text-[#00B4D8] hover:bg-white/5 rounded-lg transition-all duration-200 font-medium"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#shopping")}
            className="mt-2 px-5 py-3 bg-gradient-to-r from-[#00B4D8] to-[#0077B6] text-white font-bold rounded-full"
          >
            쇼핑몰 바로가기
          </button>
        </div>
      </div>
    </nav>
  );
}
