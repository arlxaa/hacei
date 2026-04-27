import { Link } from "react-router";
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer
      style={{
        background: "#050505",
        borderTop: "1px solid rgba(212,175,55,0.2)",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-5">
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
                  fontSize: "20px",
                  fontWeight: 600,
                  letterSpacing: "0.05em",
                }}
              >
                LUXE<span style={{ color: "#D4AF37" }}>SERVE</span>
              </span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: "1.8" }}>
              Menghadirkan pengalaman kelas atas langsung ke rumah Anda. Layanan premium dari profesional terbaik.
            </p>
            <div className="flex gap-4 mt-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110"
                  style={{ border: "1px solid rgba(212,175,55,0.3)", color: "#D4AF37" }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Layanan */}
          <div>
            <h4
              style={{
                color: "#D4AF37",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Layanan
            </h4>
            <ul className="flex flex-col gap-3">
              {["Private Chef", "Musisi", "Bartender", "Paket Kombinasi"].map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", textDecoration: "none", transition: "color 0.3s" }}
                    className="hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigasi */}
          <div>
            <h4
              style={{
                color: "#D4AF37",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Navigasi
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Beranda", to: "/" },
                { label: "Layanan Kami", to: "/services" },
                { label: "Tentang Kami", to: "/about" },
                { label: "Pesan Sekarang", to: "/booking" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", textDecoration: "none" }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4
              style={{
                color: "#D4AF37",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Kontak
            </h4>
            <ul className="flex flex-col gap-4">
              {[
                { icon: Phone, text: "+62 812-3456-7890" },
                { icon: Mail, text: "hello@luxeserve.id" },
                { icon: MapPin, text: "Jakarta Selatan, DKI Jakarta" },
              ].map(({ icon: Icon, text }, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Icon size={14} style={{ color: "#D4AF37", marginTop: "2px", flexShrink: 0 }} />
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "12px" }}>
            © 2026 LuxeServe. Seluruh hak dilindungi.
          </p>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "12px" }}>
            Dibuat dengan <span style={{ color: "#D4AF37" }}>♦</span> untuk pengalaman terbaik Anda
          </p>
        </div>
      </div>
    </footer>
  );
}
