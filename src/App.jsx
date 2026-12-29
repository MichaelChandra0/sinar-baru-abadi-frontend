import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import ProtectedRoute from "./components/Proctectroute/protect";
import Adminpages from "./pages/Adminpages/AdminPages";
import AdminLogin from "./pages/Adminpages/AdminLogin";
import Beranda from "./pages/Dashboard Pages/beranda";
import Galeri from "./pages/Galeri Pages/galeri";
import Katalog from "./pages/katalog/katalog";
import TentangKami from "./pages/tentang kami/TentangKami";
import Kontak from "./pages/kontakpages/Kontak";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar/navbar";
import Footer from "./components/footer/footer";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      <ScrollToTop />
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/tentangkami" element={<TentangKami />} />
        <Route path="/galeri" element={<Galeri />} />
        <Route path="/kontak" element={<Kontak />} />
        <Route path="/katalog" element={<Katalog />} />
        <Route path="/login" element={<Navigate to="/admin/login" replace />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route index element={<Adminpages />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
