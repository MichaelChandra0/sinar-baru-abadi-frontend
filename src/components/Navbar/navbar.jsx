import React, { useState, useEffect, useRef } from "react";
import "./navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const controlNavbar = () => {
      if (menuOpen) return;

      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 90) {
        setShow(false);
      } else {
        setShow(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY, menuOpen]);

  // Tutup menu ketika user klik di luar box sidebar / tombol hamburger
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event) => {
      const clickedInsideMenu = menuRef.current?.contains(event.target);
      const clickedToggle = toggleRef.current?.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${show ? "navbar-show" : "navbar-hide"}`}>
      {/* Bagian Kiri: Logo / Brand */}
      <div className="navbar-brand">
        <NavLink to="/" onClick={closeMenu}>
          Sinar Baru Abadi
        </NavLink>
      </div>

      {/* Tombol Hamburger */}
      <button
        ref={toggleRef}
        type="button"
        className={`navbar-toggle ${menuOpen ? "open" : ""}`}
        aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      {/* Overlay gelap saat menu mobile terbuka */}
      {menuOpen && <div className="navbar-overlay" onClick={closeMenu} />}

      {/* Bagian Kanan: Menu Navigasi & Tombol CTA */}
      <div ref={menuRef} className={`navbar-right ${menuOpen ? "open" : ""}`}>
        <nav className="navbar-links">
          <NavLink to="/" end onClick={closeMenu}>
            Beranda
          </NavLink>
          <NavLink to="/tentangkami" onClick={closeMenu}>
            Tentang kami
          </NavLink>
          <NavLink to="/katalog" onClick={closeMenu}>
            Katalog
          </NavLink>
          <NavLink to="/galeri" onClick={closeMenu}>
            Galeri
          </NavLink>
        </nav>

        <a href="#konsultasi" className="navbar-btn" onClick={closeMenu}>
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
