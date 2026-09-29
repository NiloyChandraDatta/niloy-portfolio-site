import React, { useState, useEffect, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" }
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = () => {
      if (desktop.matches) setIsMenuOpen(false);
    };

    desktop.addEventListener("change", handleBreakpointChange);
    window.addEventListener("resize", handleBreakpointChange);
    return () => {
      desktop.removeEventListener("change", handleBreakpointChange);
      window.removeEventListener("resize", handleBreakpointChange);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <nav ref={navRef} aria-label="Primary navigation" className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? "bg-slate-950/95 backdrop-blur-md border-b border-slate-800 py-3 md:py-4" : "bg-transparent py-4 md:py-6"}`}>
      <div className="container mx-auto flex items-center justify-between gap-3 px-5 sm:px-6 md:px-12 xl:gap-6">
        <a href="#hero" onClick={() => setIsMenuOpen(false)} className="shrink-0 text-xl font-bold tracking-wider text-slate-100">
          <span className="text-blue-500">N</span>ILOY
        </a>

        <div className="hidden min-w-0 items-center justify-center gap-3 lg:flex xl:gap-8">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="whitespace-nowrap border-b border-transparent px-1 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-blue-400 hover:text-blue-400 focus-visible:border-blue-400 focus-visible:text-blue-400">{item.label}</a>
          ))}
        </div>

        <a href="#contact" className="interactive-link hidden shrink-0 rounded-full border border-blue-500/30 bg-blue-600/10 px-4 py-2.5 text-sm font-medium text-blue-400 hover:bg-blue-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 lg:inline-block xl:px-5">
          Let's Talk
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="lg:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-200 hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>
      <div id="mobile-navigation" className={`${isMenuOpen ? "block" : "hidden"} lg:hidden absolute inset-x-0 top-full max-h-[calc(100svh-5rem)] overflow-y-auto overscroll-contain border-b border-slate-800 bg-slate-950 shadow-xl shadow-black/20`}>
        <div className="container mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-1 px-5 sm:px-6 md:px-12 py-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 py-2 text-slate-200 transition-colors hover:bg-slate-900 hover:text-blue-400 focus-visible:bg-slate-900 focus-visible:text-blue-400"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="mt-1 flex min-h-11 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-600/10 px-4 py-2 font-medium text-blue-400 transition-colors hover:bg-blue-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:col-span-2"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
