import { Routes, Route } from "react-router-dom";

import MainPages from "./pages/main pages/mainpages";
import ProtectedRoute from "./component/Proctectroute/protect";
import Adminpages from "./pages/Adminpages/AdminPages";
import Beranda from "./pages/Dashboard Pages/beranda";
import Galeri from "./pages/Galeri Pages/galeri";
import Katalog from "./pages/katalog/katalog";
import TentangKami from "./pages/tentang kami/TentangKami";
import Kontak from "./pages/kontakpages/Kontak";

function App() {
  return (
    <Routes>
      <Route element={<MainPages />}>
        <Route
          path="/"
          element={<Beranda/>}
        />
         <Route
          path="/galeri"
          element={<Galeri/>}
        />

        <Route
          path="/katalog"
          element={<Katalog/>}
        />

         <Route
          path="/tentangkami"
          element={<TentangKami/>}
        />

         <Route
          path="/kontak"
          element={<Kontak/>}
        />
      </Route>


      <Route element={< ProtectedRoute/>}>
        <Route
          path="/admin"
          element={< Adminpages/>}
        />
      </Route>
    </Routes>
  );
}

export default App;