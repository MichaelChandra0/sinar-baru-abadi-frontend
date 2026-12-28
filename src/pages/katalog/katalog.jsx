import React, { useState, useEffect } from "react";

import "./katalog.css";
import CatalogCard from "../../component/card/CatalogCard";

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

const Katalog = () => {
  const [activeCategory, setActiveCategory] = useState("Semua produk");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Tab filter kategori
  const categoryTabs = [
    "Semua produk",
    "Kusen aluminium",
    "Etalase & cermin",
    "Kitchen set",
  ];

  // CONTOH STRUKTUR DATA DARI BACKEND (Nanti tinggal ganti dengan state hasil fetch API)
  const catalogData = [
    {
      id: 1,
      imageUrl:
        "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=800&q=80",
      category: "KUSEN ALUMINIUM",
      filterGroup: "Kusen aluminium",
      title: "Jendela geser aluminium",
      description: "Bukaan praktis untuk cahaya dan udara yang lebih leluasa.",
      specPrimary: "Profil aluminium",
      specSecondary: "Kaca bening",
    },
    {
      id: 2,
      imageUrl:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      category: "KUSEN ALUMINIUM",
      filterGroup: "Kusen aluminium",
      title: "Pintu aluminium kaca",
      description: "Tampilan ringan dan modern untuk akses antar-ruang.",
      specPrimary: "Rangka aluminium",
      specSecondary: "Panel kaca",
    },
    {
      id: 3,
      imageUrl:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      category: "ETALASE & CERMIN",
      filterGroup: "Etalase & cermin",
      title: "Etalase kaca",
      description: "Pajangan lebih tertata, produk terlihat dari setiap sisi.",
      specPrimary: "Rangka aluminium",
      specSecondary: "Rak kaca",
    },
    {
      id: 4,
      imageUrl:
        "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=80",
      category: "ETALASE & CERMIN",
      filterGroup: "Etalase & cermin",
      title: "Cermin dinding custom",
      description: "Sentuhan sederhana yang membuat ruang terasa lapang.",
      specPrimary: "Ukuran custom",
      specSecondary: "Pilihan bingkai",
    },
    {
      id: 5,
      imageUrl:
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
      category: "KITCHEN SET",
      filterGroup: "Kitchen set",
      title: "Kitchen set aluminium",
      description: "Kabinet rapi dan mudah dirawat untuk dapur sehari-hari.",
      specPrimary: "Kabinet aluminium",
      specSecondary: "Desain custom",
    },
    {
      id: 6,
      imageUrl:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      category: "KUSEN ALUMINIUM",
      filterGroup: "Kusen aluminium",
      title: "Partisi aluminium kaca",
      description: "Bagi fungsi ruang tanpa mengurangi kesan terbuka.",
      specPrimary: "Rangka aluminium",
      specSecondary: "Panel kaca",
    },
  ];

  // Filter berdasarkan tab & kata kunci pencarian
  const filteredProducts = catalogData.filter((item) => {
    const matchCategory =
      activeCategory === "Semua produk" || item.filterGroup === activeCategory;
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  const [data, setData] = useState([]);
  useEffect(() => {
    fetch("https://3mhwz4sv-8000.asse.devtunnels.ms/api/products/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil data");
        }
        return response.json();
      })

      .then((data) => {
        setData(data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  }, []);

  useEffect(() => {
    console.log(data);
  }, [data]);

  return (
    <main className="katalog-container">
      {/* ================= BREADCRUMB & HEADER ================= */}
      <section className="katalog-header-section">
        <nav className="breadcrumb">
          <a href="#beranda">Beranda</a>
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
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                if (e.target.value === "") setSearchQuery("");
              }}
            />
            <button type="submit">Cari</button>
          </form>
        </div>

        {/* Sub-barInfo Jumlah Produk */}
        <div className="katalog-meta-bar">
          <span>Menampilkan {filteredProducts.length} pilihan produk</span>
          <span>Koleksi aluminium & kaca</span>
        </div>

        {/* LOOPING DATA CARD PRODUK DARI BACKEND */}
        {data.length > 0 ? (
          <div className="catalog-grid">
            {data.map((product) => (
              <CatalogCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>Produk yang Anda cari tidak ditemukan.</p>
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
            href="https://wa.me/089624889157"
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
