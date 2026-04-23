import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { 
  Heart, 
  Flag, 
  Brain, 
  MonitorPlay,
  ChevronDown, 
  LayoutGrid, 
  Menu, 
  X 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function Sidebar() {
  const location = useLocation();
  // State untuk hamburger menu (buka-tutup sidebar)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [dropdownState, setDropdownState] = useState({
    cinta: false,
    bangga: false,
    paham: false,
    video: false,
  });

  // Logika pengecualian halaman (Sidebar tidak muncul di halaman ini)
  if (
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/profile" ||
    location.pathname === "/quiz" ||
    location.pathname === "/" ||
    location.pathname === "/galeri" ||
    location.pathname === "/guru" ||
    location.pathname === "/guru/quiz" ||
    location.pathname === "/games" ||
    location.pathname === "/sumber"
  ) {
    return null;
  }

  const toggleDropdown = (key) => {
    setDropdownState((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Data menu yang DIKEMBALIKAN SESUAI KODE ASLI dengan tambahan warna tema BI
  const menuItems = [
    {
      key: "cinta",
      title: "Cinta Rupiah",
      icon: <Heart className="w-5 h-5" />,
      activeColor: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/30",
      iconColor: "text-rose-500",
      submenu: [
        { label: "Karakteristik Rupiah", href: "/materi/karakteristik" },
        { label: "Kualitas Uang", href: "/materi/KualitasUang" },
        { label: "Merawat Uang", href: "/materi/merawatUang" },
        { label: "Pengamanan Uang", href: "/materi/pengamananUang" },
      ],
    },
    {
      key: "bangga",
      title: "Bangga Rupiah",
      icon: <Flag className="w-5 h-5" />,
      activeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/30",
      iconColor: "text-emerald-500",
      submenu: [
        { label: "Rupiah Sebagai Simbol Kedaulatan", href: "/materi/simbolkedaulatan" },
        { label: "Rupiah Sebagai Alat Pembayaran", href: "/materi/alatpembayaran" },
        { label: "Rupiah Sebagai Identitas & Karakteristik Bangsa", href: "/materi/identitasbangsa" },
        { label: "Satu Mata Uang Satu Negara", href: "/materi/satumatauang" },
      ],
    },
    {
      key: "paham",
      title: "Paham Rupiah",
      icon: <Brain className="w-5 h-5" />,
      activeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/30",
      iconColor: "text-blue-500",
      submenu: [
        { label: "Konsep Uang Dan Fungsinya", href: "/materi/fungsiuang" },
        { label: "Peran Rupiah Dalam Perekonomian", href: "/materi/peranrupiah" },
        { label: "Inflasi", href: "/materi/inflasi" },
      ],
    },
    {
      key: "video",
      title: "Video Pembelajaran",
      icon: <MonitorPlay className="w-5 h-5" />,
      activeColor: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30",
      iconColor: "text-blue-600 dark:text-blue-400",
      submenu: [
        { label: "Video Pembelajaran Cinta, Bangga, Rupiah", href: "/materi/videopembelajaran" },
      ],
    },
  ];

  return (
    <div className="relative z-40">
      {/* TOMBOL HAMBURGER - Ukuran tombol disesuaikan agar rapi */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-24 left-4 z-50 p-2.5 rounded-xl bg-white/95 dark:bg-[#0a1f44]/90 backdrop-blur-md shadow-md border border-slate-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 hover:scale-105 transition-all duration-300 group"
      >
        {isSidebarOpen ? (
          <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
        ) : (
          <Menu className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
        )}
      </button>

      {/* CONTAINER SIDEBAR - DIBUAT NEMPEL KIRI (Tidak Melayang) */}
      <aside
        className={`fixed top-20 left-0 h-[calc(100vh-5rem)] w-72 md:w-80 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] z-40 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* PERBAIKAN: Hapus mx-4 my-4, ganti ke w-full, dan rounded-r-[2rem] agar nempel di pinggir */}
        {/* Ditambahkan pt-16 agar konten turun ke bawah dan tidak ditabrak oleh tombol Hamburger di atas */}
        <div className="h-full w-full p-6 pt-16 rounded-r-[2rem] bg-white/90 dark:bg-[#051329]/95 backdrop-blur-xl border-r border-t border-b border-slate-100 dark:border-white/10 shadow-[10px_0_30px_rgba(0,0,0,0.05)] dark:shadow-[10px_0_30px_rgba(0,0,0,0.4)] overflow-y-auto scrollbar-hide flex flex-col">
          
          {/* Header Sidebar - Hapus mt-12 karena sekarang sudah didorong oleh pt-16 dari kotak utama */}
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-700 to-blue-500 text-white shadow-lg shadow-blue-500/30">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-black text-slate-800 dark:text-white tracking-tight">
              Menu Materi
            </h2>
          </div>

          <nav className="space-y-4 flex-1">
            {menuItems.map((item) => {
              const isSubActiveGroup = item.submenu.some(sub => location.pathname === sub.href);

              return (
                <div key={item.key} className="space-y-2">
                  <button
                    onClick={() => toggleDropdown(item.key)}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all duration-300 group ${
                      dropdownState[item.key] || isSubActiveGroup
                        ? "bg-white/90 dark:bg-white/10 shadow-sm border border-blue-50 dark:border-white/20" 
                        : "hover:bg-blue-50/50 dark:hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl transition-colors ${item.iconColor} bg-slate-100/50 dark:bg-blue-900/20 group-hover:bg-white dark:group-hover:bg-blue-900/40`}>
                        {item.icon}
                      </div>
                      <span className={`font-bold text-sm ${
                        dropdownState[item.key] || isSubActiveGroup 
                          ? 'text-blue-900 dark:text-white' 
                          : 'text-slate-600 dark:text-slate-300'
                      }`}>
                        {item.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                        dropdownState[item.key] ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownState[item.key] && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden pl-4 space-y-1"
                      >
                        {item.submenu.map((sub, idx) => {
                          const isSubActive = location.pathname === sub.href;
                          return (
                            <a
                              key={idx}
                              href={sub.href}
                              className={`block p-3 text-xs font-semibold rounded-xl transition-all duration-300 border-l-2 ${
                                isSubActive
                                  ? `${item.activeColor} border-current`
                                  : "text-slate-500 dark:text-slate-400 border-transparent hover:border-blue-300 dark:hover:border-white/20 hover:bg-blue-50/30 dark:hover:bg-white/5"
                              }`}
                            >
                              {sub.label}
                            </a>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-blue-600/10 to-blue-800/10 border border-blue-100 dark:border-blue-500/20 backdrop-blur-sm">
            <p className="text-[10px] font-bold text-blue-700 dark:text-blue-300 uppercase tracking-widest text-center">
              Tips Belajar
            </p>
            <p className="text-[11px] text-slate-500 dark:text-blue-100/70 text-center mt-2 leading-relaxed">
              Selesaikan satu materi untuk membuka kuis seru!
            </p>
          </div>
          
        </div>
      </aside>
    </div>
  );
}

export default Sidebar;