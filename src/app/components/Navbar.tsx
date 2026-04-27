import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Search } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Layanan", to: "/services" },
    { label: "Cari Profesional", to: "/search" },
    { label: "Tentang Kami", to: "/about" },
  ];

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: isScrolled
          ? "rgba(10, 10, 10, 0.97)"
          : "linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)",
        backdropFilter: isScrolled ? "blur(12px)" : "none",
        borderBottom: isScrolled ? "1px solid rgba(212,175,55,0.15)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div
            className="w-9 h-9 flex items-center justify-center rounded-full"
            style={{ border: "1.5px solid #D4AF37" }}
          >
            <span style={{ color: "#D4AF37", fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 600 }}>
              L
            </span>
          </div>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "#fff",
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            LUXE<span style={{ color: "#D4AF37" }}>SERVE</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                color: isActive(link.to) ? "#D4AF37" : "rgba(255,255,255,0.8)",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "color 0.3s",
                borderBottom: isActive(link.to) ? "1px solid #D4AF37" : "1px solid transparent",
                paddingBottom: "2px",
                display: "flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              {link.to === "/search" && <Search size={12} />}
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link
            to="/booking"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #C09B2A)",
              color: "#0a0a0a",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "10px 24px",
              borderRadius: "2px",
              textDecoration: "none",
              transition: "opacity 0.3s",
            }}
          >
            Pesan Sekarang
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(10,10,10,0.98)",
            borderTop: "1px solid rgba(212,175,55,0.2)",
          }}
          className="md:hidden px-6 py-6 flex flex-col gap-6"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                color: isActive(link.to) ? "#D4AF37" : "rgba(255,255,255,0.85)",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {link.to === "/search" && <Search size={13} />}
              {link.label}
            </Link>
          ))}
          <Link
            to="/booking"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #C09B2A)",
              color: "#0a0a0a",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "12px 24px",
              borderRadius: "2px",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Pesan Sekarang
          </Link>
        </div>
      )}
    </nav>
  );
}