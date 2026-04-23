import React from 'react';
import { motion } from 'framer-motion';
// PERBAIKAN: Menambahkan ArrowRight di sini 👇
import { Globe, Download, Heart, Brain, Flag, YoutubeIcon, Sparkles, BookMarked, MonitorPlay, ArrowRight } from 'lucide-react';
import Fotoheader from "../../asset/cpb.jpg";
import Webbbi from "../../asset/WEBBBI.png";

// STRING SVG ORGANIC LIQUID UNTUK WATERMARK
const liquidPatternLight = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='none' stroke='%233b82f6' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`;
const liquidPatternDark = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`;

function Tentang() {
  const modules = [
    {
      title: "Modul CINTA",
      icon: <Heart className="w-10 h-10 md:w-12 md:h-12 text-rose-500" />,
      desc: "Mengenal dan mencintai Rupiah sebagai mata uang nasional.",
      link: "https://drive.google.com/uc?export=download&id=1gBDSqML1Rmisf-M0ghPJ5ZbqbAk2iEvA",
      bgClass: "bg-rose-100 dark:bg-rose-900/40 border-rose-200 dark:border-rose-800/50",
      btnClass: "bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 shadow-rose-500/30",
      hoverGlow: "hover:shadow-[0_8px_30px_rgba(244,63,94,0.2)]"
    },
    {
      title: "Modul BANGGA",
      icon: <Flag className="w-10 h-10 md:w-12 md:h-12 text-emerald-500" />,
      desc: "Membangun kebanggaan terhadap Rupiah sebagai identitas bangsa.",
      link: "https://drive.google.com/uc?export=download&id=1bjZrtekV9esmji_mHT25zSXzs3u1w66o",
      bgClass: "bg-emerald-100 dark:bg-emerald-900/40 border-emerald-200 dark:border-emerald-800/50",
      btnClass: "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-emerald-500/30",
      hoverGlow: "hover:shadow-[0_8px_30px_rgba(16,185,129,0.2)]"
    },
    {
      title: "Modul PAHAM",
      icon: <Brain className="w-10 h-10 md:w-12 md:h-12 text-blue-500" />,
      desc: "Memahami peran dan fungsi Rupiah dalam perekonomian Indonesia.",
      link: "https://drive.google.com/uc?export=download&id=1N-in09LPzY-C3JvwM9Agc7p0KP2rDcVU",
      bgClass: "bg-blue-100 dark:bg-blue-900/40 border-blue-200 dark:border-blue-800/50",
      btnClass: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-blue-500/30",
      hoverGlow: "hover:shadow-[0_8px_30px_rgba(59,130,246,0.2)]"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#051329] text-slate-900 dark:text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 transition-colors duration-500 relative overflow-hidden">
      
      {/* Background Glows Global */}
      <div className="absolute top-[-5%] right-[5%] w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-blue-300/30 dark:bg-blue-600/20 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-purple-200/40 dark:bg-blue-800/20 rounded-full blur-[100px] md:blur-[140px] -z-10 pointer-events-none" />

      {/* Header Judul */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-7xl mx-auto text-center mb-12 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-white/5 backdrop-blur-md border border-blue-100 dark:border-white/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] md:text-xs mb-4 shadow-sm tracking-widest uppercase">
          <Sparkles className="w-3 h-3" />
          Pusat Pengetahuan
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
          Sumber <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-500 dark:from-blue-300 dark:to-purple-400">Referensi</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 dark:text-blue-100/80 font-medium max-w-2xl mx-auto">
          Materi dalam laman ini telah diuji dan bersumber dari panduan resmi Bank Indonesia.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto space-y-12 md:space-y-16 relative z-10">

        {/* SECTION 1: BANNER UTAMA */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] shadow-xl border border-white/20 dark:border-white/10 min-h-[300px] md:min-h-[400px] flex items-center p-8 md:p-16 group"
        >
          <img 
            src={Fotoheader} 
            alt="Bank Indonesia" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          {/* Overlay Gradient Elegan */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-transparent dark:from-[#051329]/95 dark:via-[#051329]/80 dark:to-transparent"></div>
          
          <div className="relative z-10 max-w-2xl text-left">
            <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl inline-block mb-6 border border-white/30 text-white">
              <BookMarked className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
              Koleksi Modul<br/>Pembelajaran Resmi
            </h2>
            <p className="text-lg text-slate-200 leading-relaxed">
              Unduh panduan lengkap untuk memahami nilai, sejarah, dan fungsi Rupiah langsung dari ahlinya.
            </p>
          </div>
        </motion.section>

        {/* SECTION 2: CARD MODUL (CINTA, BANGGA, PAHAM) */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {modules.map((modul, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -8 }}
              className={`relative overflow-hidden bg-white/70 dark:bg-white/5 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 shadow-sm border border-white dark:border-white/10 flex flex-col transition-all duration-500 ${modul.hoverGlow}`}
            >
              {/* Efek Shine di dalam Kartu */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-tl from-current to-transparent opacity-5 dark:opacity-10 blur-2xl rounded-full pointer-events-none transition-transform duration-700" />
              
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mb-6 shadow-sm border ${modul.bgClass}`}>
                {modul.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">
                {modul.title}
              </h3>
              <p className="text-slate-600 dark:text-blue-100/70 mb-8 leading-relaxed flex-1 text-sm md:text-base">
                {modul.desc}
              </p>
              <a 
                href={modul.link}
                download
                className={`flex items-center justify-center gap-2 text-white py-3 px-6 rounded-xl font-bold transition-all transform active:scale-95 shadow-lg relative overflow-hidden group/btn ${modul.btnClass}`}
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                <Download className="w-5 h-5 relative z-10" />
                <span className="relative z-10">Unduh PDF</span>
              </a>
            </motion.div>
          ))}
        </motion.section>

        {/* SECTION 3: WEBSITE BANK INDONESIA (Glass Card dengan Organic Watermark) */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-white/60 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-sm border border-white dark:border-white/10 group p-6 md:p-12"
        >
          {/* Watermark Cairan Abstrak */}
          <div 
            className="absolute inset-0 z-0 pointer-events-none dark:hidden opacity-[0.1]"
            style={{ backgroundImage: liquidPatternLight, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
          />
          <div 
            className="absolute inset-0 z-0 pointer-events-none hidden dark:block opacity-[0.03]"
            style={{ backgroundImage: liquidPatternDark, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 border border-blue-200 dark:border-blue-700/50 text-blue-700 dark:text-blue-300 font-bold text-xs mb-6 uppercase tracking-widest">
                <Globe className="w-4 h-4" /> Official Portal
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-slate-800 dark:text-white mb-6 leading-tight">
                Website Resmi <br/> Bank Indonesia
              </h2>
              <p className="text-slate-600 dark:text-blue-100/80 text-lg mb-8 leading-relaxed">
                Akses informasi terkini tentang kebijakan moneter, sistem pembayaran, dan pengelolaan uang Rupiah langsung dari Bank Sentral Republik Indonesia.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://www.bi.go.id" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-xl shadow-blue-500/30 transform hover:scale-105 active:scale-95"
                >
                  Kunjungi bi.go.id <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/50 dark:border-white/10 group-hover:scale-[1.02] transition-transform duration-700">
              <img 
                src={Webbbi} 
                alt="Website BI" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 4: YOUTUBE BANK INDONESIA */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-white/60 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-sm border border-white dark:border-white/10 p-6 md:p-12 text-center"
        >
          {/* Watermark Cairan Abstrak */}
          <div 
            className="absolute inset-0 z-0 pointer-events-none dark:hidden opacity-[0.1]"
            style={{ backgroundImage: liquidPatternLight, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
          />
          <div 
            className="absolute inset-0 z-0 pointer-events-none hidden dark:block opacity-[0.03]"
            style={{ backgroundImage: liquidPatternDark, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
          />

          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center p-4 bg-red-100 dark:bg-red-900/40 rounded-2xl mb-6 shadow-sm border border-red-200 dark:border-red-800/50">
              <MonitorPlay className="w-10 h-10 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-800 dark:text-white mb-4">
              Kanal YouTube Resmi
            </h2>
            <p className="text-slate-600 dark:text-blue-100/80 mb-10 font-medium">
              Saksikan video edukasi visual yang menarik tentang Cinta, Bangga, dan Paham Rupiah.
            </p>

            {/* Iframe Video Responsif (Aspect Video) */}
            <div className="aspect-video w-full rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-white/10 mb-10 bg-slate-900">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/nalniO7UF-A?si=U-H5B5OW2wZ_ZW21"
                title="Youtube Bank Indonesia"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <a 
              href="https://youtube.com/@kanalbankindonesia?si=JuzR0ohluuXD32DB"
              target="_blank"
              rel="noopener noreferrer" 
              className="inline-flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-xl shadow-red-500/30 transform hover:scale-105 active:scale-95"
            >
              <YoutubeIcon className="w-5 h-5" />
              Subscribe Kanal Bank Indonesia
            </a>
          </div>
        </motion.section>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}

export default Tentang;