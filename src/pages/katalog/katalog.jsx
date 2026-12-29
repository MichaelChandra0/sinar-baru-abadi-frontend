import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./katalog.css";
import CatalogCard from "../../components/card/CatalogCard";

const API_URL = "https://backend-sinar-baru-abadi.onrender.com/api/products/";

const ArrowUpRight = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="7" y1="17" x2="17" y2="7"></line>
    <polyline points="7 7 17 7 17 17"></polyline>
  </svg>
);

const formatRupiah = (value) => {
  if (value === null || value === undefined || value === "") return "-";

  const text = String(value).trim();

  // Jika harga berupa rentang, contoh: "750000 - 1500000"
  if (text.includes("-")) {
    return text
      .split("-")
      .map((part) => {
        const digits = part.replace(/\D/g, "");
        return digits
          ? `Rp ${new Intl.NumberFormat("id-ID").format(Number(digits))}`
          : part.trim();
      })
      .join(" - ");
  }

  const digits = text.replace(/\D/g, "");
  if (!digits) return text;

  return `Rp ${new Intl.NumberFormat("id-ID").format(Number(digits))}`;
};

const Katalog = () => {
  const [activeCategory, setActiveCategory] = useState("Semua produk");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Server merespons dengan status ${response.status}`);
        }

        const payload = await response.json();
        const products = Array.isArray(payload)
          ? payload
          : payload.results || payload.data || [];
        setData(products);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          console.error("Gagal memuat katalog:", requestError);
          setError(
            "Katalog belum dapat dimuat. Periksa koneksi Anda lalu coba lagi.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    loadProducts();
    return () => controller.abort();
  }, [retryCount]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  const categoryTabs = [
    "Semua produk",
    ...Array.from(
      new Set(
        data
          .map((item) => item.category)
          .filter(Boolean)
          .map((category) => String(category).trim()),
      ),
    ),
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = data.filter((item) => {
    const matchCategory =
      activeCategory === "Semua produk" ||
      String(item.category || "").toLowerCase() ===
        activeCategory.toLowerCase();
    const searchableText =
      `${item.name || ""} ${item.category || ""} ${item.description || ""} ${item.estimated_price || ""}`.toLowerCase();
    return (
      matchCategory &&
      (!normalizedQuery || searchableText.includes(normalizedQuery))
    );
  });

  return (
    <main className="katalog-container">
      {/* ================= BREADCRUMB & HEADER ================= */}
      <section className="katalog-header-section">
        <nav className="breadcrumb">
          <Link to="/">Beranda</Link>
          <span>/</span>
          <span className="current">Katalog</span>
        </nav>

        <div className="katalog-header-grid">
          <div>
            <span className="eyebrow-text">PILIHAN ALUMINIUM & KACA</span>
            <h1 className="katalog-main-title">
              Solusi untuk setiap <br /> sudut ruang Anda.
            </h1>
          </div>

          <div className="katalog-header-right">
            <p className="katalog-header-desc">
              Temukan pilihan kusen, etalase, cermin, dan kitchen set. Setiap
              model dapat disesuaikan dengan ukuran dan kebutuhan ruang Anda.
            </p>
            <span className="katalog-header-note">
              Dibuat sesuai ukuran. Dipasang dengan presisi.
            </span>
          </div>
        </div>
      </section>

      {/* ================= FILTER, SEARCH & GRID PRODUK ================= */}
      <section className="katalog-showcase-section">
        {/* Baris Kontrol: Tab Kategori & Input Pencarian */}
        <div className="katalog-controls">
          <div className="katalog-tabs">
            {categoryTabs.map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeCategory === tab ? "active" : ""}`}
                onClick={() => setActiveCategory(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <form className="katalog-search-box" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Cari produk..."
              aria-label="Cari produk"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                if (e.target.value === "") setSearchQuery("");
              }}
            />
            <button type="submit">Cari</button>
          </form>
        </div>

        {/* Sub-bar info jumlah produk */}
        <div className="katalog-meta-bar">
          <span>
            Menampilkan {isLoading ? "..." : filteredProducts.length} pilihan
            produk
          </span>
          <span>Koleksi aluminium & kaca</span>
        </div>

        {/* LOOPING DATA CARD PRODUK DARI BACKEND */}
        {isLoading ? (
          <div className="catalog-loading" role="status">
            Memuat katalog...
          </div>
        ) : error ? (
          <div className="empty-state" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="empty-state-button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Coba lagi
            </button>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="catalog-grid">
            {filteredProducts.map((product) => (
              <CatalogCard
                key={product.id}
                product={{
                  ...product,
                  estimated_price: formatRupiah(product.estimated_price),
                }}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>Produk yang Anda cari tidak ditemukan.</p>
            {(searchQuery || activeCategory !== "Semua produk") && (
              <button
                type="button"
                className="empty-state-button"
                onClick={() => {
                  setActiveCategory("Semua produk");
                  setSearchInput("");
                  setSearchQuery("");
                }}
              >
                Tampilkan semua produk
              </button>
            )}
          </div>
        )}

        {/* Catatan Bawah Grid */}
        <div className="katalog-grid-footnote">
          Foto merupakan ilustrasi model. Detail material, warna, dan ukuran
          disesuaikan saat konsultasi.
        </div>
      </section>

      {/* ================= PANDUAN CUSTOM MODEL (3 LANGKAH) ================= */}
      <section className="custom-guide-section">
        <div className="guide-left">
          <h2 className="guide-title">
            Belum menemukan <br /> model yang pas?
          </h2>
          <p className="guide-desc">
            Ceritakan kebutuhan Anda. Kami bantu menentukan model dan
            spesifikasi yang sesuai.
          </p>
        </div>

        <div className="guide-right">
          <div className="guide-step">
            <span className="guide-num">01</span>
            <div>
              <h3>Siapkan perkiraan ukuran</h3>
              <p>
                Lebar, tinggi, dan foto area pemasangan membantu kami memahami
                kebutuhan Anda.
              </p>
            </div>
          </div>

          <div className="guide-step">
            <span className="guide-num">02</span>
            <div>
              <h3>Pilih model dan material</h3>
              <p>
                Diskusikan warna profil, jenis kaca, serta fungsi yang Anda
                inginkan.
              </p>
            </div>
          </div>

          <div className="guide-step">
            <span className="guide-num">03</span>
            <div>
              <h3>Dapatkan penawaran yang sesuai</h3>
              <p>
                Estimasi harga mengikuti ukuran, material, dan detail
                pengerjaan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA BANNER ================= */}
      <section id="konsultasi" className="cta-banner">
        <div className="cta-left">
          <span className="cta-tag">KONSULTASI GRATIS VIA WHATSAPP</span>
          <h2 className="cta-title">
            Dari pilihan Anda, <br /> menjadi bagian ruang Anda.
          </h2>
        </div>

        <div className="cta-right">
          <p className="cta-sub">
            Bicarakan model pilihan dan kebutuhan ruang Anda bersama tim kami.
          </p>
          <a
            href="https://wa.me/6281373717888"
            target="_blank"
            rel="noreferrer"
            className="btn-dark btn-cta-wide"
          >
            <span>Konsultasi Sekarang</span>
            <ArrowUpRight />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Katalog;
