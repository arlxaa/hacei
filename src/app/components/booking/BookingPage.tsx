import { useState } from "react";
import { ChefHat, Music, Wine, Calendar, Clock, Users, MapPin, CheckCircle, Phone, Mail } from "lucide-react";

type ServiceType = "chef" | "musician" | "bartender" | "combo";
type PackageType = string;

const serviceOptions = [
  { id: "chef", label: "Private Chef", icon: ChefHat, color: "#D4AF37" },
  { id: "musician", label: "Musisi", icon: Music, color: "#C4A0E0" },
  { id: "bartender", label: "Bartender", icon: Wine, color: "#E07070" },
  { id: "combo", label: "Paket Kombinasi", icon: CheckCircle, color: "#7ECFC4" },
];

const packagesByService: Record<string, { id: string; name: string; price: string }[]> = {
  chef: [
    { id: "chef-1", name: "Dinner for Two", price: "Rp 2.500.000" },
    { id: "chef-2", name: "Family Gathering", price: "Rp 5.500.000" },
    { id: "chef-3", name: "VIP Banquet", price: "Rp 12.000.000" },
  ],
  musician: [
    { id: "mus-1", name: "Solo Performer", price: "Rp 1.800.000" },
    { id: "mus-2", name: "Duo Acoustic", price: "Rp 3.200.000" },
    { id: "mus-3", name: "Jazz Quartet", price: "Rp 7.500.000" },
  ],
  bartender: [
    { id: "bar-1", name: "Cocktail Hour", price: "Rp 1.500.000" },
    { id: "bar-2", name: "Party Bar", price: "Rp 3.800.000" },
    { id: "bar-3", name: "Premium Open Bar", price: "Rp 8.500.000" },
  ],
  combo: [
    { id: "cmb-1", name: "The Intimate Evening", price: "Rp 3.800.000" },
    { id: "cmb-2", name: "The Grand Celebration", price: "Rp 14.500.000" },
    { id: "cmb-3", name: "The Social Night", price: "Rp 6.500.000" },
  ],
};

