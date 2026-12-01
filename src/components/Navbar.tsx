import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import logoImg from "@/imports/pink_logo__no_writing__edited.png";

const navLinks = [
  { label: "About", to: "/about" },
  { label: "Programs", to: "/programs" },
  { label: "Impact", to: "/impact" },
  { label: "Stories", to: "/stories" },
  { label: "Media", to: "/media" },
  { label: "Events", to: "/events" },
  { label: "Get Involved", to: "/get-involved" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (to: string) => location.pathname === to;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logoImg}
              alt="MOCHO logo"
              className="h-10 w-10 object-contain"
            />
            <div className="leading-tight">
              <div
                className="font-semibold text-base tracking-tight"
                style={{ fontFamily: "var(--font-display)", color: "#E8194A" }}
              >
                MOCHO
              </div>
              <div className="text-xs text-gray-500 hidden sm:block" style={{ fontFamily: "var(--font-body)" }}>
                MotherChild Health Organization
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? "text-brand bg-brand-light"
                    : "text-charcoal hover:text-brand hover:bg-brand-light"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Donate button + mobile hamburger */}
          <div className="flex items-center gap-3">
            <Link
              to="/donate"
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all hover:scale-[1.03] active:scale-[0.98]"
              style={{ background: "#E8194A" }}
            >
              Donate
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-lg text-charcoal hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              <div className="w-5 flex flex-col gap-1.5">
                <span className={`block h-0.5 bg-current transition-transform origin-center ${open ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block h-0.5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 bg-current transition-transform origin-center ${open ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen border-t border-gray-100" : "max-h-0"
        }`}
      >
        <nav className="bg-white px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive(link.to)
                  ? "text-brand bg-brand-light"
                  : "text-charcoal hover:text-brand hover:bg-brand-light"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/donate"
            className="mt-2 flex items-center justify-center px-5 py-3 rounded-full text-sm font-semibold text-white"
            style={{ background: "#E8194A" }}
          >
            Donate Today
          </Link>
        </nav>
      </div>
    </header>
  );
}
