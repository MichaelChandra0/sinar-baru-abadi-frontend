import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      {/* Bagian Kiri: Nama Brand */}
      <div className="footer-left">
        <a href="#beranda" className="footer-brand">
          Sinar Baru Abadi
        </a>
      </div>

      {/* Bagian Tengah: Akun Instagram */}
      <div className="footer-center">
        <a
          href="https://instagram.com/sinarbaruabadiplg"
          target="_blank"
          rel="noreferrer"
          className="footer-social"
        >
          @sinarbaruabadiplg
        </a>
      </div>

      {/* Bagian Kanan: Tagline */}
      <div className="footer-right">
        <span className="footer-tagline">
          Pemasangan rapi. Kualitas terjamin.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
