import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Heart,
  BookOpen,
  Brain,
  BookImage,
  Gamepad,
  Earth,
  Menu,
  X,
  GraduationCap,
  HelpCircle,
  Sun,
  Moon
} from "lucide-react";
import Logo from "../asset/Rupiahku.png";
import TutorialModal from "../components/TutorialModal";
import RouletteApp from "../components/RouletteApp";

// Komponen Menu Navigasi Desktop
function NavLink({ href, children, icon }) {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <a
      href={href}
      className={`relative px-3 py-2 rounded-full transition-all flex items-center gap-2 font-medium group text-sm lg:text-base ${
        isActive 
          ? "text-blue-700 dark:text-blue-300 font-bold" 
          : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
      }`}
    >
      {icon}
      {children}
      {/* Garis bawah animasi bergaya BI Blue */}
      <div
        className={`absolute bottom-0 left-0 w-full h-1 bg-blue-500 rounded-full transform origin-left transition-all duration-300 ${
          isActive ? "scale-x-100" : "scale-x-0"
        } group-hover:scale-x-100`}
      />
      {isActive && (
        <div className="absolute -inset-1 bg-blue-50 dark:bg-blue-900/30 rounded-full -z-10" />
      )}
    </a>
  );
}

// Komponen Menu Navigasi HP yang sebelumnya hilang
function MobileNavLink({ href, children }) {
  const location = useLocation();
  const isActive = location.pathname === href;

  return (
    <a
      href={href}
      className={`relative block px-4 py-3 rounded-xl text-base font-medium transition-all ${
        isActive 
          ? "bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-bold" 
          : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5"
      }`}
    >
      {children}
    </a>
  );
}

function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const navigate = useNavigate();

  // === LOGIKA DARK MODE ===
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDarkMode(true);
    }
  };
  // ========================

  const goToAdmin = () => {
    setIsMenuOpen(false);
    navigate("/guru");
  };

  // Sembunyikan header di halaman tertentu
  if (
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/profile" ||
    location.pathname === "/quiz"
  ) {
    return null;
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full z-[60] top-0 left-0"
    >
      <nav className="bg-white/95 dark:bg-[#051329]/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-sm transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* BAGIAN KIRI: Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="/" className="flex items-center gap-2 no-underline group">
                <img src={Logo} alt="RupiahKu" className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                <span className="text-xl md:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-400 dark:to-indigo-300">
                  RupiahKu
                </span>
              </a>
            </div>

            {/* BAGIAN TENGAH: Navigasi Desktop */}
            <div className="hidden md:flex flex-1 justify-center items-center space-x-1 lg:space-x-2">
              <NavLink href="/" icon={<Heart className="w-4 h-4" />}>Beranda</NavLink>
              <NavLink href="/materi" icon={<BookOpen className="w-4 h-4" />}>Materi</NavLink>
              <NavLink href="/galeri" icon={<BookImage className="w-4 h-4" />}>Galeri</NavLink>
              <NavLink href="/quiz" icon={<Brain className="w-4 h-4" />}>Kuis</NavLink>
              <NavLink href="/games" icon={<Gamepad className="w-4 h-4" />}>Games</NavLink>
              <NavLink href="/sumber" icon={<Earth className="w-4 h-4" />}>Sumber</NavLink>
            </div>

            {/* BAGIAN KANAN: Tombol-tombol Aksi */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Tombol Dark Mode */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-yellow-400 hover:bg-slate-200 dark:hover:bg-white/20 transition-all flex-shrink-0"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Tombol Panduan */}
              <button
                onClick={() => setShowTutorial(true)}
                className="p-2 rounded-full bg-slate-100 dark:bg-white/10 text-blue-600 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-white/20 transition-all flex-shrink-0"
                title="Bantuan"
              >
                <HelpCircle className="w-5 h-5" />
              </button>
              
              {/* Tombol Login Role - Hanya Desktop */}
              <button
                onClick={goToAdmin}
                className="hidden md:flex bg-gradient-to-r from-blue-700 to-indigo-600 hover:from-blue-600 hover:to-indigo-500 text-white font-bold py-2 px-4 sm:px-5 rounded-full transition-all transform hover:scale-105 items-center gap-2 flex-shrink-0 shadow-lg shadow-blue-500/30"
              >
                <GraduationCap className="w-5 h-5" />
                <span className="text-sm sm:text-base">Login</span>
              </button>

              {/* Tombol Menu Mobile (Hamburger) */}
              <div className="md:hidden flex items-center">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-blue-900 dark:text-white p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Menu Mobile Dropdown (Responsive) */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute w-full left-0 transition-all duration-300 ease-in-out"
            >
              <div className="bg-white/95 dark:bg-[#051329]/95 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 shadow-2xl rounded-b-2xl mx-2 mb-2">
                <div className="px-4 pt-4 pb-6 space-y-2">
                  <div onClick={() => setIsMenuOpen(false)}><MobileNavLink href="/">Beranda</MobileNavLink></div>
                  <div onClick={() => setIsMenuOpen(false)}><MobileNavLink href="/materi">Materi</MobileNavLink></div>
                  <div onClick={() => setIsMenuOpen(false)}><MobileNavLink href="/galeri">Galeri</MobileNavLink></div>
                  <div onClick={() => setIsMenuOpen(false)}><MobileNavLink href="/quiz">Kuis</MobileNavLink></div>
                  <div onClick={() => setIsMenuOpen(false)}><MobileNavLink href="/games">Games</MobileNavLink></div>
                  <div onClick={() => setIsMenuOpen(false)}><MobileNavLink href="/sumber">Sumber</MobileNavLink></div>
                  
                  {/* Pemisah Garis dan Tombol Login HP */}
                  <div className="pt-4 mt-2 border-t border-slate-200 dark:border-white/10">
                    <button
                      onClick={goToAdmin}
                      className="w-full bg-gradient-to-r from-blue-700 to-indigo-600 hover:from-blue-600 hover:to-indigo-500 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      <GraduationCap className="w-6 h-6" />
                      <span className="text-lg">Login</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <RouletteApp />
      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />
    </motion.header>
  );
}

export default Header;