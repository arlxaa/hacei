import { useState, useMemo, useRef } from "react";
import {
  Search, MapPin, SlidersHorizontal, Star, ChefHat, Music,
  Wine, X, Navigation, Clock, Users, ArrowRight, Filter,
  ChevronDown, ChevronUp,
} from "lucide-react";
import { Link } from "react-router";
import {
  PROFESSIONALS, CITY_COORDS, haversineDistance, resolveLocation, formatPrice,
  type Category, type Professional,
} from "./data";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const CATEGORY_ICONS: Record<Category, React.ElementType> = {
  Chef: ChefHat,
  Musisi: Music,
  Bartender: Wine,
};

const CATEGORY_COLORS: Record<Category, string> = {
  Chef: "#D4AF37",
  Musisi: "#C4A0E0",
  Bartender: "#E07070",
};

const SORT_OPTIONS = [
  { value: "rating", label: "Rating Tertinggi" },
  { value: "price_asc", label: "Harga Terendah" },
  { value: "price_desc", label: "Harga Tertinggi" },
  { value: "distance", label: "Terdekat" },
  { value: "experience", label: "Pengalaman" },
];

type SortValue = "rating" | "price_asc" | "price_desc" | "distance" | "experience";

function StarRating({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={size}
          style={{
            color: "#D4AF37",
            fill: s <= Math.round(rating) ? "#D4AF37" : "transparent",
          }}
        />
      ))}
    </div>
  );
}

