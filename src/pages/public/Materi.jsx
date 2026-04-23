import React from "react";
import { Heart, Brain, Flag, ArrowRight, BookOpen, MonitorPlay, Sparkles } from 'lucide-react';
import { motion } from "framer-motion";
import tumbnail from "../../asset/tumbnail.png";

function Materi() {
  const categories = [
    {
      title: "Cinta Rupiah",
      icon: <Heart className="w-10 h-10 md:w-12 md:h-12 text-rose-500" />, 
      description: "Yuk, kenali dan sayangi uang Rupiah kita! 💝",
      hoverClass: "hover:bg-rose-50/80 dark:hover:bg-rose-900/20 hover:border-rose-200 dark:hover:border-rose-500/30 hover:shadow-[0_8px_30px_rgba(244,63,94,0.15)] dark:hover:shadow-[0_8px_30px_rgba(244,63,94,0.25)]",
      iconBg: "bg-rose-100 dark:bg-rose-900/40 border border-rose-200 dark:border-rose-800/50",
      items: [
        { name: "Karakteristik Rupiah", link: "/materi/karakteristik" },
        { name: "Kualitas Uang", link: "/materi/KualitasUang" },
        { name: "Merawat Uang", link: "/materi/merawatUang" },
        { name: "Pengamanan Uang", link: "/materi/pengamananUang" }
      ]
    },
    {
      title: "Bangga Rupiah",
      icon: <Flag className="w-10 h-10 md:w-12 md:h-12 text-emerald-500" />, 
      description: "Rupiah kebanggaan Indonesia! 🇮🇩",
      hoverClass: "hover:bg-emerald-50/80 dark:hover:bg-emerald-900/20 hover:border-emerald-200 dark:hover:border-emerald-500/30 hover:shadow-[0_8px_30px_rgba(16,185,129,0.15)] dark:hover:shadow-[0_8px_30px_rgba(16,185,129,0.25)]",
      iconBg: "bg-emerald-100 dark:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-800/50",
      items: [
        { name: "Simbol Kedaulatan", link: "/materi/simbolkedaulatan" },
        { name: "Alat Pembayaran", link: "/materi/alatpembayaran" },
        { name: "Identitas Bangsa", link: "/materi/identitasbangsa" },
        { name: "Satu Negara, Satu Mata Uang", link: "/materi/satumatauang" }
      ]
    },
    {
      title: "Paham Rupiah",
      icon: <Brain className="w-10 h-10 md:w-12 md:h-12 text-blue-500" />, 
      description: "Mari belajar tentang uang dengan seru! ",
      hoverClass: "hover:bg-blue-50/80 dark:hover:bg-blue-900/20 hover:border-blue-200 dark:hover:border-blue-500/30 hover:shadow-[0_8px_30px_rgba(59,130,246,0.15)] dark:hover:shadow-[0_8px_30px_rgba(59,130,246,0.25)]",
      iconBg: "bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-800/50",
      items: [
        { name: "Konsep Uang Dan Fungsinya", link: "/materi/fungsiuang" },
        { name: "Peran Rupiah", link: "/materi/peranrupiah" },
        { name: "Inflasi", link: "/materi/inflasi" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#051329] text-slate-900 dark:text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 transition-colors duration-500 relative overflow-hidden">
      
      {/* ========================================================= */}
      {/* SIGNATURE BACKGROUND: ORGANIC LIQUID CAMOUFLAGE */}
      {/* ========================================================= */}
      
      {/* 1. Cairan Mode Terang (Biru Lembut) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none dark:hidden opacity-[0.15]"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='none' stroke='%233b82f6' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* 2. Cairan Mode Gelap (Putih Transparan) */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none hidden dark:block opacity-[0.05]"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Background Glows Lama (Tetap Dipertahankan) */}
      <div className="absolute top-[-5%] right-[5%] w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-blue-300/30 dark:bg-blue-600/20 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-purple-200/40 dark:bg-blue-800/20 rounded-full blur-[100px] md:blur-[140px] -z-10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto mb-12 relative z-10"
      >
        {/* Header Section */}
        <div className="text-center mb-10 relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/80 dark:bg-white/5 backdrop-blur-md border border-blue-100 dark:border-white/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] md:text-xs mb-4 shadow-sm tracking-widest uppercase">
            <Sparkles className="w-3 h-3" />
            Eksplorasi Ilmu
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4 relative z-10">
            Ayo Belajar <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600 dark:from-blue-300 dark:to-purple-400">Bersama!</span> 
          </h1>
          <p className="text-base md:text-lg text-slate-600 dark:text-blue-100/80 max-w-2xl mx-auto font-medium relative z-10">
            Pilih materi yang ingin kamu pelajari di menu samping, atau langsung klik kartu di bawah ini ya, Sobat Rupiah!
          </p>
        </div>
        
        {/* Box Petunjuk Navigasi */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-12 p-6 md:p-8 rounded-[2rem] bg-white/70 dark:bg-white/5 backdrop-blur-xl border border-white dark:border-white/10 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 relative overflow-hidden group"
        >
          {/* Watermark Cairan Abstrak di dalam Box */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-transparent dark:from-blue-400/10 rounded-full blur-3xl pointer-events-none group-hover:scale-110 transition-transform duration-700" />

          <div className="p-3 md:p-4 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 flex-shrink-0 relative z-10">
            <BookOpen className="w-6 h-6 md:w-8 md:h-8" />
          </div>
          <div className="relative z-10">
            <h3 className="text-lg md:text-xl font-bold text-slate-800 dark:text-white mb-2">
              Petunjuk Belajar
            </h3>
            <p className="text-slate-600 dark:text-blue-100/70 text-sm md:text-base leading-relaxed">
              Klik icon <strong className="text-blue-600 dark:text-blue-300">Garis Tiga (Menu)</strong> di kiri atas layarmu untuk membuka daftar materi lengkap, atau pilih langsung melalui kartu interaktif di bawah ini.
            </p>
          </div>
        </motion.div>

        {/* Separator / Sub Judul */}
        <div className="text-center my-12">
          <h2 className="text-sm md:text-lg font-black text-slate-800 dark:text-white tracking-[0.2em] uppercase mb-4">
            Materi Pembelajaran Sekolah Dasar
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-rose-500 via-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div> 

        {/* Grid Kartu Materi (Glassmorphism Cards dengan Texture Dalam) */}
        <div className="grid gap-6 md:gap-8 lg:grid-cols-3">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + (index * 0.1) }}
              // Penambahan overflow-hidden agar efek cahaya dalam kartu tidak bocor keluar
              className={`relative overflow-hidden p-6 md:p-8 rounded-[2rem] bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-white dark:border-white/10 shadow-sm transition-all duration-500 group ${category.hoverClass}`}
            >
              {/* Efek Organic Shine di dalam Kartu */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gradient-to-tl from-current to-transparent opacity-5 dark:opacity-10 blur-2xl rounded-full pointer-events-none group-hover:scale-150 transition-transform duration-700" />

              <div className={`relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform duration-300 group-hover:scale-110 ${category.iconBg}`}>
                {category.icon}
              </div>
              
              <h2 className="relative z-10 text-xl md:text-2xl font-bold mb-3 text-slate-800 dark:text-white transition-colors">
                {category.title}
              </h2>
              <p className="relative z-10 mb-6 text-sm md:text-base text-slate-600 dark:text-blue-100/70 leading-relaxed min-h-[3rem]">
                {category.description}
              </p>

              {/* Daftar Link Materi */}
              <ul className="relative z-10 space-y-3 md:space-y-4">
                {category.items.map((item, idx) => (
                  <li key={idx}>
                    <a 
                      href={item.link} 
                      className="flex items-start gap-3 text-sm md:text-base font-semibold text-slate-600 dark:text-blue-100/80 hover:text-blue-600 dark:hover:text-blue-300 transition-colors group/link"
                    >
                      <ArrowRight className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover/link:text-current transition-colors flex-shrink-0" />
                      <span className="leading-tight">{item.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Banner Video Pembelajaran (Diperkaya dengan Organic Texture) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-16 p-6 md:p-10 rounded-[2.5rem] bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-white dark:border-white/10 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group hover:shadow-lg transition-shadow duration-500"
        >
          {/* Layer Latar Dalam Banner */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-500/10 dark:from-blue-500/20 to-transparent rounded-bl-[100px] -z-10 pointer-events-none group-hover:scale-110 transition-transform duration-700" />
          
          {/* Thumbnail Video */}
          <div className="w-full md:w-5/12 relative z-10 rounded-3xl overflow-hidden shadow-lg border-4 border-white/50 dark:border-white/10 group-hover:scale-[1.02] transition-transform duration-500">
            <img 
              src={tumbnail} 
              alt="Preview Video" 
              className="w-full h-full object-cover aspect-video"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition-colors">
              <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center border border-white/50 shadow-lg">
                <MonitorPlay className="w-8 h-8 text-white ml-1" />
              </div>
            </div>
          </div>
          
          {/* Teks Video Banner */}
          <div className="w-full md:w-7/12 text-center md:text-left relative z-10">
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-white mb-3">
              Materi <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600 dark:from-blue-300 dark:to-purple-400">Video Animasi</span>
            </h2>
            <p className="text-slate-600 dark:text-blue-100/80 leading-relaxed mb-8 text-sm md:text-base">
              Pelajari konsep-konsep menarik dengan video interaktif yang akan membuat proses belajar kamu menjadi jauh lebih seru dan mudah dipahami!
            </p>
            <a href="/materi/videopembelajaran" className="inline-block w-full sm:w-auto">
              <button className="relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-700 to-blue-500 hover:from-blue-800 hover:to-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-500/30 transition-all flex items-center justify-center gap-3 transform hover:scale-105 active:scale-95 group/btn overflow-hidden">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                <MonitorPlay className="w-5 h-5 text-white" />
                Tonton Sekarang
              </button>
            </a>
          </div>
        </motion.div>

      </motion.div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}

export default Materi;