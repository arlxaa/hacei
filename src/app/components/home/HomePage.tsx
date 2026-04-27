import { Link } from "react-router";
import { ChefHat, Music, Wine, Star, ArrowRight, CheckCircle, Users, Calendar, Shield } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const HERO_BG = "https://images.unsplash.com/photo-1768346564414-3e1ffb751e30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGludGVyaW9yJTIwbGl2aW5nJTIwcm9vbSUyMHBhcnR5fGVufDF8fHx8MTc3MjcyMDY5MHww&ixlib=rb-4.1.0&q=80&w=1080";
const CHEF_IMG = "https://images.unsplash.com/photo-1689672235501-6dc1e56d454c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcml2YXRlJTIwY2hlZiUyMGNvb2tpbmclMjBlbGVnYW50JTIwZGlubmVyfGVufDF8fHx8MTc3MjcyMDY4NHww&ixlib=rb-4.1.0&q=80&w=1080";
const MUSICIAN_IMG = "https://images.unsplash.com/photo-1708689792969-9edab5fdfcaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWNpYW4lMjBzYXhvcGhvbmUlMjBpbmRvb3IlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NzI3MjA2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const BARTENDER_IMG = "https://images.unsplash.com/photo-1759646827243-9ec6cb0a1171?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiYXJ0ZW5kZXIlMjBjb2NrdGFpbCUyMGx1eHVyeXxlbnwxfHx8fDE3NzI3MjA2ODV8MA&ixlib=rb-4.1.0&q=80&w=1080";
const FOOD_IMG = "https://images.unsplash.com/photo-1770005639914-e57bd01d86d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwZ291cm1ldCUyMHBsYXRlZCUyMGZvb2R8ZW58MXx8fHwxNzcyNzIwNjg4fDA&ixlib=rb-4.1.0&q=80&w=1080";

const services = [
  {
    icon: ChefHat,
    title: "Private Chef",
    subtitle: "Kuliner Bintang Lima di Rumah Anda",
    desc: "Chef profesional berpengalaman hadir langsung ke dapur Anda. Dari menu fine dining hingga masakan tradisional eksklusif.",
    image: CHEF_IMG,
    color: "#D4AF37",
  },
  {
    icon: Music,
    title: "Musisi",
    subtitle: "Alunan Nada yang Memukau",
    desc: "Nikmati pertunjukan musik live dari seniman berbakat untuk berbagai acara — dari jazz mellow hingga akustik romantis.",
    image: MUSICIAN_IMG,
    color: "#C4A0E0",
  },
  {
    icon: Wine,
    title: "Bartender",
    subtitle: "Kreasi Cocktail Premium",
    desc: "Bartender andal kami menghadirkan pengalaman mixology kelas dunia, lengkap dengan peralatan dan bahan berkualitas tinggi.",
    image: BARTENDER_IMG,
    color: "#E07070",
  },
];

const steps = [
  { num: "01", title: "Pilih Layanan", desc: "Pilih dari berbagai layanan premium kami sesuai kebutuhan Anda." },
  { num: "02", title: "Tentukan Jadwal", desc: "Pilih tanggal dan waktu yang paling sesuai untuk acara Anda." },
  { num: "03", title: "Konfirmasi & Bayar", desc: "Lakukan pembayaran dengan mudah dan aman melalui platform kami." },
  { num: "04", title: "Nikmati Layanan", desc: "Profesional kami hadir tepat waktu dan siap memberikan pengalaman terbaik." },
];

const testimonials = [
  {
    name: "Sabrina Halim",
    role: "Ibu Rumah Tangga, Jakarta Selatan",
    rating: 5,
    text: "Pengalaman makan malam bersama keluarga dengan private chef dari LuxeServe benar-benar tak terlupakan. Makanan luar biasa, pelayanan sangat profesional!",
  },
  {
    name: "Rafi Andrianto",
    role: "CEO Startup, BSD City",
    rating: 5,
    text: "Saya memesan paket bartender + musisi untuk ulang tahun istri saya. Tamu-tamu sangat terkesan. Pasti akan pesan lagi!",
  },
  {
    name: "Dewi Kusuma",
    role: "Event Organizer, Surabaya",
    rating: 5,
    text: "LuxeServe adalah mitra terbaik untuk acara-acara VIP klien saya. Profesional, tepat waktu, dan hasilnya selalu memuaskan.",
  },
];

