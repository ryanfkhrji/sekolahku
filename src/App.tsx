import { Routes, Route } from "react-router-dom";
import BerandaPage from "./pages/BerandaPage";
import Navbar from "@/components/layouts/navbar";
import ProfilPage from "./pages/ProfilPage";
import Footer from "./components/layouts/footer";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
      {/* Navbar */}
      <Navbar />
      <Routes>
        <Route path="/" element={<BerandaPage />} />
        <Route path="/profil/:kategori/:subhalaman" element={<ProfilPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
