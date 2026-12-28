import React from "react";
import "./kontak.css";

const Kontak = () => {
  return (
    <main className="kontak-container">
      {/* ================= 01 / KUNJUNGI WORKSHOP ================= */}
      <section className="workshop-section">
        <span className="section-tag">01 / KUNJUNGI WORKSHOP</span>
        <h1 className="workshop-main-title">Temukan kami di sini.</h1>

        <div className="workshop-grid">
          {/* Kolom Kiri: Peta & Alamat */}
          {/* Kolom Kiri: Peta & Alamat */}
          <div className="workshop-left">
            <div className="map-wrapper">
              <iframe
                title="Lokasi Workshop Sinar Baru Abadi"
                src="https://maps.google.com/maps?q=Jl.%20Sukatani%20I,%208%20Ilir,%20Kec.%20Ilir%20Timur%20II,%20Kota%20Palembang,%20Sumatera%20Selatan%2030961&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="alamat-row">
              <span className="alamat-label">Alamat Toko</span>
              <p className="alamat-value">
                Jl. Sukatani I, 8 Ilir, Kec. Ilir Timur II, Kota Palembang,
                Sumatera Selatan 30961
              </p>
            </div>

            <div className="alamat-footer">
              <p className="alamat-note">
                Lihat lokasi workshop kami melalui Google Maps untuk menemukan
                rute perjalanan.
              </p>
              <a
                href="https://maps.google.com/?q=Jl.+Sukatani+I,+8+Ilir,+Kec.+Ilir+Timur+II,+Kota+Palembang,+Sumatera+Selatan+30961"
                target="_blank"
                rel="noreferrer"
                className="maps-direct-link"
              >
                Buka di Google Maps ↗
              </a>
            </div>
          </div>

          {/* Kolom Kanan: Jam Operasional & Catatan Kunjungan */}
          <div className="workshop-right">
            <span className="section-tag">JAM OPERASIONAL</span>
            <h2 className="jam-title">Waktu berkunjung.</h2>

            <div className="jam-table">
              <div className="jam-row">
                <span className="jam-day">Senin–Jumat</span>
                <span className="jam-time">08.00–17.00 WIB</span>
              </div>
              <div className="jam-row">
                <span className="jam-day">Sabtu</span>
                <span className="jam-time">08.00–17.00 WIB</span>
              </div>
              <div className="jam-row">
                <span className="jam-day">Minggu</span>
                <span className="jam-time">Tutup</span>
              </div>
            </div>

            <div className="kunjungan-info">
              <h3>Kunjungan ke Toko</h3>
              <p>
                Kami siap membantu memenuhi kebutuhan aluminium dan kaca Anda.
                Silakan hubungi kami terlebih dahulu sebelum berkunjung ke toko.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 02 / KONTAK RESMI (DARK SECTION) ================= */}
      <section className="kontak-resmi-section">
        <div className="kontak-resmi-left">
          <div>
            <span className="section-tag dark-tag">02 / KONTAK RESMI</span>
            <h2 className="kontak-resmi-title">
              Percakapan pertama, <br /> langkah menuju ruang Anda.
            </h2>
            <p className="kontak-resmi-desc">
              Diskusikan kebutuhan aluminium dan kaca Anda bersama tim Sinar
              Baru Abadi. Kami siap membantu memberikan informasi dan solusi
              sesuai kebutuhan Anda.
            </p>
          </div>

          <div className="kontak-resmi-line"></div>
        </div>

        <div className="kontak-resmi-right">
          <a
            href="https://wa.me/6281373717888"
            target="_blank"
            rel="noreferrer"
            className="kontak-item-row"
          >
            <span className="kontak-label">WhatsApp</span>
            <span className="kontak-value">+62 813-7371-7888</span>
          </a>

          <a href="tel:+6281373717888" className="kontak-item-row">
            <span className="kontak-label">Telepon</span>
            <span className="kontak-value">+62 813-7371-7888</span>
          </a>

          <a
            href="https://instagram.com/sinarbaruabadiplg"
            target="_blank"
            rel="noreferrer"
            className="kontak-item-row"
          >
            <span className="kontak-label">Instagram</span>
            <span className="kontak-value">@sinarbaruabadiplg</span>
          </a>
        </div>
      </section>

      {/* ================= 03 / SEBELUM MENGHUBUNGI KAMI ================= */}
      <section className="persiapan-section">
        <div className="persiapan-left">
          <span className="section-tag">03 / SEBELUM MENGHUBUNGI KAMI</span>
          <h2 className="persiapan-title">Siapkan cerita ruang Anda.</h2>
          <p className="persiapan-desc">
            Sedikit informasi membantu kami memahami kebutuhan Anda agar
            konsultasi lebih terarah.
          </p>
        </div>

        <div className="persiapan-right">
          <div className="persiapan-row">
            <span className="persiapan-num">01</span>
            <h3 className="persiapan-step-title">Kebutuhan & model</h3>
            <p className="persiapan-step-desc">
              Kusen, etalase, cermin, atau kitchen set.
            </p>
          </div>

          <div className="persiapan-row">
            <span className="persiapan-num">02</span>
            <h3 className="persiapan-step-title">Ukuran & foto area</h3>
            <p className="persiapan-step-desc">
              Siapkan perkiraan ukuran dan foto lokasi pemasangan.
            </p>
          </div>

          <div className="persiapan-row">
            <span className="persiapan-num">03</span>
            <h3 className="persiapan-step-title">Lokasi pemasangan</h3>
            <p className="persiapan-step-desc">
              Sampaikan area proyek serta rencana pengerjaan.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Kontak;
