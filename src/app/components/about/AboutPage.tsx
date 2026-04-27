import { Link } from "react-router";
import { ArrowRight, Award, Heart, Zap, Globe } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const CHEF_IMG = "https://images.unsplash.com/photo-1689672235501-6dc1e56d454c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwcml2YXRlJTIwY2hlZiUyMGNvb2tpbmclMjBlbGVnYW50JTIwZGlubmVyfGVufDF8fHx8MTc3MjcyMDY4NHww&ixlib=rb-4.1.0&q=80&w=1080";
const MUSICIAN_IMG = "https://images.unsplash.com/photo-1708689792969-9edab5fdfcaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwbXVzaWNpYW4lMjBzYXhvcGhvbmUlMjBpbmRvb3IlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NzI3MjA2ODd8MA&ixlib=rb-4.1.0&q=80&w=1080";
const BARTENDER_IMG = "https://images.unsplash.com/photo-1759646827243-9ec6cb0a1171?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiYXJ0ZW5kZXIlMjBjb2NrdGFpbCUyMGx1eHVyeXxlbnwxfHx8fDE3NzI3MjA2ODV8MA&ixlib=rb-4.1.0&q=80&w=1080";
const DINNER_IMG = "https://images.unsplash.com/photo-1758307390525-46a0825d4e50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob21lJTIwZGlubmVyJTIwcGFydHklMjBlbGVnYW50fGVufDF8fHx8MTc3MjcyMDY4OHww&ixlib=rb-4.1.0&q=80&w=1080";

const values = [
  {
    icon: Award,
    title: "Keunggulan",
    desc: "Kami tidak berkompromi soal kualitas. Setiap detail dari layanan kami dirancang untuk memberikan pengalaman terbaik.",
  },
  {
    icon: Heart,
    title: "Dedikasi",
    desc: "Passion kami adalah menciptakan momen berkesan. Setiap acara kami perlakukan seperti acara kami sendiri.",
  },
  {
    icon: Zap,
    title: "Profesionalisme",
    desc: "Tepat waktu, rapi, dan selalu siap. Standar profesional kami adalah yang tertinggi di industri ini.",
  },
  {
    icon: Globe,
    title: "Inklusivitas",
    desc: "Dari makan malam intim untuk dua orang hingga perayaan besar, layanan kami dapat disesuaikan untuk semua kebutuhan.",
  },
];

const team = [
  {
    name: "Chef Andika Putra",
    role: "Head Chef & Co-Founder",
    exp: "15 tahun pengalaman",
    specialty: "Fine Dining, French Cuisine, Modern Indonesian",
    image: CHEF_IMG,
    color: "#D4AF37",
  },
  {
    name: "Rizal Firmansyah",
    role: "Lead Musician",
    exp: "12 tahun pengalaman",
    specialty: "Jazz, Acoustic, Classical",
    image: MUSICIAN_IMG,
    color: "#C4A0E0",
  },
  {
    name: "Marco Pratama",
    role: "Head Bartender",
    exp: "10 tahun pengalaman",
    specialty: "Mixology, Craft Cocktails, Flair",
    image: BARTENDER_IMG,
    color: "#E07070",
  },
];

const milestones = [
  { year: "2019", title: "Didirikan", desc: "LuxeServe lahir dari impian menghadirkan layanan premium ke rumah." },
  { year: "2020", title: "100 Klien Pertama", desc: "Melampaui target, melayani 100 klien di Jakarta dalam tahun pertama." },
  { year: "2022", title: "Ekspansi ke 5 Kota", desc: "Memperluas layanan ke Surabaya, Bali, Bandung, Yogyakarta, dan Medan." },
  { year: "2024", title: "2.500+ Klien", desc: "Menjadi platform layanan in-home premium terpercaya di Indonesia." },
];

