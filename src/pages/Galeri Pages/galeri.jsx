import React, { useEffect, useState } from "react";

import "./galeri.css";
import GalleryCard from "../../component/galleryCard.jsx/gallerycard";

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

const Galeri = () => {
  const [activeFilter, setActiveFilter] = useState("Semua");

  // Daftar tab filter kategori
  const filterTabs = [
    "Semua",
    "Kusen Aluminium",
    "Etalase & Cermin",
    "Kitchen Set",
  ];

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

  // CONTOH STRUKTUR DATA DARI BACKEND (Nanti tinggal ganti dengan state hasil fetch/axios dari API)
  const galleryData = [
    {
      id: 1,
      imageUrl:
        "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
      category: "KITCHEN SET",
      filterGroup: "Kitchen Set",
      title: "Dapur tertata, aktivitas lebih nyaman.",
      description:
        "Kitchen set dengan desain modern yang memaksimalkan ruang penyimpanan serta memberikan tampilan dapur yang lebih rapi.",
      projectType: "Proyek Hunian",
      subCategory: "Kitchen Set",
    },
    {
      id: 2,
      imageUrl:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
      category: "ETALASE",
      filterGroup: "Etalase & Cermin",
      title: "Tampilan produk lebih menarik.",
      description:
        "Etalase kaca dengan rangka aluminium yang memberikan tampilan bersih dan membantu produk terlihat lebih jelas.",
      projectType: "Proyek Komersial",
      subCategory: "Etalase Kaca",
    },
    {
      id: 3,
      imageUrl:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      category: "CERMIN",
      filterGroup: "Etalase & Cermin",
      title: "Sentuhan elegan untuk setiap ruang.",
      description:
        "Pemasangan cermin yang memberikan kesan luas dan menambah nilai estetika pada interior ruangan.",
      projectType: "Proyek Interior",
      subCategory: "Cermin Dekoratif",
    },
    {
      id: 4,
      imageUrl:
        "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=800&q=80",
      category: "KUSEN ALUMINIUM",
      filterGroup: "Kusen Aluminium",
      title: "Jendela modern, suasana lebih terbuka.",
      description:
        "Jendela aluminium dengan desain minimalis yang menghadirkan pencahayaan alami dan tampilan hunian lebih modern.",
      projectType: "Proyek Hunian",
      subCategory: "Kusen Aluminium",
    },
  ];

  // Logika filter berdasarkan tab yang dipilih
  const filteredGallery =
    activeFilter === "Semua"
      ? galleryData
      : galleryData.filter((item) => item.filterGroup === activeFilter);

  // Format angka 2 digit (misal: 4 -> "04")
  const formattedCount = String(filteredGallery.length).padStart(2, "0");

  return (
    <main className="galeri-container">
      {/* ================= BREADCRUMB & HEADER ================= */}
      <section className="galeri-header-section">
        <nav className="breadcrumb">
          <a href="#beranda">Beranda</a>
          <span>/</span>
          <span className="current">Galeri</span>
        </nav>

        <div className="galeri-header-grid">
          <div>
            <span className="eyebrow-text">GALERI & TESTIMONI</span>
            <h1 className="galeri-main-title">
              Hasil kerja kami. <br /> Cerita di setiap ruang.
            </h1>
          </div>

          <div className="galeri-header-right">
            <p className="galeri-header-desc">
              Jelajahi berbagai hasil pengerjaan aluminium dan kaca dari Toko
              Sinar Baru Abadi. Temukan inspirasi melalui dokumentasi proyek
              yang telah kami kerjakan.
            </p>
            <span className="galeri-header-note">
              Pratinjau konten: foto ilustrasi & contoh testimoni.
            </span>
          </div>
        </div>
      </section>

      {/* ================= PROYEK PILIHAN (FEATURED) ================= */}
      <section className="featured-project-section">
        <div className="featured-img-box">
          <img
            src="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=1000&q=80"
            alt="Proyek Pilihan Kusen Aluminium"
          />
        </div>

        <div className="featured-content">
          <span className="featured-tag">PROYEK PILIHAN / KUSEN ALUMINIUM</span>
          <h2 className="featured-title">
            Lebih terang, <br /> lebih nyaman.
          </h2>
          <p className="featured-desc">
            Penggunaan pintu geser aluminium menghadirkan bukaan yang luas,
            pencahayaan alami, dan tampilan hunian yang lebih modern.
          </p>

          <blockquote className="featured-quote">
            “Hasilnya rapi, pintu terasa ringan saat digeser. Ruang keluarga
            jadi jauh lebih terang.”
          </blockquote>

          <div className="featured-meta">
            <span>Pemilik hunian · Contoh testimoni</span>
            <a href="#detail-proyek" className="featured-link">
              <span>Lihat cerita pengerjaan</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      {/* ================= FILTER & GRID GALERI (LOOPING DATA BE) ================= */}
      <section className="gallery-showcase-section">
        <div className="gallery-filter-header">
          <div>
            <h2 className="showcase-title">
              Inspirasi dari setiap pengerjaan.
            </h2>
            <div className="filter-buttons">
              {data.map((tab) => (
                <button
                  key={tab}
                  className={`filter-btn ${activeFilter === tab ? "active" : ""}`}
                  onClick={() => setActiveFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <span className="post-counter">
            {formattedCount} POSTINGAN CONTOH
          </span>
        </div>

        {/* LOOPING DATA CARD DARI BACKEND */}
        <div className="gallery-grid">
          {data.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>

        {/* Footer catatan kecil di bawah grid */}
        <div className="gallery-grid-footer">
          <span>
            Menampilkan berbagai hasil pengerjaan Toko Sinar Baru Abadi.
          </span>
          <span>
            Temukan inspirasi untuk kebutuhan aluminium dan kaca Anda.
          </span>
        </div>
      </section>

      {/* ================= BOTTOM CTA BANNER ================= */}
      <section id="konsultasi" className="cta-banner">
        <div className="cta-left">
          <span className="cta-tag">Konsultasi Gratis via WhatsApp</span>
          <h2 className="cta-title">
            Terinspirasi? Wujudkan <br /> ruang Anda bersama kami.
          </h2>
        </div>

        <div className="cta-right">
          <span className="cta-sub">Mulai Konsultasi Gratis via WhatsApp</span>
          <a
            href="https://wa.me/6281234567890"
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

export default Galeri;