function ProfessionalCard({
  pro,
  distance,
}: {
  pro: Professional;
  distance?: number;
}) {
  const Icon = CATEGORY_ICONS[pro.category];
  const color = CATEGORY_COLORS[pro.category];

  return (
    <div
      className="group flex flex-col overflow-hidden rounded-sm transition-transform duration-300 hover:-translate-y-1"
      style={{
        background: "#111",
        border: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        <ImageWithFallback
          src={pro.image}
          alt={pro.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)" }}
        />
        {/* Category badge */}
        <div
          className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: "rgba(0,0,0,0.7)", border: `1px solid ${color}55` }}
        >
          <Icon size={11} style={{ color }} />
          <span style={{ color, fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
            {pro.category}
          </span>
        </div>
        {/* Availability */}
        <div
          className="absolute top-3 right-3 px-2 py-1 rounded-full"
          style={{
            background: pro.available ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.15)",
            border: `1px solid ${pro.available ? "rgba(34,197,94,0.4)" : "rgba(239,68,68,0.4)"}`,
          }}
        >
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: pro.available ? "#4ade80" : "#f87171",
            }}
          >
            {pro.available ? "Tersedia" : "Tidak Tersedia"}
          </span>
        </div>
        {/* Distance */}
        {distance !== undefined && (
          <div
            className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)" }}
          >
            <Navigation size={10} style={{ color: "#D4AF37" }} />
            <span style={{ color: "#fff", fontSize: "10px", fontWeight: 600 }}>
              {distance < 1 ? `${(distance * 1000).toFixed(0)}m` : `${distance.toFixed(1)} km`}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "20px",
              color: "#fff",
              fontWeight: 500,
              lineHeight: 1.2,
            }}
          >
            {pro.name}
          </h3>
        </div>

        <p style={{ color: color, fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "8px" }}>
          {pro.specialty}
        </p>

        <div className="flex items-center gap-1.5 mb-3">
          <MapPin size={11} style={{ color: "rgba(255,255,255,0.4)" }} />
          <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "12px" }}>
            {pro.area}, {pro.city}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {pro.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              style={{
                background: `${color}12`,
                border: `1px solid ${color}30`,
                color: "rgba(255,255,255,0.6)",
                fontSize: "10px",
                padding: "2px 8px",
                borderRadius: "2px",
                letterSpacing: "0.05em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Rating & Exp */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5">
            <StarRating rating={pro.rating} size={11} />
            <span style={{ color: "#D4AF37", fontSize: "12px", fontWeight: 700 }}>{pro.rating}</span>
            <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "11px" }}>({pro.reviews})</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={11} style={{ color: "rgba(255,255,255,0.35)" }} />
            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "11px" }}>{pro.experience} thn</span>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between mt-auto pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <div>
            <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "10px", display: "block", marginBottom: "1px" }}>Mulai dari</span>
            <span style={{ color: color, fontWeight: 700, fontSize: "16px" }}>
              {formatPrice(pro.priceMin)}
            </span>
            <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px" }}> – {formatPrice(pro.priceMax)}</span>
          </div>
          <Link
            to="/booking"
            style={{
              background: pro.available ? `linear-gradient(135deg, ${color}, ${color}99)` : "rgba(255,255,255,0.07)",
              color: pro.available ? "#0a0a0a" : "rgba(255,255,255,0.3)",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "8px 14px",
              borderRadius: "2px",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              pointerEvents: pro.available ? "auto" : "none",
            }}
          >
            Pesan <ArrowRight size={11} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function SearchPage() {
  // ── Filters state ──
  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [locationInput, setLocationInput] = useState("");
  const [resolvedLocation, setResolvedLocation] = useState<{ lat: number; lng: number; label: string } | null>(null);
  const [locationError, setLocationError] = useState("");
  const [maxDistance, setMaxDistance] = useState<number>(100); // km
  const [priceMin, setPriceMin] = useState<number>(0);
  const [priceMax, setPriceMax] = useState<number>(20000000);
  const [minRating, setMinRating] = useState<number>(0);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<SortValue>("rating");
  const [filterOpen, setFilterOpen] = useState(true); // sidebar open on desktop
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const locationInputRef = useRef<HTMLInputElement>(null);

  // ── Resolve location ──
  const handleLocationSearch = () => {
    if (!locationInput.trim()) {
      setResolvedLocation(null);
      setLocationError("");
      return;
    }
    const found = resolveLocation(locationInput);
    if (found) {
      setResolvedLocation(found);
      setLocationError("");
    } else {
      setLocationError("Kota/lokasi tidak ditemukan. Coba: Jakarta, Bandung, Surabaya, Bali, Yogyakarta...");
      setResolvedLocation(null);
    }
  };

  const clearLocation = () => {
    setLocationInput("");
    setResolvedLocation(null);
    setLocationError("");
  };

  // ── Toggle Category ──
  const toggleCategory = (cat: Category) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  // ── Filtered & Sorted Results ──
  const results = useMemo(() => {
    let list = PROFESSIONALS.map((pro) => {
      const dist = resolvedLocation
        ? haversineDistance(resolvedLocation.lat, resolvedLocation.lng, pro.lat, pro.lng)
        : undefined;
      return { pro, dist };
    });

    // Filter: text query
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        ({ pro }) =>
          pro.name.toLowerCase().includes(q) ||
          pro.specialty.toLowerCase().includes(q) ||
          pro.city.toLowerCase().includes(q) ||
          pro.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Filter: category
    if (selectedCategories.length > 0) {
      list = list.filter(({ pro }) => selectedCategories.includes(pro.category));
    }

    // Filter: distance
    if (resolvedLocation) {
      list = list.filter(({ dist }) => dist !== undefined && dist <= maxDistance);
    }

    // Filter: price
    list = list.filter(
      ({ pro }) => pro.priceMin <= priceMax && pro.priceMax >= priceMin
    );

    // Filter: rating
    if (minRating > 0) {
      list = list.filter(({ pro }) => pro.rating >= minRating);
    }

    // Filter: available
    if (onlyAvailable) {
      list = list.filter(({ pro }) => pro.available);
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === "rating") return b.pro.rating - a.pro.rating;
      if (sortBy === "price_asc") return a.pro.priceMin - b.pro.priceMin;
      if (sortBy === "price_desc") return b.pro.priceMax - a.pro.priceMax;
      if (sortBy === "distance") {
        if (a.dist === undefined && b.dist === undefined) return 0;
        if (a.dist === undefined) return 1;
        if (b.dist === undefined) return -1;
        return a.dist - b.dist;
      }
      if (sortBy === "experience") return b.pro.experience - a.pro.experience;
      return 0;
    });

    return list;
  }, [query, selectedCategories, resolvedLocation, maxDistance, priceMin, priceMax, minRating, onlyAvailable, sortBy]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategories([]);
    clearLocation();
    setMaxDistance(100);
    setPriceMin(0);
    setPriceMax(20000000);
    setMinRating(0);
    setOnlyAvailable(false);
    setSortBy("rating");
  };

  const activeFilterCount = [
    selectedCategories.length > 0,
    !!resolvedLocation,
    priceMin > 0 || priceMax < 20000000,
    minRating > 0,
    onlyAvailable,
  ].filter(Boolean).length;

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: "2px",
    width: "100%",
    fontFamily: "'Montserrat', sans-serif",
    fontSize: "13px",
    outline: "none",
  } as React.CSSProperties;

  const FilterPanel = () => (
    <div className="flex flex-col gap-6">
      {/* Category */}
      <div>
        <p style={{ color: "#D4AF37", fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>
          Kategori
        </p>
        <div className="flex flex-col gap-2">
          {(["Chef", "Musisi", "Bartender"] as Category[]).map((cat) => {
            const Icon = CATEGORY_ICONS[cat];
            const color = CATEGORY_COLORS[cat];
            const active = selectedCategories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px 14px",
                  borderRadius: "2px",
                  border: active ? `1.5px solid ${color}` : "1px solid rgba(255,255,255,0.08)",
                  background: active ? `${color}12` : "rgba(255,255,255,0.03)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textAlign: "left",
                }}
              >
                <Icon size={15} style={{ color: active ? color : "rgba(255,255,255,0.4)" }} />
                <span style={{ color: active ? "#fff" : "rgba(255,255,255,0.55)", fontSize: "13px", fontWeight: active ? 600 : 400 }}>
                  {cat}
                </span>
                {active && (
                  <span style={{ marginLeft: "auto", color, fontSize: "11px" }}>✓</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Location */}
      <div>
        <p style={{ color: "#D4AF37", fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>
          Lokasi Terdekat
        </p>
        <div className="relative mb-2">
          <MapPin size={13} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)" }} />
          <input
            ref={locationInputRef}
            type="text"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLocationSearch()}
            placeholder="Masukkan kota/area..."
            style={{ ...inputStyle, paddingLeft: "34px", paddingRight: resolvedLocation ? "34px" : "14px" }}
          />
          {locationInput && (
            <button
              onClick={clearLocation}
              style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)", background: "none", border: "none", cursor: "pointer" }}
            >
              <X size={13} />
            </button>
          )}
        </div>
        <button
          onClick={handleLocationSearch}
          style={{
            width: "100%",
            background: "rgba(212,175,55,0.12)",
            border: "1px solid rgba(212,175,55,0.3)",
            color: "#D4AF37",
            padding: "8px",
            borderRadius: "2px",
            cursor: "pointer",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
          }}
        >
          <Navigation size={12} /> Cari Lokasi
        </button>

        {locationError && (
          <p style={{ color: "#f87171", fontSize: "11px", marginTop: "8px", lineHeight: "1.5" }}>{locationError}</p>
        )}
        {resolvedLocation && (
          <div
            className="flex items-center gap-2 mt-2 px-3 py-2 rounded-sm"
            style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.25)" }}
          >
            <Navigation size={11} style={{ color: "#D4AF37" }} />
            <span style={{ color: "#D4AF37", fontSize: "12px", fontWeight: 600 }}>{resolvedLocation.label}</span>
          </div>
        )}

        {resolvedLocation && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-2">
              <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "12px" }}>Radius</span>
              <span style={{ color: "#D4AF37", fontSize: "12px", fontWeight: 600 }}>{maxDistance} km</span>
            </div>
            <input
              type="range"
              min={5}
              max={500}
              step={5}
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="w-full"
              style={{ accentColor: "#D4AF37" }}
            />
            <div className="flex justify-between">
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "10px" }}>5 km</span>
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "10px" }}>500 km</span>
            </div>
          </div>
        )}
        <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px", marginTop: "8px", lineHeight: "1.6" }}>
          Contoh: Jakarta Selatan, Bandung, Bali, Surabaya
        </p>
      </div>

      {/* Price Range */}
      <div>
        <p style={{ color: "#D4AF37", fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>
          Rentang Harga
        </p>
        <div className="flex gap-2 mb-3">
          <div className="flex-1">
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", marginBottom: "4px" }}>Min</p>
            <select
              value={priceMin}
              onChange={(e) => setPriceMin(Number(e.target.value))}
              style={{ ...inputStyle, padding: "8px 10px", fontSize: "12px" }}
            >
              <option value={0}>Rp 0</option>
              <option value={1000000}>Rp 1jt</option>
              <option value={2000000}>Rp 2jt</option>
              <option value={3000000}>Rp 3jt</option>
              <option value={5000000}>Rp 5jt</option>
              <option value={8000000}>Rp 8jt</option>
              <option value={10000000}>Rp 10jt</option>
            </select>
          </div>
          <div className="flex items-end pb-2">
            <span style={{ color: "rgba(255,255,255,0.3)" }}>–</span>
          </div>
          <div className="flex-1">
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "10px", marginBottom: "4px" }}>Maks</p>
            <select
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              style={{ ...inputStyle, padding: "8px 10px", fontSize: "12px" }}
            >
              <option value={3000000}>Rp 3jt</option>
              <option value={5000000}>Rp 5jt</option>
              <option value={8000000}>Rp 8jt</option>
              <option value={10000000}>Rp 10jt</option>
              <option value={15000000}>Rp 15jt</option>
              <option value={20000000}>Rp 20jt+</option>
            </select>
          </div>
        </div>
        <div
          className="px-3 py-2 rounded-sm text-center"
          style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.15)" }}
        >
          <span style={{ color: "#D4AF37", fontSize: "12px", fontWeight: 600 }}>
            {formatPrice(priceMin)} – {formatPrice(priceMax)}
          </span>
        </div>
      </div>

      {/* Rating */}
      <div>
        <p style={{ color: "#D4AF37", fontSize: "10px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "12px" }}>
          Rating Minimum
        </p>
        <div className="flex gap-2">
          {[0, 4, 4.5, 4.7, 4.9].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              style={{
                flex: 1,
                padding: "8px 4px",
                borderRadius: "2px",
                border: minRating === r ? "1.5px solid #D4AF37" : "1px solid rgba(255,255,255,0.1)",
                background: minRating === r ? "rgba(212,175,55,0.12)" : "rgba(255,255,255,0.03)",
                color: minRating === r ? "#D4AF37" : "rgba(255,255,255,0.45)",
                fontSize: "11px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {r === 0 ? "Semua" : `${r}+`}
            </button>
          ))}
        </div>
        {minRating > 0 && (
          <div className="flex items-center gap-1 mt-2">
            <StarRating rating={minRating} size={11} />
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px" }}>ke atas</span>
          </div>
        )}
      </div>

      {/* Available only */}
      <div>
        <button
          onClick={() => setOnlyAvailable(!onlyAvailable)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            width: "100%",
            padding: "10px 14px",
            borderRadius: "2px",
            border: onlyAvailable ? "1.5px solid #4ade80" : "1px solid rgba(255,255,255,0.08)",
            background: onlyAvailable ? "rgba(74,222,128,0.08)" : "rgba(255,255,255,0.03)",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "3px",
              border: onlyAvailable ? "none" : "1.5px solid rgba(255,255,255,0.2)",
              background: onlyAvailable ? "#4ade80" : "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {onlyAvailable && <span style={{ color: "#0a0a0a", fontSize: "10px", fontWeight: 900 }}>✓</span>}
          </div>
          <span style={{ color: onlyAvailable ? "#4ade80" : "rgba(255,255,255,0.55)", fontSize: "13px" }}>
            Hanya yang tersedia
          </span>
        </button>
      </div>

      {/* Reset */}
      {activeFilterCount > 0 && (
        <button
          onClick={resetFilters}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            padding: "10px",
            borderRadius: "2px",
            border: "1px solid rgba(239,68,68,0.3)",
            background: "rgba(239,68,68,0.08)",
            color: "#f87171",
            cursor: "pointer",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <X size={12} /> Reset Filter ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div style={{ backgroundColor: "#0a0a0a", color: "#fff", paddingTop: "80px", minHeight: "100vh" }}>
      {/* Header */}
      <section
        className="py-14 px-6 md:px-10 relative"
        style={{ borderBottom: "1px solid rgba(212,175,55,0.15)", background: "#0d0d0d" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center top, rgba(212,175,55,0.07) 0%, transparent 65%)" }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-8">
            <span style={{ color: "#D4AF37", fontSize: "11px", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase" }}>
              ✦ Cari Profesional
            </span>
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(34px, 5vw, 56px)",
                fontWeight: 400,
                color: "#fff",
                marginTop: "10px",
                lineHeight: 1.15,
              }}
            >
              Temukan{" "}
              <span style={{ color: "#D4AF37", fontStyle: "italic" }}>Profesional</span>{" "}
              Terbaik
            </h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "15px", marginTop: "12px" }}>
              Filter berdasarkan kategori, lokasi, harga, dan rating
            </p>
          </div>

          {/* Main Search Bar */}
          <div className="max-w-2xl mx-auto relative">
            <Search size={18} style={{ position: "absolute", left: "18px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)" }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama, spesialisasi, atau kota..."
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(212,175,55,0.3)",
                color: "#fff",
                padding: "16px 50px",
                borderRadius: "2px",
                width: "100%",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "14px",
                outline: "none",
              }}
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.35)", background: "none", border: "none", cursor: "pointer" }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Quick category pills */}
          <div className="flex flex-wrap gap-2 justify-center mt-5">
            {(["Chef", "Musisi", "Bartender"] as Category[]).map((cat) => {
              const Icon = CATEGORY_ICONS[cat];
              const color = CATEGORY_COLORS[cat];
              const active = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "7px 16px",
                    borderRadius: "999px",
                    border: active ? `1.5px solid ${color}` : "1px solid rgba(255,255,255,0.12)",
                    background: active ? `${color}16` : "rgba(255,255,255,0.04)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  <Icon size={13} style={{ color: active ? color : "rgba(255,255,255,0.45)" }} />
                  <span style={{ color: active ? color : "rgba(255,255,255,0.6)", fontSize: "12px", fontWeight: active ? 700 : 400 }}>
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="flex gap-8">
          {/* ── Sidebar Filter (desktop) ── */}
          <aside
            className="hidden lg:block flex-shrink-0"
            style={{ width: "280px" }}
          >
            <div
              className="sticky top-28 p-6 rounded-sm"
              style={{ background: "#0d0d0d", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal size={15} style={{ color: "#D4AF37" }} />
                  <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>Filter</span>
                  {activeFilterCount > 0 && (
                    <span
                      style={{
                        background: "#D4AF37",
                        color: "#0a0a0a",
                        fontSize: "10px",
                        fontWeight: 800,
                        width: "18px",
                        height: "18px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {activeFilterCount}
                    </span>
                  )}
                </div>
              </div>
              <FilterPanel />
            </div>
          </aside>

          {/* ── Main Results ── */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                {/* Mobile filter button */}
                <button
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden flex items-center gap-2 px-3 py-2 rounded-sm"
                  style={{
                    border: "1px solid rgba(212,175,55,0.3)",
                    background: "rgba(212,175,55,0.08)",
                    color: "#D4AF37",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                >
                  <Filter size={13} />
                  Filter
                  {activeFilterCount > 0 && (
                    <span
                      style={{
                        background: "#D4AF37",
                        color: "#0a0a0a",
                        fontSize: "9px",
                        fontWeight: 800,
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px" }}>
                  <span style={{ color: "#D4AF37", fontWeight: 700 }}>{results.length}</span> profesional ditemukan
                  {resolvedLocation && (
                    <span style={{ color: "rgba(255,255,255,0.35)" }}> di sekitar {resolvedLocation.label}</span>
                  )}
                </span>
              </div>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px" }}>Urutkan:</span>
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortValue)}
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#fff",
                      padding: "8px 32px 8px 12px",
                      borderRadius: "2px",
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "12px",
                      cursor: "pointer",
                      outline: "none",
                      appearance: "none",
                    }}
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={12} style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", color: "rgba(255,255,255,0.4)", pointerEvents: "none" }} />
                </div>
              </div>
            </div>

            {/* Active filter chips */}
            {(selectedCategories.length > 0 || resolvedLocation || priceMin > 0 || priceMax < 20000000 || minRating > 0 || onlyAvailable) && (
              <div className="flex flex-wrap gap-2 mb-5">
                {selectedCategories.map((cat) => (
                  <span
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: `${CATEGORY_COLORS[cat]}15`,
                      border: `1px solid ${CATEGORY_COLORS[cat]}40`,
                      color: CATEGORY_COLORS[cat],
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    {cat} <X size={10} />
                  </span>
                ))}
                {resolvedLocation && (
                  <span
                    onClick={clearLocation}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "rgba(212,175,55,0.1)",
                      border: "1px solid rgba(212,175,55,0.3)",
                      color: "#D4AF37",
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    <MapPin size={10} /> {resolvedLocation.label} ({maxDistance}km) <X size={10} />
                  </span>
                )}
                {(priceMin > 0 || priceMax < 20000000) && (
                  <span
                    onClick={() => { setPriceMin(0); setPriceMax(20000000); }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "rgba(255,255,255,0.7)",
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    {formatPrice(priceMin)} – {formatPrice(priceMax)} <X size={10} />
                  </span>
                )}
                {minRating > 0 && (
                  <span
                    onClick={() => setMinRating(0)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "rgba(212,175,55,0.1)",
                      border: "1px solid rgba(212,175,55,0.25)",
                      color: "#D4AF37",
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    ★ {minRating}+ <X size={10} />
                  </span>
                )}
                {onlyAvailable && (
                  <span
                    onClick={() => setOnlyAvailable(false)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "rgba(74,222,128,0.08)",
                      border: "1px solid rgba(74,222,128,0.3)",
                      color: "#4ade80",
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    Tersedia <X size={10} />
                  </span>
                )}
              </div>
            )}

            {/* Results Grid */}
            {results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {results.map(({ pro, dist }) => (
                  <ProfessionalCard key={pro.id} pro={pro} distance={dist} />
                ))}
              </div>
            ) : (
              <div
                className="py-20 text-center rounded-sm"
                style={{ border: "1px solid rgba(255,255,255,0.06)", background: "#0d0d0d" }}
              >
                <Search size={36} style={{ color: "rgba(255,255,255,0.15)", margin: "0 auto 16px" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", color: "rgba(255,255,255,0.5)", fontWeight: 400 }}>
                  Tidak ada hasil ditemukan
                </h3>
                <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "14px", marginTop: "8px" }}>
                  Coba ubah filter atau kata kunci pencarian Anda.
                </p>
                <button
                  onClick={resetFilters}
                  style={{
                    marginTop: "20px",
                    background: "rgba(212,175,55,0.12)",
                    border: "1px solid rgba(212,175,55,0.3)",
                    color: "#D4AF37",
                    padding: "10px 24px",
                    borderRadius: "2px",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  Reset Semua Filter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={() => setMobileFilterOpen(false)}
          />
          <div
            className="absolute right-0 top-0 bottom-0 overflow-y-auto p-6"
            style={{ width: "min(340px, 100vw)", background: "#0d0d0d", borderLeft: "1px solid rgba(212,175,55,0.2)" }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={16} style={{ color: "#D4AF37" }} />
                <span style={{ color: "#fff", fontSize: "16px", fontWeight: 600 }}>Filter</span>
              </div>
              <button
                onClick={() => setMobileFilterOpen(false)}
                style={{ color: "rgba(255,255,255,0.5)", background: "none", border: "none", cursor: "pointer" }}
              >
                <X size={20} />
              </button>
            </div>
            <FilterPanel />
            <button
              onClick={() => setMobileFilterOpen(false)}
              style={{
                marginTop: "20px",
                width: "100%",
                background: "linear-gradient(135deg, #D4AF37, #C09B2A)",
                color: "#0a0a0a",
                border: "none",
                padding: "14px",
                borderRadius: "2px",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Lihat {results.length} Hasil
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
