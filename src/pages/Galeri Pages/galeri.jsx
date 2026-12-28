import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./galeri.css";
import GalleryCard from "../../components/galleryCard.jsx/gallerycard";

const API_URL = "http://127.0.0.1:8000/api/testimonials/";
const FEATURED_IMAGE =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85";
const DEFAULT_CATEGORIES = [
  "Kusen Aluminium",
  "Etalase & Cermin",
  "Kitchen Set",
];
const DEMO_GALLERY = [
  {
    id: "demo-kitchen",
    image_url:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
    project_category: "Kitchen Set",
    title: "Dapur tertata, aktivitas lebih nyaman.",
    description:
      "Kitchen set dengan desain modern yang memaksimalkan ruang penyimpanan serta memberikan tampilan dapur yang lebih rapi.",
    location: "Proyek Hunian · Kitchen Set",
  },
  {
    id: "demo-display",
    image_url:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85",
    project_category: "Etalase & Cermin",
    title: "Tampilan produk lebih menarik.",
    description:
      "Etalase kaca dengan rangka aluminium yang memberikan tampilan bersih dan membantu produk terlihat lebih jelas.",
    location: "Proyek Komersial · Etalase Kaca",
  },
  {
    id: "demo-mirror",
    image_url:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85",
    project_category: "Etalase & Cermin",
    title: "Sentuhan elegan untuk setiap ruang.",
    description:
      "Pemasangan cermin yang memberikan kesan luas dan menambah nilai estetika pada interior ruangan.",
    location: "Proyek Interior · Cermin Dekoratif",
  },
  {
    id: "demo-window",
    image_url:
      "https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=900&q=85",
    project_category: "Kusen Aluminium",
    title: "Jendela modern, suasana lebih terbuka.",
    description:
      "Jendela aluminium dengan desain minimalis yang menghadirkan pencahayaan alami dan tampilan hunian lebih modern.",
    location: "Proyek Hunian · Kusen Aluminium",
  },
];

const Galeri = () => {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadTestimonials = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Server merespons dengan status ${response.status}`);
        }

        const payload = await response.json();
        const testimonials = Array.isArray(payload)
          ? payload
          : (payload.results ?? payload.data);

        if (!Array.isArray(testimonials)) {
          throw new Error("Format data testimoni tidak sesuai.");
        }

        setData(testimonials);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          console.error("Gagal memuat testimoni:", requestError);
          setError(
            "Testimoni belum dapat dimuat. Periksa koneksi Anda lalu coba lagi.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    loadTestimonials();
    return () => controller.abort();
  }, [retryCount]);

  const filterTabs = [
    "Semua",
    ...Array.from(
      new Set(
        data
          .map((item) => item.project_category)
          .filter(Boolean)
          .map((category) => String(category).trim()),
      ),
    ),
  ];
  DEFAULT_CATEGORIES.forEach((category) => {
    if (
      !filterTabs.some((tab) => tab.toLowerCase() === category.toLowerCase())
    ) {
      filterTabs.push(category);
    }
  });

  const filteredGallery =
    activeFilter === "Semua"
      ? data
      : data.filter(
          (item) =>
            String(item.project_category || "").toLowerCase() ===
            activeFilter.toLowerCase(),
        );
  const showingExamples = Boolean(error);
  const visibleGallery = showingExamples
    ? DEMO_GALLERY.filter(
        (item) =>
          activeFilter === "Semua" ||
          item.project_category.toLowerCase() === activeFilter.toLowerCase(),
      )
    : filteredGallery;
  const formattedCount = String(visibleGallery.length).padStart(2, "0");

  return (
    <main className="galeri-container">
      <section className="galeri-header-section">
        <nav className="breadcrumb">
          <Link to="/">Beranda</Link>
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

      <section className="featured-project-section">
        <div className="featured-img-box">
          <img
            src={FEATURED_IMAGE}
            alt="Tampilan proyek pilihan aluminium dan kaca"
            loading="lazy"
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
            <a href="#inspirasi" className="featured-link">
              <span>Lihat cerita pengerjaan</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section id="inspirasi" className="gallery-showcase-section">
        <div className="gallery-filter-header">
          <div>
            <h2 className="showcase-title">
              Inspirasi dari setiap pengerjaan.
            </h2>
            <div
              className="filter-buttons"
              aria-label="Filter kategori testimoni"
            >
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`filter-btn ${activeFilter === tab ? "active" : ""}`}
                  aria-pressed={activeFilter === tab}
                  onClick={() => setActiveFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <span className="post-counter">
            {formattedCount}{" "}
            {showingExamples ? "POSTINGAN CONTOH" : "TESTIMONI"}
          </span>
        </div>

        {isLoading ? (
          <div className="gallery-state" role="status">
            Memuat testimoni...
          </div>
        ) : (
          <>
            {error && (
              <div className="gallery-api-warning" role="alert">
                <span>{error} Menampilkan konten contoh sementara.</span>
                <button
                  type="button"
                  className="gallery-retry-button"
                  onClick={() => setRetryCount((count) => count + 1)}
                >
                  Coba lagi
                </button>
              </div>
            )}
            {visibleGallery.length === 0 ? (
              <div className="gallery-state">
                Belum ada testimoni untuk kategori ini.
              </div>
            ) : (
              <div className="gallery-grid">
                {visibleGallery.map((item) => (
                  <GalleryCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </>
        )}

        <div className="gallery-grid-footer">
          <span>
            Menampilkan berbagai hasil pengerjaan Toko Sinar Baru Abadi.
          </span>
          <span>
            Temukan inspirasi untuk kebutuhan aluminium dan kaca Anda.
          </span>
        </div>
      </section>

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
            href="https://wa.me/6289624889157"
            target="_blank"
            rel="noreferrer"
            className="btn-dark btn-cta-wide"
          >
            <span>Konsultasi Sekarang</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        </div>
      </section>

      <footer className="gallery-page-footer">
        <Link to="/" className="gallery-footer-brand">
          Sinar Baru Abadi
        </Link>
        <span>© 2026 Sinar Baru Abadi</span>
        <span>Pemasangan rapi. Kualitas terjamin.</span>
      </footer>
    </main>
  );
};

export default Galeri;
