import { Link } from "react-router";
import { ChefHat, Music, Wine, Check, ArrowRight, Clock, Users, Star } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const CHEF_IMG = "https://images.unsplash.com/photo-1689672235501-6dc1e56d454c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcml2YXRlJTIwY2hlZiUyMGNvb2tpbmclMjBlbGVnYW50JTIwZGlubmVyfGVufDF8fHx8MTc3MjcyMDY4NHww&ixlib=rb-4.1.0&q=80&w=1080";
const MUSICIAN_IMG = "https://images.unsplash.com/photo-1708689792969-9edab5fdfcaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWNpYW4lMjBzYXhvcGhvbmUlMjBpbmRvb3IlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NzI3MjA2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const BARTENDER_IMG = "https://images.unsplash.com/photo-1759646827243-9ec6cb0a1171?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiYXJ0ZW5kZXIlMjBjb2NrdGFpbCUyMGx1eHVyeXxlbnwxfHx8fDE3NzI3MjA2ODV8MA&ixlib=rb-4.1.0&q=80&w=1080";
const COCKTAIL_IMG = "https://images.unsplash.com/photo-1772466431721-cac7edd3a0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwY29ja3RhaWwlMjBkcmluayUyMGdsYXNzJTIwZGFyayUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzcyNzIwNjkwfDA&ixlib=rb-4.1.0&q=80&w=1080";

const services = [
  {
    id: "chef",
    icon: ChefHat,
    title: "Private Chef",
    tagline: "Pengalaman Fine Dining di Rumah Anda",
    color: "#D4AF37",
    image: CHEF_IMG,
    description:
      "Chef profesional kami membawa pengalaman restoran bintang lima langsung ke dapur Anda. Dengan keahlian dalam berbagai masakan — dari masakan Indonesia autentik hingga masakan Eropa dan Jepang — kami merancang menu yang disesuaikan dengan selera dan kebutuhan Anda.",
    features: [
      "Konsultasi menu personal sebelum acara",
      "Bahan-bahan segar berkualitas premium",
      "Setup dan dekorasi meja makan",
      "Persiapan masakan langsung di lokasi",
      "Pembersihan dapur setelah acara",
      "Opsi menu vegetarian, halal, dan diet khusus",
    ],
    packages: [
      { name: "Dinner for Two", price: "Rp 2.500.000", desc: "Makan malam romantis untuk 2 orang, 3 course meal" },
      { name: "Family Gathering", price: "Rp 5.500.000", desc: "Makan bersama untuk 4-8 orang, 4 course meal" },
      { name: "VIP Banquet", price: "Rp 12.000.000", desc: "Jamuan mewah untuk 10-20 orang, 5 course meal" },
    ],
    rating: 4.9,
    reviews: 312,
    duration: "3-5 jam",
    capacity: "2-20 orang",
  },
  {
    id: "musician",
    icon: Music,
    title: "Musisi",
    tagline: "Alunan Musik Live yang Memukau",
    color: "#C4A0E0",
    image: MUSICIAN_IMG,
    description:
      "Dari jazz mellow yang romantis hingga akustik yang menghangatkan suasana, musisi berbakat kami siap tampil di acara Anda. Setiap performer dipilih berdasarkan keahlian, pengalaman, dan kemampuan membaca suasana untuk menciptakan atmosfer yang sempurna.",
    features: [
      "Berbagai genre: Jazz, Akustik, Klasik, Pop",
      "Solo performer hingga small ensemble (trio/quartet)",
      "Peralatan sound system berkualitas",
      "Repertoire lagu yang dapat dikustomisasi",
      "Opsi live request selama pertunjukan",
      "Costume/penampilan sesuai tema acara",
    ],
    packages: [
      { name: "Solo Performer", price: "Rp 1.800.000", desc: "1 musisi solo, durasi 2 jam pertunjukan" },
      { name: "Duo Acoustic", price: "Rp 3.200.000", desc: "2 musisi akustik, durasi 3 jam pertunjukan" },
      { name: "Jazz Quartet", price: "Rp 7.500.000", desc: "4 musisi jazz, durasi 4 jam pertunjukan" },
    ],
    rating: 4.8,
    reviews: 198,
    duration: "2-4 jam",
    capacity: "Semua kapasitas",
  },
  {
    id: "bartender",
    icon: Wine,
    title: "Bartender",
    tagline: "Seni Mixology Kelas Dunia",
    color: "#E07070",
    image: COCKTAIL_IMG,
    description:
      "Bartender profesional kami menghadirkan pengalaman bar premium langsung ke rumah Anda. Dari cocktail klasik yang elegan hingga kreasi signature drink yang unik, setiap minuman dibuat dengan presisi dan passion menggunakan bahan-bahan berkualitas tinggi.",
    features: [
      "Konsultasi menu minuman sebelum acara",
      "Peralatan bar lengkap (shaker, glass, dll.)",
      "Bahan-bahan premium dan spirit pilihan",
      "Opsi mocktail untuk tamu non-alkohol",
      "Pertunjukan flair bartending (opsional)",
      "Panduan cocktail khusus sebagai kenang-kenangan",
    ],
    packages: [
      { name: "Cocktail Hour", price: "Rp 1.500.000", desc: "Layanan bar 2 jam untuk 10 orang" },
      { name: "Party Bar", price: "Rp 3.800.000", desc: "Layanan bar lengkap 4 jam untuk 20 orang" },
      { name: "Premium Open Bar", price: "Rp 8.500.000", desc: "Open bar premium 5 jam untuk hingga 50 orang" },
    ],
    rating: 4.9,
    reviews: 247,
    duration: "2-5 jam",
    capacity: "10-50 orang",
  },
];

