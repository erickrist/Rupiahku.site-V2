import React, { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Coins, Shield, Eye, Lock, Banknote, Sparkles, Search } from 'lucide-react';

// Import Assets
import Uangkertas from "../../asset/100depan.jpg";
import Uangkoin from "../../asset/uangkoin.png";
import Uangkhusus from "../../asset/uangkhusus.jpg";
import Uangkhususb from "../../asset/uangkhususb.jpg";
import seratusd from "../../asset/100depan.jpg";
import foto1 from "../../asset/garuda.png";
import foto2 from "../../asset/frasa.png";
import foto3 from "../../asset/pecahan.png";
import foto4 from "../../asset/ttd.png";
import foto6 from "../../asset/logobi.png";
import foto7 from "../../asset/seri.png";
import foto8 from "../../asset/garkoin.png";
import foto9 from "../../asset/Bikoin.png";
import foto10 from "../../asset/nomkoin.png";
import foto11 from "../../asset/taunkoin.png";
import cirikhusus from "../../asset/Cirikhusus.png";

// STRING SVG ORGANIC LIQUID UNTUK WATERMARK (Background Utama Saja)
const liquidPatternLight = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='none' stroke='%233b82f6' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`;
const liquidPatternDark = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`;

const Karaketeristik = () => {
  // Zoom States
  const [zoom1, setZoom1] = useState({ isZoomed: false, x: 50, y: 50 });
  const [zoom2, setZoom2] = useState({ isZoomed: false, x: 50, y: 50 });
  const [zoom3, setZoom3] = useState({ isZoomed: false, x: 50, y: 50 });

  const handleZoom = (e, setZoomState, isZoomed) => {
    if (!isZoomed) return;
    const rect = e.target.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomState({ isZoomed: true, x, y });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#051329] text-slate-900 dark:text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 transition-colors duration-500 relative overflow-hidden font-sans">
      
      {/* GLOBAL BACKGROUND: Organic Liquid Camouflage & Glows */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none dark:hidden opacity-[0.1]"
        style={{ backgroundImage: liquidPatternLight, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
      />
      <div 
        className="absolute inset-0 z-0 pointer-events-none hidden dark:block opacity-[0.03]"
        style={{ backgroundImage: liquidPatternDark, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
      />
      <div className="absolute top-[-5%] right-[5%] w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-blue-300/30 dark:bg-blue-600/20 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-purple-200/40 dark:bg-blue-800/20 rounded-full blur-[100px] md:blur-[140px] -z-10 pointer-events-none" />

      {/* HEADER SECTION */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-7xl mx-auto text-center mb-16 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-white/5 backdrop-blur-md border border-blue-100 dark:border-white/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] md:text-xs mb-4 shadow-sm tracking-widest uppercase">
          <Sparkles className="w-3 h-3" />
          Kajian Materi
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
          Karakteristik <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600 dark:from-blue-300 dark:to-purple-400">Uang Rupiah</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 dark:text-blue-100/80 font-medium max-w-2xl mx-auto">
          Mengenal lebih dalam tentang ciri-ciri dan karakteristik uang Rupiah sebagai identitas bangsa Indonesia.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto space-y-12 md:space-y-16 relative z-10">

        {/* SECTION 1: MACAM-MACAM UANG RUPIAH */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/70 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-10 shadow-sm border border-white dark:border-white/10"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <div className="p-4 bg-white/80 dark:bg-white/10 backdrop-blur-md rounded-2xl shadow-sm border border-white dark:border-white/10">
              <Banknote className="w-8 h-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-3xl font-black text-slate-800 dark:text-white text-center">Macam-Macam Uang Rupiah</h2>
          </div>

          <p className="text-center text-slate-600 dark:text-blue-100/80 mb-10 max-w-4xl mx-auto text-sm md:text-base leading-relaxed">
            Pemerintah Republik Indonesia melalui Bank Indonesia mengeluarkan dua jenis uang Rupiah secara umum, yaitu <strong>Rupiah Kertas</strong> dan <strong>Rupiah Logam</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
            {/* Card Uang Kertas & Logam - Bersih tanpa SVG */}
            {[
              {
                name: "Uang Kertas",
                desc: "Terbuat dari bahan kertas khusus (serat kapas) yang sangat tahan lama dan dilengkapi dengan teknologi pengaman tinggi.",
                img: Uangkertas,
                icon: <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              },
              {
                name: "Uang Logam",
                desc: "Dibuat dari bahan logam khusus (aluminium/nikel) yang tahan banting dan mengandung unsur pengaman cetak presisi.",
                img: Uangkoin,
                icon: <Coins className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              }
            ].map((uang, i) => (
              <div key={i} className="bg-white/80 dark:bg-[#0a1f44]/50 backdrop-blur-md rounded-[2rem] p-6 md:p-8 shadow-sm border border-white dark:border-white/10 group hover:-translate-y-2 transition-all duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-slate-100 dark:bg-white/5 rounded-xl">{uang.icon}</div>
                  <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{uang.name}</h3>
                </div>
                <div className="aspect-video mb-6 bg-slate-50/50 dark:bg-black/20 rounded-xl flex items-center justify-center p-4">
                  <img src={uang.img} alt={uang.name} className="max-h-full object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="text-slate-600 dark:text-blue-100/70 text-sm md:text-base leading-relaxed">{uang.desc}</p>
              </div>
            ))}
          </div>

          {/* Sub-Section Uang Khusus */}
          <div className="bg-blue-50/50 dark:bg-blue-900/20 rounded-[2rem] p-6 md:p-10 border border-blue-100 dark:border-blue-800/30">
            <h4 className="text-2xl font-black text-center text-slate-800 dark:text-white mb-6">Uang Rupiah Khusus (URK)</h4>
            <p className="text-center text-slate-600 dark:text-blue-100/80 mb-10 max-w-4xl mx-auto text-sm md:text-base leading-relaxed">
              Bank Indonesia sesekali mengeluarkan Uang Rupiah Khusus untuk memperingati peristiwa tertentu berskala nasional. Contohnya adalah Uang Peringatan Kemerdekaan 75 Tahun RI (UPK 75 Tahun RI) berpecahan Rp75.000.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-white/20 dark:border-white/10">
                <img src={Uangkhusus} alt="Khusus Depan" className="w-full h-auto hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="overflow-hidden rounded-2xl shadow-lg border border-white/20 dark:border-white/10">
                <img src={Uangkhususb} alt="Khusus Belakang" className="w-full h-auto hover:scale-105 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 2: CIRI UMUM UANG RUPIAH */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/70 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-10 shadow-sm border border-white dark:border-white/10"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <div className="p-4 bg-white/80 dark:bg-white/10 backdrop-blur-md rounded-2xl shadow-sm border border-white dark:border-white/10">
              <Shield className="w-8 h-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h2 className="text-3xl font-black text-slate-800 dark:text-white text-center">Ciri-Ciri Umum Uang Rupiah</h2>
          </div>

          {/* Grid Ciri Uang Kertas */}
          <div className="mb-16">
            <div className="inline-block px-4 py-1.5 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-bold rounded-lg mb-6 uppercase tracking-wider text-sm">
              I. Pada Uang Kertas
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Kolom Kiri */}
              <div className="space-y-4">
                {[
                  { img: foto1, title: "Garuda Pancasila", desc: "Lambang negara selalu hadir di bagian depan." },
                  { img: foto2, title: "Frasa NKRI", desc: "Terdapat tulisan Negara Kesatuan Republik Indonesia." },
                  { img: foto3, title: "Pecahan Nominal", desc: "Ditulis tegas dalam bentuk angka dan huruf." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white/80 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5 shadow-sm hover:-translate-y-1 transition-transform">
                    <img src={item.img} alt={item.title} className="w-12 h-12 object-contain drop-shadow-sm" />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-blue-100/60 leading-tight mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Kolom Tengah (Gambar Utama Zoomable) - Masuk ke dalam frame rapi */}
              <div className="lg:col-span-1 relative flex flex-col items-center">
                <div className="absolute -top-3 bg-slate-800 dark:bg-white text-white dark:text-slate-900 text-[10px] font-bold px-3 py-1 rounded-full z-10 flex items-center gap-1 shadow-lg">
                  <Search className="w-3 h-3" /> Arahkan Kursor / Sentuh Gambar
                </div>
                {/* Frame Container overflow-hidden agar pembesaran rapi di dalam kotak */}
                <div 
                  className="w-full bg-slate-100 dark:bg-black/20 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 p-4 aspect-[4/5] flex items-center justify-center shadow-inner cursor-crosshair"
                  onMouseMove={(e) => handleZoom(e, setZoom1, zoom1.isZoomed)}
                  onMouseEnter={() => setZoom1({ ...zoom1, isZoomed: true })}
                  onMouseLeave={() => setZoom1({ ...zoom1, isZoomed: false })}
                  onTouchMove={(e) => handleZoom(e.touches[0], setZoom1, zoom1.isZoomed)}
                  onTouchStart={() => setZoom1({ ...zoom1, isZoomed: true })}
                  onTouchEnd={() => setZoom1({ ...zoom1, isZoomed: false })}
                >
                  <img
                    src={seratusd}
                    alt="Contoh Uang Kertas"
                    className={`w-full object-contain transition-transform duration-200 ease-out ${zoom1.isZoomed ? "scale-[2.5]" : "scale-100"}`}
                    style={{ transformOrigin: `${zoom1.x}% ${zoom1.y}%` }}
                  />
                </div>
              </div>

              {/* Kolom Kanan */}
              <div className="space-y-4">
                {[
                  { img: foto4, title: "Tanda Tangan Resmi", desc: "Oleh Pemerintah & Gubernur Bank Indonesia." },
                  { img: foto6, title: "Logo Bank Indonesia", desc: "Elemen grafis khas dari Bank Sentral." },
                  { img: foto7, title: "Nomor Seri Unik", desc: "Kombinasi huruf dan angka asimetris." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white/80 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5 shadow-sm hover:-translate-y-1 transition-transform">
                    <img src={item.img} alt={item.title} className="w-12 h-12 object-contain drop-shadow-sm" />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-blue-100/60 leading-tight mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Grid Ciri Uang Logam */}
          <div>
            <div className="inline-block px-4 py-1.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-700/30 font-bold rounded-lg mb-6 uppercase tracking-wider text-sm">
              II. Pada Uang Logam
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-slate-50/50 dark:bg-black/10 rounded-[2rem] p-6 border border-slate-100 dark:border-white/5">
              <div className="space-y-4 order-2 lg:order-1">
                {[
                  { img: foto8, title: "Garuda Pancasila", desc: "Lambang negara tercetak timbul/relief." },
                  { img: foto9, title: "Frasa Bank Indonesia", desc: "Tercetak melingkar tegas." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white/80 dark:bg-white/5 rounded-2xl shadow-sm">
                    <img src={item.img} alt={item.title} className="w-12 h-12 object-contain" />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-blue-100/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Koin Zoomable */}
              <div className="relative order-1 lg:order-2 flex justify-center">
                <div 
                  className="w-full max-w-[250px] aspect-square rounded-full overflow-hidden flex items-center justify-center cursor-crosshair shadow-2xl border-4 border-white/50 dark:border-white/10"
                  onMouseMove={(e) => handleZoom(e, setZoom2, zoom2.isZoomed)}
                  onMouseEnter={() => setZoom2({ ...zoom2, isZoomed: true })}
                  onMouseLeave={() => setZoom2({ ...zoom2, isZoomed: false })}
                  onTouchMove={(e) => handleZoom(e.touches[0], setZoom2, zoom2.isZoomed)}
                  onTouchStart={() => setZoom2({ ...zoom2, isZoomed: true })}
                  onTouchEnd={() => setZoom2({ ...zoom2, isZoomed: false })}
                >
                  <img
                    src={Uangkoin}
                    alt="Contoh Logam"
                    className={`w-[80%] object-contain transition-transform duration-200 ease-out ${zoom2.isZoomed ? "scale-[2]" : "scale-100"}`}
                    style={{ transformOrigin: `${zoom2.x}% ${zoom2.y}%` }}
                  />
                </div>
              </div>

              <div className="space-y-4 order-3">
                {[
                  { img: foto10, title: "Angka Nominal", desc: "Nilai pecahan dominan di tengah." },
                  { img: foto11, title: "Tahun Emisi", desc: "Tahun pembuatan uang logam." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-white/80 dark:bg-white/5 rounded-2xl shadow-sm">
                    <img src={item.img} alt={item.title} className="w-12 h-12 object-contain" />
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-blue-100/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 3: CIRI KHUSUS & KEAMANAN */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/70 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-10 shadow-sm border border-white dark:border-white/10"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <div className="p-4 bg-red-100 dark:bg-red-900/30 backdrop-blur-md rounded-2xl border border-red-200 dark:border-red-800/30">
              <Lock className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-3xl font-black text-slate-800 dark:text-white text-center">Unsur Pengaman (Ciri Khusus)</h2>
          </div>
          
          <p className="text-center text-slate-600 dark:text-blue-100/80 mb-12 max-w-3xl mx-auto text-sm md:text-base">
            Untuk melindungi uang dari pemalsuan, Bank Indonesia menanamkan teknologi keamanan tingkat tinggi yang dikelompokkan menjadi tiga tingkatan (Level 1, 2, dan 3).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: "Level 1: Terbuka",
                subtitle: "(Dilihat, Diraba, Diterawang)",
                icon: <Eye className="w-6 h-6 text-green-600 dark:text-green-400" />,
                bg: "bg-green-50/80 dark:bg-green-900/20 border-green-200 dark:border-green-800/30",
                items: ["Warna uang tajam", "Benang pengaman (Windowed Thread)", "Cetak timbul (Intaglio)", "Kode Tunanetra (Blind Code)", "Tanda Air (Watermark)"]
              },
              {
                title: "Level 2: Semi Tertutup",
                subtitle: "(Alat Bantu Sederhana)",
                icon: <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
                bg: "bg-blue-50/80 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800/30",
                items: ["Tulisan mikro (Microtext) dengan kaca pembesar", "Tinta tidak kasat mata (memendar di bawah UV)", "Nomor seri memendar UV"]
              },
              {
                title: "Level 3: Tertutup",
                subtitle: "(Laboratorium Forensik)",
                icon: <Lock className="w-6 h-6 text-red-600 dark:text-red-400" />,
                bg: "bg-red-50/80 dark:bg-red-900/20 border-red-200 dark:border-red-800/30",
                items: ["Bahan racikan rahasia", "Tinta forensik khusus", "Hanya bisa diverifikasi oleh alat khusus Bank Indonesia"]
              }
            ].map((cat, idx) => (
              <div key={idx} className={`rounded-2xl p-6 border shadow-sm ${cat.bg}`}>
                <div className="flex items-center gap-3 mb-2">
                  {cat.icon}
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg leading-tight">{cat.title}</h3>
                </div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-4">{cat.subtitle}</p>
                <ul className="space-y-2">
                  {cat.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <span className="text-[10px] mt-1 opacity-50">●</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Infografis 3D Bank Indonesia (Zoomable dalam Frame Rapi) */}
          <div className="flex justify-center mt-8">
            <div className="relative w-full max-w-4xl bg-slate-100 dark:bg-black/30 rounded-3xl p-2 border border-slate-200 dark:border-white/10 shadow-inner">
               <div className="absolute top-4 right-4 bg-slate-800/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full z-10 flex items-center gap-1 shadow-lg pointer-events-none">
                  <Search className="w-3 h-3" /> Zoom
                </div>
              <div 
                className="overflow-hidden rounded-2xl cursor-crosshair w-full aspect-[16/9] flex items-center justify-center bg-white dark:bg-[#051329]"
                onMouseMove={(e) => handleZoom(e, setZoom3, zoom3.isZoomed)}
                onMouseEnter={() => setZoom3({ ...zoom3, isZoomed: true })}
                onMouseLeave={() => setZoom3({ ...zoom3, isZoomed: false })}
                onTouchMove={(e) => handleZoom(e.touches[0], setZoom3, zoom3.isZoomed)}
                onTouchStart={() => setZoom3({ ...zoom3, isZoomed: true })}
                onTouchEnd={() => setZoom3({ ...zoom3, isZoomed: false })}
              >
                <img
                  src={cirikhusus}
                  alt="Infografis Ciri Khusus Uang"
                  className={`w-full h-full object-contain transition-transform duration-300 ease-out ${zoom3.isZoomed ? "scale-[2]" : "scale-100"}`}
                  style={{ transformOrigin: `${zoom3.x}% ${zoom3.y}%` }}
                />
              </div>
            </div>
          </div>
        </motion.section>

      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto text-center mt-12 relative z-10"
      >
        <p className="text-xs md:text-sm text-slate-400 dark:text-slate-500 font-medium bg-white/50 dark:bg-white/5 inline-block px-6 py-3 rounded-full backdrop-blur-sm border border-white/50 dark:border-white/5"> 
          <i>Sumber Referensi Resmi: Buku 1-Seri Cinta Rupiah <br className="md:hidden"/> &bull; <a href="https://www.bi.go.id/id/rupiah/gambar-uang/Default.aspx" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">Bank Indonesia</a></i> 
        </p>
      </motion.div>
    </div>
  );
};

export default Karaketeristik;