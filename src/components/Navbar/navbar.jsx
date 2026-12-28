import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      // Sembunyikan jika scroll ke bawah & sudah melewati tinggi navbar (90px)
      if (currentScrollY > lastScrollY && currentScrollY > 90) {
        setShow(false);
      } else {
        // Munculkan kembali jika scroll ke atas
        setShow(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  return (
    <header className={`navbar ${show ? "navbar-show" : "navbar-hide"}`}>
      {/* Bagian Kiri: Logo / Brand */}
      <div className="navbar-brand">
        <NavLink to="/">Sinar Baru Abadi</NavLink>
      </div>

      {/* Bagian Kanan: Menu Navigasi & Tombol CTA */}
      <div className="navbar-right">
        <nav className="navbar-links">
          {/* Tambahkan prop 'end' pada Beranda agar tidak ikut aktif saat di halaman lain */}
          <NavLink to="/" end>
            Beranda
          </NavLink>
          <NavLink to="/tentangkami">Tentang kami</NavLink>
          <NavLink to="/katalog">Katalog</NavLink>
          <NavLink to="/galeri">Galeri</NavLink>
        </nav>

        <a href="#konsultasi" className="navbar-btn">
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
          >
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </a>
      </div>
    </header>
  );
};

export default Navbar;
