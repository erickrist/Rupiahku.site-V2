import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Layouts
import Header from "./layouts/Header";
import Sidebar from "./layouts/Sidebar";
import Footer from "./layouts/Footer";

// Komponen
import ProtectedRoute from "./components/ProtectedRoute";
import PageLoader from "./components/PageLoader";

// Halaman Publik
import LandingPage from "./pages/public/LandingPage";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";
import LearningPage from "./pages/public/LearningPage";
import Quiz from "./pages/public/Quiz";
import Profile from "./pages/public/Profile";
import Galeri from "./pages/public/Galeri";
import Materi from "./pages/public/Materi";
import Karaketeristik from "./pages/public/Karateristik"; 
import KualiatasUang from "./pages/public/KualitasUangRupiah";
import MerawatUang from "./pages/public/MerawatUang";
import PengamananUang from "./pages/public/PengamananUang";
import SimbolKedaulatan from "./pages/public/SimbolKedaulatan";
import AlatPembayaran from "./pages/public/AlatPembayaran";
import IdentitasBangsa from "./pages/public/IndentitasBangsa"; 
import SatuMataUang from "./pages/public/SatuMataUang";
import FungsiUang from "./pages/public/FungsiUang";
import PeranRupiah from "./pages/public/PeranRupiah";
import Inflasi from "./pages/public/Inflasi";
import VideoPembelajaran from "./pages/public/VideoPembelajaran";
import AdminQuiz from "./pages/teacher/AdminQuiz";
import Games from "./pages/public/Games";
import Sumber from "./pages/public/Tentang";
import DetailJawaban from "./pages/public/DetailJawaban";

// --- KOMPONEN WRAPPER AGAR LOADER BEKERJA ---
function AppContent() {
  const location = useLocation();

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white dark:from-[#051329] dark:to-[#051329] min-h-screen transition-colors duration-500">
      {/* KUNCI ANTI-BOCOR: Kita beri key={location.pathname} agar PageLoader 
         me-refresh dirinya sendiri setiap kali pindah halaman 
      */}
      <PageLoader key={location.pathname} />
      
      <Header />
      <Sidebar />
      <main className="relative z-10">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route
            path="/guru"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminQuiz />
              </ProtectedRoute>
            }
          />
          <Route path="/detail/:identitasId/:subQuiz" element={<DetailJawaban />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/materi" element={<Materi />} />
          <Route path="/materi/karakteristik" element={<Karaketeristik />} />
          <Route path="/materi/KualitasUang" element={<KualiatasUang />} />
          <Route path="/materi/merawatUang" element={<MerawatUang />} />
          <Route path="/materi/pengamananUang" element={<PengamananUang />} />
          <Route path="/materi/simbolkedaulatan" element={<SimbolKedaulatan />} />
          <Route path="/materi/alatpembayaran" element={<AlatPembayaran />} />
          <Route path="/materi/identitasbangsa" element={<IdentitasBangsa />} />
          <Route path="/materi/satumatauang" element={<SatuMataUang />} />
          <Route path="/materi/fungsiuang" element={<FungsiUang />} />
          <Route path="/materi/peranrupiah" element={<PeranRupiah />} />
          <Route path="/materi/inflasi" element={<Inflasi />} />
          <Route path="/materi/videopembelajaran" element={<VideoPembelajaran />} />
          <Route path="/guru/quiz" element={<AdminQuiz />} />
          <Route path="/games" element={<Games />} />
          <Route path="/sumber" element={<Sumber />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;