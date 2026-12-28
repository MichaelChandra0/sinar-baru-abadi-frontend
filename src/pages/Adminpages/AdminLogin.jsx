import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  isAdminTokenValid,
  saveAdminToken,
} from "../../auth/adminAuth";
import "./AdminLogin.css";

const LOGIN_URL = "https://backend-sinar-baru-abadi.onrender.com/api/admin/login";

const AdminLogin = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAdminTokenValid()) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(LOGIN_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({ username, password }),
      });

      const responseText = await response.text();
      let payload;
      try {
        payload = responseText ? JSON.parse(responseText) : {};
      } catch {
        payload = {};
      }

      if (!response.ok) {
        const detail = Array.isArray(payload.detail)
          ? payload.detail.map((item) => item.msg).join(", ")
          : payload.detail;
        throw new Error(
          detail || `Login gagal. Server merespons dengan status ${response.status}.`
        );
      }

      if (!payload.access_token) {
        throw new Error("Server tidak mengembalikan token akses admin.");
      }

      saveAdminToken(payload.access_token);
      const destination = location.state?.from?.pathname;
      navigate(
        destination?.startsWith("/admin") && destination !== "/admin/login"
          ? destination
          : "/admin",
        { replace: true }
      );
    } catch (requestError) {
      console.error("Login admin gagal:", requestError);
      setErrorMessage(
        requestError.message ||
          "Tidak dapat menghubungi server. Periksa koneksi lalu coba lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="admin-login-page">
      <header className="admin-login-topbar">
        <Link to="/" className="admin-login-brand">
          Sinar Baru Abadi
        </Link>
        <span>AREA ADMIN</span>
      </header>

      <section className="admin-login-card" aria-labelledby="admin-login-title">
        <span className="admin-login-eyebrow">AKSES TERBATAS</span>
        <h1 id="admin-login-title">Masuk sebagai admin</h1>
        <p className="admin-login-description">
          Masukkan akun admin untuk mengelola konten situs.
        </p>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label htmlFor="admin-username">Username</label>
          <input
            id="admin-username"
            name="username"
            type="text"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          {errorMessage && (
            <p className="admin-login-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Memeriksa..." : "Masuk"}
          </button>
        </form>

        <Link to="/" className="admin-login-back">
          Kembali ke situs
        </Link>
      </section>
    </main>
  );
};

export default AdminLogin;
