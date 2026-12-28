import React, { useEffect, useState } from "react";
import "./TentangKami.css";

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

const TentangKami = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://3mhwz4sv-8000.asse.devtunnels.ms/api/about-us/")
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
    <main className="tentang-container">
      {/* ================= BREADCRUMB & HEADER ================= */}
      <section className="tentang-header-section">
        <nav className="breadcrumb">
          <a href="#beranda">Beranda</a>
          <span>/</span>
          <span className="current">Tentang kami</span>
        </nav>

        <div className="tentang-header-grid">
          <div>
            <span className="eyebrow-text">MENGENAL SINAR BARU ABADI</span>
            <h1 className="tentang-main-title">
              Material yang tepat. <br /> Kepercayaan yang terjaga.
            </h1>
          </div>

          <div className="tentang-header-right">
            <p className="tentang-header-desc">
              Kami membantu mewujudkan ruang yang nyaman melalui solusi
              aluminium dan kaca, dari pemilihan bahan hingga pemasangan yang
              rapi.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 01 / PROFIL TOKO ================= */}
      <section className="profil-section">
        <div className="profil-img-column">
          <div className="profil-img-box">
            {/* Ganti src dengan foto proyek bangunan Anda */}
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80"
              alt="Ilustrasi model jendela aluminium"
            />
          </div>
          <span className="profil-img-caption">
            Ilustrasi model jendela aluminium. Detail menyesuaikan kebutuhan.
          </span>
        </div>

        <div className="profil-content-column">
          <div>
            <span className="section-tag">01 / PROFIL TOKO</span>
            <h2 className="profil-title">
              Mengenal kebutuhan Anda, <br /> merawat setiap detail.
            </h2>

            <p className="profil-desc">
              Sinar Baru Abadi adalah penyedia layanan aluminium dan kaca untuk
              hunian maupun tempat usaha. Kami melayani pembuatan dan pemasangan
              kusen, pintu, jendela, etalase, cermin, hingga kitchen set
              aluminium.
            </p>
            <p className="profil-desc">
              Bagi kami, hasil yang baik dimulai dari percakapan yang terbuka.
              Kami mendengarkan kebutuhan Anda, membantu memilih material sesuai
              fungsi dan anggaran, lalu mengerjakannya dengan teliti.
            </p>
          </div>

          <div className="profil-footnote">
            Dibuat sesuai ukuran. Dipasang dengan presisi.
          </div>
        </div>
      </section>

      {/* ================= 02 / NILAI YANG KAMI PEGANG ================= */}
      <section className="values-section">
        <span className="section-tag">02 / NILAI YANG KAMI PEGANG</span>

        <div className="values-grid">
          <div className="value-item">
            <span className="value-num">01</span>
            <h3 className="value-title">Mendengarkan lebih dulu</h3>
            <p className="value-desc">
              Setiap ruang punya kebutuhan berbeda. Kami berdiskusi untuk
              menemukan solusi yang sesuai, bukan sekadar menawarkan produk.
            </p>
          </div>

          <div className="value-item">
            <span className="value-num">02</span>
            <h3 className="value-title">Terbuka dalam spesifikasi</h3>
            <p className="value-desc">
              Pilihan profil, jenis kaca, dan detail pengerjaan dibicarakan
              sejak awal agar Anda memahami apa yang dipilih.
            </p>
          </div>

          <div className="value-item">
            <span className="value-num">03</span>
            <h3 className="value-title">Teliti sampai selesai</h3>
            <p className="value-desc">
              Dari pengukuran hingga pemeriksaan akhir, kerapian dan fungsi
              menjadi perhatian di setiap tahap pengerjaan.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 03 / KOMITMEN MUTU MATERIAL (DARK SECTION) ================= */}
      <section className="quality-section">
        <div className="quality-left">
          <div>
            <span className="section-tag dark-tag">
              03 / KOMITMEN MUTU MATERIAL
            </span>
            <h2 className="quality-title">
              Mutu bukan sekadar <br /> tampilan luar.
            </h2>
            <p className="quality-desc">
              Bahan yang tepat, pengerjaan yang teliti, dan pemeriksaan fungsi
              adalah bagian dari komitmen kami untuk hasil yang dapat Anda
              andalkan.
            </p>
          </div>

          <div className="quality-footnote">
            <p>Spesifikasi disepakati sebelum pengerjaan.</p>
            <p>Pilihan material mengikuti kebutuhan proyek Anda.</p>
          </div>
        </div>

        <div className="quality-right">
          <div className="quality-item">
            <span className="quality-num">01</span>
            <div className="quality-item-content">
              <h3>Aluminium sesuai kebutuhan</h3>
              <p>
                Profil dipilih dengan mempertimbangkan ukuran bukaan, fungsi,
                dan kebutuhan konstruksi.
              </p>
            </div>
          </div>

          <div className="quality-item">
            <span className="quality-num">02</span>
            <div className="quality-item-content">
              <h3>Kaca sesuai fungsi ruang</h3>
              <p>
                Jenis dan ketebalan kaca didiskusikan dengan memperhatikan
                penggunaan dan keamanan.
              </p>
            </div>
          </div>

          <div className="quality-item">
            <span className="quality-num">03</span>
            <div className="quality-item-content">
              <h3>Detail sambungan yang rapi</h3>
              <p>
                Potongan, sambungan, dan pemasangan diperhatikan agar hasil
                akhir presisi dan nyaman digunakan.
              </p>
            </div>
          </div>

          <div className="quality-item">
            <span className="quality-num">04</span>
            <div className="quality-item-content">
              <h3>Pemeriksaan sebelum serah terima</h3>
              <p>
                Kami memeriksa kerapian, kelancaran bukaan, serta fungsi
                aksesori bersama hasil pemasangan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 04 / INFORMASI LAYANAN ================= */}
      <section className="info-layanan-section">
        <div className="info-left">
          <span className="section-tag">04 / INFORMASI LAYANAN</span>
          <h2 className="info-title">
            Lebih dekat dengan <br /> kebutuhan ruang Anda.
          </h2>
          <div className="info-subtext">
            <p>Untuk rumah, toko, maupun tempat usaha.</p>
            <p>Mulai dari satu kebutuhan hingga penataan ruang.</p>
          </div>
        </div>

        <div className="info-right">
          <div className="info-row">
            <span className="info-label">Layanan utama</span>
            <p className="info-value">
              Kusen, pintu & jendela aluminium, etalase, cermin, dan kitchen set
              aluminium.
            </p>
          </div>

          <div className="info-row">
            <span className="info-label">Pemesanan custom</span>
            <p className="info-value">
              Ukuran, model, dan pilihan material disesuaikan dengan kebutuhan
              serta anggaran Anda.
            </p>
          </div>

          <div className="info-row">
            <span className="info-label">Konsultasi awal</span>
            <p className="info-value">
              Ceritakan kebutuhan dan siapkan perkiraan ukuran atau foto area
              pemasangan melalui WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA BANNER ================= */}
      <section id="konsultasi" className="cta-banner">
        <div className="cta-left">
          <span className="cta-tag">KONSULTASI GRATIS VIA WHATSAPP</span>
          <h2 className="cta-title">
            Mari wujudkan ruang <br /> yang Anda bayangkan.
          </h2>
        </div>

        <div className="cta-right">
          <p className="cta-sub">
            Diskusikan kebutuhan dan pilihan material Anda bersama tim Sinar
            Baru Abadi.
          </p>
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

export default TentangKami;
