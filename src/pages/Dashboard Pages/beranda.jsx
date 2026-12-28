import React, { useState } from "react";
import "./Beranda.css";

// Ikon Panah Diagonal (↗)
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

// Ikon Panah Bawah (↓)
const ArrowDown = () => (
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
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <polyline points="19 12 12 19 5 12"></polyline>
  </svg>
);

const Beranda = () => {
  // State untuk FAQ Accordion (item pertama terbuka secara default sesuai gambar)
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqList = [
    {
      question: "Bagaimana alur konsultasi awalnya?",
      answer:
        "Kami akan mendiskusikan kebutuhan bangunan Anda, mulai dari perkiraan ukuran, pilihan model, hingga estimasi anggaran. Ini adalah tahap awal agar kami bisa memberikan saran bahan yang paling tepat.",
    },
    {
      question: "Apakah bisa pesan ukuran bervariasi?",
      answer:
        "Tentu saja. Semua produk kusen aluminium, etalase kaca, maupun kitchen set kami dibuat secara custom menyesuaikan ukuran presisi di lokasi Anda.",
    },
    {
      question: "Bagaimana cara memulai pemesanan?",
      answer:
        "Anda dapat menghubungi tim kami melalui tombol Konsultasi Sekarang via WhatsApp untuk menjadwalkan survei lokasi dan pengukuran gratis.",
    },
  ];

  return (
    <main className="beranda-container">
      {/* ================= HERO SECTION ================= */}
      <section className="hero-section">
        <div className="hero-left">
          <span className="eyebrow-text">
            JASA PASANG ALUMINIUM & KACA PROFESSIONAL
          </span>
          <h1 className="hero-title">
            Penyedia Layanan Pemasangan <br /> Aluminium & Kaca
          </h1>
          <p className="hero-desc">
            Pemasangan presisi untuk tempat tinggal dan usaha Anda. Kami
            membantu Anda memilih spesifikasi yang tepat, bekerja sesuai jadwal,
            dan memberikan jaminan kualitas di setiap sudut.
          </p>

          <div className="hero-actions">
            <a href="#konsultasi" className="btn-dark">
              <span>Konsultasi Sekarang</span>
              <ArrowUpRight />
            </a>
            <a href="#layanan" className="btn-link">
              <span>Telusuri Toko Kami</span>
              <ArrowDown />
            </a>
          </div>

          <p className="hero-footnote">
            Solusi aluminium modern. Rapi, kuat, dan bergaransi.
          </p>
        </div>

        <div className="hero-right">
          {/* Ganti src dengan path file logo Anda, misal: /assets/logo-sba.jpg */}
          <div className="hero-logo-box">
            <img
              src="https://via.placeholder.com/420x420/e6e2d8/1a2b3c?text=LOGO+SINAR+BARU+ABADI"
              alt="Sinar Baru Abadi Spesialis Aluminium & Kaca"
            />
          </div>
        </div>
      </section>

      {/* ================= TRUST BAR ================= */}
      <section className="trust-bar">
        <span className="trust-brand">Sinar Baru Abadi</span>
        <div className="trust-items">
          <span>Pemasangan Presisi</span>
          <span>Konsultasi Gratis</span>
          <span>Gratis Servis dan Pemeliharaan</span>
        </div>
      </section>

      {/* ================= 01 / RINGKASAN LAYANAN ================= */}
      <section id="layanan" className="section-wrapper">
        <div className="section-header-split">
          <div>
            <span className="section-tag">01 / Ringkasan Layanan</span>
            <h2 className="section-title">Ringkasan Layanan</h2>
          </div>
          <p className="section-side-desc">
            Solusi aluminium dan kaca yang tepat, di setiap tahap pembangunan
            Anda.
          </p>
        </div>

        <div className="services-grid">
          {/* Card 01 */}
          <div className="service-card">
            <div className="card-top">
              <span className="card-num">01</span>
              <ArrowUpRight />
            </div>
            <h3 className="card-title">Kusen Aluminium</h3>
            <p className="card-subtitle">Kokoh, presisi, dan anti rayap.</p>
            <p className="card-desc">
              Wujudkan rangka pintu dan jendela yang tahan segala cuaca. Kami
              memastikan ukuran yang presisi serta pemasangan rapi untuk hunian
              maupun tempat usaha Anda.
            </p>
            <div className="card-footer">Fabrikasi & Pemasangan</div>
          </div>

          {/* Card 02 */}
          <div className="service-card">
            <div className="card-top">
              <span className="card-num">02</span>
              <ArrowUpRight />
            </div>
            <h3 className="card-title">Etalase Kaca & Cermin</h3>
            <p className="card-subtitle">
              Tampilan jernih, elegan, dan fungsional.
            </p>
            <p className="card-desc">
              Mulai dari rak pajang toko hingga cermin dinding dekoratif. Kami
              menggunakan material kaca berkualitas dengan bingkai aluminium
              kokoh untuk hasil akhir yang aman dan menawan.
            </p>
            <div className="card-footer">Desain Custom & Perakitan</div>
          </div>

          {/* Card 03 */}
          <div className="service-card">
            <div className="card-top">
              <span className="card-num">03</span>
              <ArrowUpRight />
            </div>
            <h3 className="card-title">Kitchen Set</h3>
            <p className="card-subtitle">
              Dapur modern yang rapi dan higienis.
            </p>
            <p className="card-desc">
              Wujudkan dapur impian yang bebas dari masalah lapuk, lembap,
              maupun rayap. Kami merancang dan memasang kabinet dapur aluminium
              yang kokoh dengan desain modern sesuai ukuran ruangan Anda.
            </p>
            <div className="card-footer">Konsultasi Desain & Instalasi</div>
          </div>
        </div>
      </section>

      {/* ================= 02 / TAHAPAN PENGERJAAN (DARK SECTION) ================= */}
      <section className="process-section">
        <div className="process-left">
          <div>
            <span className="section-tag dark-tag">
              02 / Tahapan Pengerjaan
            </span>
            <h2 className="process-title">
              Proses yang jelas. <br /> Hasil yang presisi.
            </h2>
            <p className="process-desc">
              Tanpa proses yang rumit. Mulai dari pengukuran yang akurat,
              pemilihan bahan yang tepat, hingga pemasangan rapi untuk setiap
              proyek Anda.
            </p>
          </div>
          <p className="process-footnote">
            Teliti dalam ukuran. Rapi dalam pemasangan.
          </p>
        </div>

        <div className="process-right">
          <div className="process-step">
            <span className="step-num">01</span>
            <div className="step-content">
              <h3>Pertama, survei & ukur.</h3>
              <p>
                Kami mendengarkan kebutuhan desain Anda dan melakukan pengukuran
                langsung ke lokasi agar tidak ada ukuran yang meleset.
              </p>
            </div>
          </div>

          <div className="process-step">
            <span className="step-num">02</span>
            <div className="step-content">
              <h3>Kedua, pilih bahan & rakit.</h3>
              <p>
                Kami membantu untuk memilih jenis profil aluminium atau kaca
                terbaik sesuai kebutuhan, lalu merakitnya secara presisi.
              </p>
            </div>
          </div>

          <div className="process-step">
            <span className="step-num">03</span>
            <div className="step-content">
              <h3>Ketiga, pasang & serah terima.</h3>
              <p>
                Tim teknisi kami memasang setiap bagian dengan rapi di lokasi,
                memastikan seluruh fungsi berjalan lancar sebelum serah terima.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03 / KEUNGGULAN TOKO ================= */}
      <section className="section-wrapper advantage-section">
        <div className="advantage-left">
          <span className="section-tag">03 / Keunggulan Toko</span>
          <h2 className="section-title">
            Berpengalaman, ramah, dan terpercaya.
          </h2>
        </div>

        <div className="advantage-right">
          <h3 className="advantage-heading">
            Setiap bangunan punya karakter unik. Solusi aluminiumnya pun harus
            demikian.
          </h3>
          <p className="advantage-desc">
            Di Sinar Baru Abadi, kami memadukan material berkualitas dengan
            pengerjaan yang teliti. Kami berdiskusi langsung dengan Anda untuk
            memahami detail ukuran, menyarankan bahan terbaik sesuai anggaran,
            dan memastikan hasil pemasangan yang rapi.
          </p>
        </div>
      </section>

      {/* ================= 04 / HUBUNGI KAMI (FAQ) ================= */}
      <section className="section-wrapper faq-section">
        <div className="faq-left">
          <span className="section-tag">04 / Hubungi Kami</span>
          <h2 className="section-title">Sebelum kita mulai.</h2>
          <p className="faq-subtitle">Jawaban singkat untuk pertanyaan Anda.</p>
        </div>

        <div className="faq-right">
          {faqList.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <div key={index} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <p className="faq-answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= BOTTOM CTA BANNER ================= */}
      <section id="konsultasi" className="cta-banner">
        <div className="cta-left">
          <span className="cta-tag">Konsultasi Gratis via WhatsApp</span>
          <h2 className="cta-title">
            Mulai konsultasi secara gratis <br /> bersama kami!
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

export default Beranda;