export function BookingPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<PackageType | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    address: "",
    notes: "",
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedServiceData = serviceOptions.find((s) => s.id === selectedService);
  const selectedPackageData = selectedService
    ? packagesByService[selectedService]?.find((p) => p.id === selectedPackage)
    : null;

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.12)",
    color: "#fff",
    padding: "12px 16px",
    borderRadius: "2px",
    width: "100%",
    fontFamily: "'Montserrat', sans-serif",
    fontSize: "14px",
    outline: "none",
  } as React.CSSProperties;

  const labelStyle = {
    color: "rgba(255,255,255,0.6)",
    fontSize: "11px",
    fontWeight: 600,
    letterSpacing: "0.15em",
    textTransform: "uppercase" as const,
    marginBottom: "8px",
    display: "block",
  };

  if (submitted) {
    return (
      <div
        style={{ backgroundColor: "#0a0a0a", color: "#fff", paddingTop: "80px", minHeight: "100vh" }}
        className="flex items-center justify-center px-6"
      >
        <div className="text-center max-w-lg">
          <div
            className="w-20 h-20 flex items-center justify-center rounded-full mx-auto mb-8"
            style={{ background: "rgba(212,175,55,0.1)", border: "2px solid #D4AF37" }}
          >
            <CheckCircle size={36} style={{ color: "#D4AF37" }} />
          </div>
          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "48px",
              fontWeight: 400,
              color: "#fff",
              marginBottom: "16px",
            }}
          >
            Pemesanan{" "}
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Berhasil!</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "15px", lineHeight: "1.8", marginBottom: "12px" }}>
            Terima kasih, <strong style={{ color: "#fff" }}>{form.name || "Klien Terhormat"}</strong>. Pemesanan Anda telah kami terima.
          </p>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", lineHeight: "1.8", marginBottom: "36px" }}>
            Tim kami akan menghubungi Anda melalui WhatsApp atau email dalam waktu 2x24 jam untuk konfirmasi detail acara Anda.
          </p>
          <div
            className="p-5 rounded-sm mb-8 text-left"
            style={{ background: "rgba(212,175,55,0.07)", border: "1px solid rgba(212,175,55,0.2)" }}
          >
            <div style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>
              Ringkasan Pesanan
            </div>
            <div className="flex flex-col gap-2">
              {selectedServiceData && (
                <div className="flex justify-between">
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>Layanan</span>
                  <span style={{ color: "#fff", fontSize: "13px" }}>{selectedServiceData.label}</span>
                </div>
              )}
              {selectedPackageData && (
                <div className="flex justify-between">
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>Paket</span>
                  <span style={{ color: "#fff", fontSize: "13px" }}>{selectedPackageData.name}</span>
                </div>
              )}
              {form.date && (
                <div className="flex justify-between">
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>Tanggal</span>
                  <span style={{ color: "#fff", fontSize: "13px" }}>{form.date}</span>
                </div>
              )}
              {selectedPackageData && (
                <div className="flex justify-between pt-2 mt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "14px", fontWeight: 600 }}>Total</span>
                  <span style={{ color: "#D4AF37", fontSize: "14px", fontWeight: 700 }}>{selectedPackageData.price}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+6281234567890"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                border: "1px solid rgba(212,175,55,0.3)",
                color: "#D4AF37",
                padding: "12px 24px",
                borderRadius: "2px",
                textDecoration: "none",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.1em",
              }}
            >
              <Phone size={15} /> Hubungi Kami
            </a>
            <button
              onClick={() => { setSubmitted(false); setStep(1); setSelectedService(null); setSelectedPackage(null); setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "", address: "", notes: "" }); }}
              style={{
                background: "linear-gradient(135deg, #D4AF37, #C09B2A)",
                color: "#0a0a0a",
                padding: "12px 24px",
                borderRadius: "2px",
                border: "none",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Pesan Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "#0a0a0a", color: "#fff", paddingTop: "80px", minHeight: "100vh" }}>
      {/* Header */}
      <section className="py-16 px-6 md:px-10 text-center" style={{ borderBottom: "1px solid rgba(212,175,55,0.15)" }}>
        <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
          ✦ Pemesanan
        </span>
        <h1
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(38px, 5vw, 60px)",
            fontWeight: 400,
            color: "#fff",
            marginTop: "12px",
          }}
        >
          Pesan Layanan Anda
        </h1>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", maxWidth: "480px", margin: "14px auto 0", lineHeight: "1.8" }}>
          Isi formulir di bawah ini dan tim kami akan segera menghubungi Anda untuk konfirmasi.
        </p>
      </section>

      <div className="max-w-4xl mx-auto px-6 md:px-10 py-16">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-0 mb-14">
          {[1, 2, 3].map((s, i) => (
            <div key={s} className="flex items-center">
              <div
                className="w-9 h-9 flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-300"
                style={{
                  background: step >= s ? "linear-gradient(135deg, #D4AF37, #C09B2A)" : "rgba(255,255,255,0.06)",
                  border: step >= s ? "none" : "1px solid rgba(255,255,255,0.15)",
                  color: step >= s ? "#0a0a0a" : "rgba(255,255,255,0.35)",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "13px",
                  fontWeight: 700,
                }}
              >
                {s}
              </div>
              <div
                style={{
                  fontSize: "11px",
                  color: step >= s ? "#D4AF37" : "rgba(255,255,255,0.3)",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginLeft: "8px",
                  marginRight: i < 2 ? "0" : "0",
                }}
                className="hidden sm:block"
              >
                {s === 1 ? "Pilih Layanan" : s === 2 ? "Pilih Paket" : "Detail Acara"}
              </div>
              {i < 2 && (
                <div
                  className="w-16 h-px mx-4"
                  style={{ background: step > s ? "#D4AF37" : "rgba(255,255,255,0.1)" }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Choose Service */}
        {step === 1 && (
          <div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "32px",
                color: "#fff",
                fontWeight: 400,
                marginBottom: "8px",
                textAlign: "center",
              }}
            >
              Pilih Jenis Layanan
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "14px", textAlign: "center", marginBottom: "32px" }}>
              Pilih satu layanan atau paket kombinasi yang Anda inginkan.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {serviceOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = selectedService === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => { setSelectedService(opt.id as ServiceType); setSelectedPackage(null); }}
                    style={{
                      background: isSelected ? `${opt.color}12` : "rgba(255,255,255,0.03)",
                      border: isSelected ? `2px solid ${opt.color}` : "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "2px",
                      padding: "24px",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.25s",
                    }}
                  >
                    <div
                      className="w-11 h-11 flex items-center justify-center rounded-full mb-4"
                      style={{ background: `${opt.color}18`, border: `1px solid ${opt.color}50` }}
                    >
                      <Icon size={20} style={{ color: opt.color }} />
                    </div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "#fff", fontWeight: 500, marginBottom: "6px" }}>
                      {opt.label}
                    </div>
                    {isSelected && (
                      <div style={{ color: opt.color, fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em" }}>
                        ✓ Terpilih
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end mt-8">
              <button
                disabled={!selectedService}
                onClick={() => setStep(2)}
                style={{
                  background: selectedService ? "linear-gradient(135deg, #D4AF37, #C09B2A)" : "rgba(255,255,255,0.1)",
                  color: selectedService ? "#0a0a0a" : "rgba(255,255,255,0.3)",
                  border: "none",
                  padding: "14px 32px",
                  borderRadius: "2px",
                  cursor: selectedService ? "pointer" : "not-allowed",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                Lanjutkan →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Choose Package */}
        {step === 2 && selectedService && (
          <div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "32px",
                color: "#fff",
                fontWeight: 400,
                marginBottom: "8px",
                textAlign: "center",
              }}
            >
              Pilih Paket
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "14px", textAlign: "center", marginBottom: "32px" }}>
              Pilih paket yang sesuai dengan kebutuhan dan anggaran Anda.
            </p>
            <div className="flex flex-col gap-4">
              {packagesByService[selectedService].map((pkg) => {
                const isSelected = selectedPackage === pkg.id;
                const svc = serviceOptions.find((s) => s.id === selectedService);
                return (
                  <button
                    key={pkg.id}
                    onClick={() => setSelectedPackage(pkg.id)}
                    style={{
                      background: isSelected ? `${svc?.color}0D` : "rgba(255,255,255,0.03)",
                      border: isSelected ? `2px solid ${svc?.color}` : "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "2px",
                      padding: "20px 24px",
                      cursor: "pointer",
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      transition: "all 0.25s",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center"
                        style={{
                          border: `2px solid ${isSelected ? svc?.color : "rgba(255,255,255,0.2)"}`,
                          background: isSelected ? svc?.color : "transparent",
                        }}
                      >
                        {isSelected && <div className="w-2 h-2 rounded-full bg-black" />}
                      </div>
                      <div>
                        <div style={{ color: "#fff", fontWeight: 500, fontSize: "16px", fontFamily: "'Cormorant Garamond', serif" }}>
                          {pkg.name}
                        </div>
                      </div>
                    </div>
                    <div style={{ color: isSelected ? svc?.color : "#fff", fontWeight: 700, fontSize: "16px", whiteSpace: "nowrap" }}>
                      {pkg.price}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setStep(1)}
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "rgba(255,255,255,0.6)",
                  padding: "14px 28px",
                  borderRadius: "2px",
                  cursor: "pointer",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                ← Kembali
              </button>
              <button
                disabled={!selectedPackage}
                onClick={() => setStep(3)}
                style={{
                  background: selectedPackage ? "linear-gradient(135deg, #D4AF37, #C09B2A)" : "rgba(255,255,255,0.1)",
                  color: selectedPackage ? "#0a0a0a" : "rgba(255,255,255,0.3)",
                  border: "none",
                  padding: "14px 32px",
                  borderRadius: "2px",
                  cursor: selectedPackage ? "pointer" : "not-allowed",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                Lanjutkan →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Event Details */}
        {step === 3 && (
          <div>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "32px",
                color: "#fff",
                fontWeight: 400,
                marginBottom: "8px",
                textAlign: "center",
              }}
            >
              Detail Acara Anda
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "14px", textAlign: "center", marginBottom: "32px" }}>
              Isi informasi berikut agar kami dapat mempersiapkan layanan terbaik.
            </p>

            {/* Summary */}
            {selectedServiceData && selectedPackageData && (
              <div
                className="p-4 rounded-sm mb-8 flex flex-wrap gap-4 items-center justify-between"
                style={{ background: "rgba(212,175,55,0.07)", border: "1px solid rgba(212,175,55,0.2)" }}
              >
                <div>
                  <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px" }}>Layanan: </span>
                  <span style={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>{selectedServiceData.label}</span>
                  <span style={{ color: "rgba(255,255,255,0.3)", margin: "0 8px" }}>•</span>
                  <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px" }}>Paket: </span>
                  <span style={{ color: "#fff", fontSize: "13px", fontWeight: 500 }}>{selectedPackageData.name}</span>
                </div>
                <span style={{ color: "#D4AF37", fontWeight: 700, fontSize: "16px" }}>{selectedPackageData.price}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label style={labelStyle}>Nama Lengkap *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleFormChange}
                    placeholder="Nama Anda"
                    required
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Nomor WhatsApp *</label>
                  <div className="relative">
                    <Phone size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)" }} />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleFormChange}
                      placeholder="+62 8xx-xxxx-xxxx"
                      required
                      style={{ ...inputStyle, paddingLeft: "38px" }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Email *</label>
                <div className="relative">
                  <Mail size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)" }} />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleFormChange}
                    placeholder="email@anda.com"
                    required
                    style={{ ...inputStyle, paddingLeft: "38px" }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label style={labelStyle}>Tanggal Acara *</label>
                  <div className="relative">
                    <Calendar size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)", zIndex: 1 }} />
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleFormChange}
                      required
                      style={{ ...inputStyle, paddingLeft: "38px", colorScheme: "dark" }}
                    />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Waktu Mulai *</label>
                  <div className="relative">
                    <Clock size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)", zIndex: 1 }} />
                    <input
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleFormChange}
                      required
                      style={{ ...inputStyle, paddingLeft: "38px", colorScheme: "dark" }}
                    />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Jumlah Tamu *</label>
                  <div className="relative">
                    <Users size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)" }} />
                    <input
                      type="number"
                      name="guests"
                      value={form.guests}
                      onChange={handleFormChange}
                      placeholder="Jumlah tamu"
                      min="1"
                      required
                      style={{ ...inputStyle, paddingLeft: "38px" }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Alamat Lengkap *</label>
                <div className="relative">
                  <MapPin size={15} style={{ position: "absolute", left: "14px", top: "16px", color: "rgba(255,255,255,0.35)" }} />
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleFormChange}
                    placeholder="Jl. Nama Jalan, No. XX, Kota, Provinsi"
                    required
                    style={{ ...inputStyle, paddingLeft: "38px" }}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Catatan Tambahan</label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleFormChange}
                  placeholder="Preferensi khusus, tema acara, alergi makanan, atau kebutuhan lainnya..."
                  rows={4}
                  style={{ ...inputStyle, resize: "vertical", lineHeight: "1.6" }}
                />
              </div>

              <div className="flex justify-between mt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "rgba(255,255,255,0.6)",
                    padding: "14px 28px",
                    borderRadius: "2px",
                    cursor: "pointer",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "12px",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  ← Kembali
                </button>
                <button
                  type="submit"
                  style={{
                    background: "linear-gradient(135deg, #D4AF37, #C09B2A)",
                    color: "#0a0a0a",
                    border: "none",
                    padding: "14px 36px",
                    borderRadius: "2px",
                    cursor: "pointer",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                >
                  Kirim Pemesanan ✦
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Contact info below */}
        <div
          className="mt-16 p-6 rounded-sm flex flex-col sm:flex-row gap-6 items-start sm:items-center"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div className="flex items-center gap-3">
            <Phone size={18} style={{ color: "#D4AF37" }} />
            <div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Telepon / WA</div>
              <div style={{ color: "#fff", fontSize: "14px", fontWeight: 500 }}>+62 812-3456-7890</div>
            </div>
          </div>
          <div style={{ width: "1px", height: "40px", background: "rgba(255,255,255,0.08)" }} className="hidden sm:block" />
          <div className="flex items-center gap-3">
            <Mail size={18} style={{ color: "#D4AF37" }} />
            <div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em" }}>Email</div>
              <div style={{ color: "#fff", fontSize: "14px", fontWeight: 500 }}>hello@luxeserve.id</div>
            </div>
          </div>
          <div style={{ marginLeft: "auto" }}>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px", lineHeight: "1.6" }}>
              Butuh bantuan? Tim kami siap<br />membantu Senin–Minggu, 08.00–21.00 WIB
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