const comboPkg = [
  {
    name: "The Intimate Evening",
    services: ["Private Chef", "Musisi Solo"],
    price: "Rp 3.800.000",
    desc: "Makan malam romantis dengan iringan musik live untuk 2-4 orang.",
    highlight: false,
  },
  {
    name: "The Grand Celebration",
    services: ["Private Chef", "Musisi", "Bartender"],
    price: "Rp 14.500.000",
    desc: "Paket lengkap tiga layanan premium untuk perayaan tak terlupakan hingga 20 orang.",
    highlight: true,
  },
  {
    name: "The Social Night",
    services: ["Musisi", "Bartender"],
    price: "Rp 6.500.000",
    desc: "Kombinasi musik live dan cocktail bar untuk pesta yang meriah hingga 30 orang.",
    highlight: false,
  },
];

export function ServicesPage() {
  return (
    <div style={{ backgroundColor: "#0a0a0a", color: "#fff", paddingTop: "80px" }}>
      {/* Header */}
      <section
        className="py-20 px-6 md:px-10 text-center relative"
        style={{ borderBottom: "1px solid rgba(212,175,55,0.15)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 70%)" }}
        />
        <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
          ✦ Layanan Premium
        </span>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(40px, 6vw, 68px)",
            fontWeight: 400,
            color: "#fff",
            marginTop: "12px",
            lineHeight: 1.1,
          }}
        >
          Layanan Kami
        </h1>
        <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "16px", maxWidth: "520px", margin: "16px auto 0", lineHeight: "1.8" }}>
          Tiga profesi terpilih, satu misi — menghadirkan pengalaman kelas atas langsung ke rumah Anda.
        </p>
      </section>

      {/* Service Details */}
      {services.map((service, idx) => {
        const Icon = service.icon;
        const isEven = idx % 2 === 1;
        return (
          <section
            key={service.id}
            className="py-20 px-6 md:px-10"
            style={{
              background: isEven ? "#0d0d0d" : "#0a0a0a",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <div className={`max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center ${isEven ? "direction-rtl" : ""}`}>
              {/* Image */}
              <div className={`relative ${isEven ? "md:order-2" : ""}`}>
                <div className="relative overflow-hidden rounded-sm" style={{ height: "480px" }}>
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: `linear-gradient(to top right, rgba(0,0,0,0.6), transparent)` }}
                  />
                  {/* Stats overlay */}
                  <div
                    className="absolute bottom-6 left-6 right-6 p-4 rounded-sm"
                    style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <div className="flex justify-between items-center">
                      <div className="text-center">
                        <div className="flex items-center gap-1 justify-center">
                          <Star size={13} style={{ color: "#D4AF37", fill: "#D4AF37" }} />
                          <span style={{ color: "#fff", fontWeight: 600, fontSize: "16px" }}>{service.rating}</span>
                        </div>
                        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px" }}>{service.reviews} ulasan</span>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center gap-1 justify-center">
                          <Clock size={13} style={{ color: "#D4AF37" }} />
                          <span style={{ color: "#fff", fontWeight: 600, fontSize: "14px" }}>{service.duration}</span>
                        </div>
                        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px" }}>Durasi</span>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center gap-1 justify-center">
                          <Users size={13} style={{ color: "#D4AF37" }} />
                          <span style={{ color: "#fff", fontWeight: 600, fontSize: "12px" }}>{service.capacity}</span>
                        </div>
                        <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px" }}>Kapasitas</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={isEven ? "md:order-1" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded-full"
                    style={{ border: `1px solid ${service.color}`, background: `${service.color}14` }}
                  >
                    <Icon size={18} style={{ color: service.color }} />
                  </div>
                  <span style={{ color: service.color, fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
                    {service.tagline}
                  </span>
                </div>

                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(34px, 4vw, 48px)",
                    fontWeight: 400,
                    color: "#fff",
                    marginBottom: "16px",
                    lineHeight: 1.2,
                  }}
                >
                  {service.title}
                </h2>

                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "15px", lineHeight: "1.8", marginBottom: "24px" }}>
                  {service.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-start gap-2">
                      <Check size={15} style={{ color: service.color, marginTop: "2px", flexShrink: 0 }} />
                      <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", lineHeight: "1.6" }}>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Packages */}
                <h3
                  style={{
                    color: "#D4AF37",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                  }}
                >
                  Paket Tersedia
                </h3>
                <div className="flex flex-col gap-3 mb-8">
                  {service.packages.map((pkg) => (
                    <div
                      key={pkg.name}
                      className="flex items-center justify-between p-4 rounded-sm"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      <div>
                        <div style={{ color: "#fff", fontWeight: 500, fontSize: "14px", marginBottom: "4px" }}>{pkg.name}</div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px" }}>{pkg.desc}</div>
                      </div>
                      <div style={{ color: service.color, fontWeight: 600, fontSize: "15px", whiteSpace: "nowrap", marginLeft: "16px" }}>
                        {pkg.price}
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  to="/booking"
                  style={{
                    background: `linear-gradient(135deg, ${service.color}, ${service.color}99)`,
                    color: "#0a0a0a",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    padding: "14px 28px",
                    borderRadius: "2px",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  Pesan {service.title} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      {/* Combo Packages */}
      <section className="py-24 px-6 md:px-10" style={{ background: "#0d0d0d", borderTop: "1px solid rgba(212,175,55,0.15)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Paket Spesial
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(34px, 5vw, 52px)",
                fontWeight: 400,
                color: "#fff",
                marginTop: "12px",
              }}
            >
              Kombinasi{" "}
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Terbaik</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", marginTop: "12px" }}>
              Hemat lebih banyak dengan memesan beberapa layanan sekaligus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {comboPkg.map((pkg) => (
              <div
                key={pkg.name}
                style={{
                  background: pkg.highlight ? "linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.04))" : "#111",
                  border: pkg.highlight ? "1px solid rgba(212,175,55,0.5)" : "1px solid rgba(255,255,255,0.08)",
                  padding: "36px",
                  borderRadius: "2px",
                  position: "relative",
                }}
              >
                {pkg.highlight && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full"
                    style={{ background: "linear-gradient(135deg, #D4AF37, #C09B2A)", color: "#0a0a0a", fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", whiteSpace: "nowrap" }}
                  >
                    Paling Populer
                  </div>
                )}
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "26px",
                    color: "#fff",
                    fontWeight: 500,
                    marginBottom: "12px",
                  }}
                >
                  {pkg.name}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", lineHeight: "1.7", marginBottom: "20px" }}>
                  {pkg.desc}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {pkg.services.map((s) => (
                    <span
                      key={s}
                      style={{
                        background: "rgba(212,175,55,0.1)",
                        border: "1px solid rgba(212,175,55,0.3)",
                        color: "#D4AF37",
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        padding: "4px 12px",
                        borderRadius: "2px",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div style={{ color: "#fff", fontSize: "28px", fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, marginBottom: "6px" }}>
                  {pkg.price}
                </div>
                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px", marginBottom: "24px" }}>
                  Harga mulai dari
                </div>
                <Link
                  to="/booking"
                  style={{
                    display: "block",
                    textAlign: "center",
                    background: pkg.highlight ? "linear-gradient(135deg, #D4AF37, #C09B2A)" : "transparent",
                    border: pkg.highlight ? "none" : "1px solid rgba(212,175,55,0.4)",
                    color: pkg.highlight ? "#0a0a0a" : "#D4AF37",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    padding: "13px",
                    borderRadius: "2px",
                    textDecoration: "none",
                  }}
                >
                  Pesan Paket Ini
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