export function AboutPage() {
  return (
    <div style={{ backgroundColor: "#0a0a0a", color: "#fff", paddingTop: "80px" }}>
      {/* Hero */}
      <section className="relative py-24 px-6 md:px-10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(212,175,55,0.07) 0%, transparent 60%)" }}
        />
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Tentang LuxeServe
            </span>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(40px, 5vw, 64px)",
                fontWeight: 400,
                color: "#fff",
                marginTop: "14px",
                lineHeight: 1.15,
              }}
            >
              Kisah di Balik
              <br />
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Kemewahan</span>
              <br />
              yang Kami Hadirkan
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "15px", lineHeight: "1.9", marginTop: "20px", maxWidth: "480px" }}>
              LuxeServe lahir dari sebuah keyakinan sederhana namun kuat: setiap orang berhak merasakan pengalaman kelas atas tanpa harus meninggalkan kenyamanan rumah mereka sendiri.
            </p>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", lineHeight: "1.9", marginTop: "14px", maxWidth: "480px" }}>
              Didirikan pada 2019 oleh sekelompok profesional berpengalaman di bidang kuliner, musik, dan mixology, kami menggabungkan keahlian tiga profesi kelas atas untuk menciptakan pengalaman yang tak tertandingi.
            </p>
            <Link
              to="/booking"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "linear-gradient(135deg, #D4AF37, #C09B2A)",
                color: "#0a0a0a",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                padding: "14px 28px",
                borderRadius: "2px",
                textDecoration: "none",
                marginTop: "32px",
              }}
            >
              Mulai Pengalaman Anda <ArrowRight size={14} />
            </Link>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-sm" style={{ height: "500px" }}>
              <ImageWithFallback
                src={DINNER_IMG}
                alt="Luxury dinner"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,10,10,0.5), transparent)" }} />
            </div>
            {/* Badge */}
            <div
              className="absolute -bottom-6 -left-6 p-5 rounded-sm hidden md:block"
              style={{ background: "#111", border: "1px solid rgba(212,175,55,0.3)" }}
            >
              <div style={{ color: "#D4AF37", fontSize: "32px", fontFamily: "'Cormorant Garamond', serif", fontWeight: 600, lineHeight: 1 }}>
                2019
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "12px", marginTop: "4px" }}>Didirikan di Jakarta</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "#0d0d0d", borderTop: "1px solid rgba(212,175,55,0.1)" }} className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Nilai Kami
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(34px, 5vw, 50px)",
                fontWeight: 400,
                color: "#fff",
                marginTop: "12px",
              }}
            >
              Apa yang{" "}
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Menggerakkan Kami</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                style={{
                  background: "#111",
                  border: "1px solid rgba(255,255,255,0.06)",
                  padding: "32px 24px",
                  borderRadius: "2px",
                  textAlign: "center",
                }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center rounded-full mx-auto mb-5"
                  style={{ background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)" }}
                >
                  <Icon size={20} style={{ color: "#D4AF37" }} />
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "#fff", fontWeight: 500, marginBottom: "12px" }}>
                  {title}
                </h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: "1.8" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 md:px-10" style={{ background: "#0a0a0a" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Tim Kami
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(34px, 5vw, 50px)",
                fontWeight: 400,
                color: "#fff",
                marginTop: "12px",
              }}
            >
              Bertemu dengan Para{" "}
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Ahlinya</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", maxWidth: "500px", margin: "16px auto 0", lineHeight: "1.8" }}>
              Setiap profesional kami membawa keahlian bertahun-tahun dan passion yang tulus untuk memberikan yang terbaik.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group">
                <div className="relative overflow-hidden rounded-sm mb-5" style={{ height: "340px" }}>
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)" }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div style={{ color: member.color, fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "4px" }}>
                      {member.exp}
                    </div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "#fff", fontWeight: 500 }}>
                      {member.name}
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>
                      {member.role}
                    </div>
                  </div>
                </div>
                <div>
                  <span style={{ color: member.color, fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em" }}>Spesialisasi: </span>
                  <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "13px" }}>{member.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ background: "#0d0d0d", borderTop: "1px solid rgba(212,175,55,0.1)" }} className="py-24 px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Perjalanan Kami
            </span>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(34px, 5vw, 50px)",
                fontWeight: 400,
                color: "#fff",
                marginTop: "12px",
              }}
            >
              Dari Mimpi ke{" "}
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Kenyataan</span>
            </h2>
          </div>
          <div className="relative">
            <div
              className="absolute left-8 top-0 bottom-0 w-px hidden md:block"
              style={{ background: "linear-gradient(to bottom, transparent, rgba(212,175,55,0.4), transparent)" }}
            />
            <div className="flex flex-col gap-10">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-8 items-start">
                  <div className="flex-shrink-0 relative hidden md:block">
                    <div
                      className="w-16 h-16 flex items-center justify-center rounded-full"
                      style={{
                        background: "rgba(212,175,55,0.1)",
                        border: "1px solid rgba(212,175,55,0.4)",
                        position: "relative",
                        zIndex: 1,
                      }}
                    >
                      <span style={{ fontFamily: "'Cormorant Garamond', serif", color: "#D4AF37", fontSize: "18px", fontWeight: 600 }}>
                        {m.year}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      background: "#111",
                      border: "1px solid rgba(255,255,255,0.07)",
                      padding: "24px",
                      borderRadius: "2px",
                      flex: 1,
                    }}
                  >
                    <div style={{ color: "#D4AF37", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", marginBottom: "4px" }}>
                      {m.year}
                    </div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "#fff", fontWeight: 500, marginBottom: "8px" }}>
                      {m.title}
                    </h3>
                    <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "14px", lineHeight: "1.7" }}>
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 px-6 md:px-10 text-center"
        style={{
          background: "linear-gradient(135deg, rgba(212,175,55,0.07), rgba(212,175,55,0.02))",
          borderTop: "1px solid rgba(212,175,55,0.2)",
        }}
      >
        <div className="max-w-2xl mx-auto">
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(36px, 5vw, 52px)",
              fontWeight: 400,
              color: "#fff",
              marginBottom: "16px",
            }}
          >
            Bergabunglah dengan{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>2.500+</span>
            <br />
            Klien Puas Kami
          </h2>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "15px", lineHeight: "1.8", marginBottom: "36px" }}>
            Jadikan acara Anda berikutnya sesuatu yang benar-benar tak terlupakan bersama LuxeServe.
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