const stats = [
  { icon: Users, value: "2.500+", label: "Klien Puas" },
  { icon: Star, value: "4.9/5", label: "Rating Rata-rata" },
  { icon: Calendar, value: "8.000+", label: "Acara Berhasil" },
  { icon: Shield, value: "100%", label: "Profesional Terverifikasi" },
];

export function HomePage() {
  return (
    <div style={{ backgroundColor: "#0a0a0a", color: "#fff" }}>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={HERO_BG}
            alt="Luxury event"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.7) 50%, rgba(10,10,10,1) 100%)" }}
          />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full"
            style={{ border: "1px solid rgba(212,175,55,0.4)", background: "rgba(212,175,55,0.08)" }}
          >
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase" }}>
              ✦ Layanan Premium di Rumah Anda
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(48px, 8vw, 96px)",
              fontWeight: 300,
              lineHeight: 1.1,
              color: "#fff",
              marginBottom: "24px",
            }}
          >
            Hadirkan{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Kemewahan</span>
            <br />
            ke Rumah Anda
          </h1>

          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "16px",
              color: "rgba(255,255,255,0.7)",
              lineHeight: "1.8",
              maxWidth: "560px",
              margin: "0 auto 40px",
            }}
          >
            Chef bintang lima, musisi berbakat, dan bartender profesional — semua hadir di depan pintu Anda untuk menciptakan momen tak terlupakan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/booking"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #C09B2A)",
                color: "#0a0a0a",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "16px 36px",
                borderRadius: "2px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Pesan Sekarang <ArrowRight size={16} />
            </Link>
            <Link
              to="/services"
              style={{
                color: "#fff",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "16px 36px",
                borderRadius: "2px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.3)",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Lihat Layanan
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
          <div
            className="w-px h-12 animate-pulse"
            style={{ background: "linear-gradient(to bottom, rgba(212,175,55,0.6), transparent)" }}
          />
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: "linear-gradient(to right, #111, #0d0d0d)", borderTop: "1px solid rgba(212,175,55,0.15)", borderBottom: "1px solid rgba(212,175,55,0.15)" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center">
              <Icon size={22} style={{ color: "#D4AF37", margin: "0 auto 10px" }} />
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", color: "#fff", fontWeight: 600 }}>{value}</div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase" }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
            ✦ Layanan Kami
          </span>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 400,
              color: "#fff",
              marginTop: "12px",
              lineHeight: 1.2,
            }}
          >
            Tiga Profesi, Satu Pengalaman
            <br />
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Luar Biasa</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", marginTop: "16px", maxWidth: "520px", margin: "16px auto 0" }}>
            Setiap profesional kami dipilih secara ketat untuk memastikan layanan berkualitas premium di setiap kesempatan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-sm cursor-pointer"
                style={{ border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div className="relative h-72 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)" }}
                  />
                  <div
                    className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center rounded-full"
                    style={{ background: "rgba(0,0,0,0.6)", border: `1px solid ${service.color}` }}
                  >
                    <Icon size={18} style={{ color: service.color }} />
                  </div>
                </div>
                <div style={{ background: "#111", padding: "24px" }}>
                  <p style={{ color: service.color, fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "8px" }}>
                    {service.subtitle}
                  </p>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", color: "#fff", fontWeight: 500, marginBottom: "12px" }}>
                    {service.title}
                  </h3>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", lineHeight: "1.7" }}>
                    {service.desc}
                  </p>
                  <Link
                    to="/services"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      color: service.color,
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      marginTop: "20px",
                    }}
                  >
                    Pelajari Lebih <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            style={{
              border: "1px solid rgba(212,175,55,0.4)",
              color: "#D4AF37",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "14px 32px",
              borderRadius: "2px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Lihat Semua Layanan <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ background: "#0d0d0d", borderTop: "1px solid rgba(212,175,55,0.1)" }} className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Cara Kerja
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
              Mudah, Cepat,{" "}
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Mewah</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector line */}
            <div
              className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px"
              style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.3), rgba(212,175,55,0.3), transparent)" }}
            />
            {steps.map((step) => (
              <div key={step.num} className="relative text-center">
                <div
                  className="w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-6"
                  style={{
                    border: "1px solid rgba(212,175,55,0.4)",
                    background: "rgba(212,175,55,0.08)",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "#D4AF37", fontWeight: 600 }}>
                    {step.num}
                  </span>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "#fff", fontWeight: 500, marginBottom: "10px" }}>
                  {step.title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", lineHeight: "1.7" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE BANNER */}
      <section className="relative py-28 px-6 md:px-10 overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={FOOD_IMG}
            alt="Fine dining"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.8)" }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Mengapa Kami
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(34px, 4vw, 50px)",
                fontWeight: 400,
                color: "#fff",
                marginTop: "12px",
                lineHeight: 1.2,
              }}
            >
              Standar Tertinggi untuk
              <br />
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Momen Anda</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "15px", lineHeight: "1.8", marginTop: "16px" }}>
              Kami percaya bahwa setiap momen istimewa layak mendapatkan yang terbaik. Itulah mengapa kami hanya merekrut profesional berpengalaman yang telah melewati seleksi ketat.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {[
              "Seleksi ketat setiap profesional kami",
              "Garansi kepuasan 100%",
              "Layanan tersedia 7 hari seminggu",
              "Pemesanan fleksibel, min. 24 jam sebelumnya",
              "Peralatan lengkap disediakan",
              "Konsultasi gratis sebelum acara",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle size={18} style={{ color: "#D4AF37", flexShrink: 0 }} />
                <span style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 px-6 md:px-10" style={{ background: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Testimoni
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
              Apa Kata Klien{" "}
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Kami</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                style={{
                  background: "#111",
                  border: "1px solid rgba(212,175,55,0.12)",
                  padding: "32px",
                  borderRadius: "2px",
                }}
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} style={{ color: "#D4AF37", fill: "#D4AF37" }} />
                  ))}
                </div>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "15px", lineHeight: "1.8", fontStyle: "italic", marginBottom: "24px" }}>
                  "{t.text}"
                </p>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "19px", color: "#fff", fontWeight: 500 }}>{t.name}</div>
                  <div style={{ color: "#D4AF37", fontSize: "12px", letterSpacing: "0.08em" }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 px-6 md:px-10 text-center"
        style={{
          background: "linear-gradient(135deg, rgba(212,175,55,0.08), rgba(212,175,55,0.03))",
          borderTop: "1px solid rgba(212,175,55,0.2)",
          borderBottom: "1px solid rgba(212,175,55,0.2)",
        }}
      >
        <div className="max-w-2xl mx-auto">
          <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
            ✦ Mulai Sekarang
          </span>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 400,
              color: "#fff",
              marginTop: "12px",
              marginBottom: "16px",
            }}
          >
            Siap Menciptakan
            <br />
            Momen{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Tak Terlupakan?</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "15px", lineHeight: "1.8", marginBottom: "36px" }}>
            Hubungi kami sekarang dan konsultasikan kebutuhan Anda secara gratis. Tim kami siap membantu merancang pengalaman terbaik untuk Anda.
          </p>
          <Link
            to="/booking"
            style={{
              background: "linear-gradient(135deg, #D4AF37, #C09B2A)",
              color: "#0a0a0a",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "18px 44px",
              borderRadius: "2px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Pesan Sekarang <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
