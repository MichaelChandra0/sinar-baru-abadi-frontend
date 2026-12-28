import React from 'react';
import './Navbar.css';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="navbar">
      {/* Bagian Kiri: Logo / Brand */}
      <div className="navbar-brand">
        <NavLink to="/">Sinar Baru Abadi</NavLink>
      </div>

      {/* Bagian Kanan: Menu Navigasi & Tombol CTA */}
      <div className="navbar-right">
        <nav className="navbar-links">
          {/* Tambahkan prop 'end' pada Beranda agar tidak ikut aktif saat di halaman lain */}
          <NavLink to="/" end>Beranda</NavLink>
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
