import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Heart, 
  Brain, 
  ChevronsDown, 
  ArrowRight,
  Sparkles,
  PlayCircle,
  Flag
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import { Autoplay } from "swiper/modules";

import TutorialModal from "../../components/TutorialModal";
import seratusdepan from "../../asset/100depan.jpg";
import seratusbelakang from "../../asset/100belakang.jpg";
import limapuluhdepan from "../../asset/50depan.jpg";
import duapuluhdepan from "../../asset/20depan.jpg";
import sepuluhdepan from "../../asset/10depan.jpg";
import limadepan from "../../asset/5depan.jpg";
import duadepan from "../../asset/2depan.jpg";
import satudepan from "../../asset/1depan.jpg";

function LandingPage() {
  const navigate = useNavigate();
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    const tutorialShown = localStorage.getItem("tutorialShown");
    if (!tutorialShown) {
      setShowTutorial(true);
      localStorage.setItem("tutorialShown", "true");
    }
  }, []);

  const features = [
    {
      icon: <Heart className="w-8 h-8 text-rose-500" />,
      title: "Cinta Rupiah",
      desc: "Mengenal sejarah dan nilai filosofis di balik setiap lembar mata uang kita.",
      hoverClass: "hover:bg-rose-50/80 dark:hover:bg-rose-900/20 hover:border-rose-200 dark:hover:border-rose-500/30",
      iconHover: "group-hover:bg-rose-100 dark:group-hover:bg-rose-900/40"
    },
    {
      icon: <Flag className="w-8 h-8 text-emerald-500" />,
      title: "Bangga Rupiah",
      desc: "Menjaga kedaulatan bangsa melalui simbol identitas pembayaran yang sah.",
      hoverClass: "hover:bg-emerald-50/80 dark:hover:bg-emerald-900/20 hover:border-emerald-200 dark:hover:border-emerald-500/30",
      iconHover: "group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900/40"
    },
    {
      icon: <Brain className="w-8 h-8 text-blue-500" />,
      title: "Paham Rupiah",
      desc: "Mengelola masa depan dengan literasi keuangan dan fungsi ekonomi yang tepat.",
      hoverClass: "hover:bg-blue-50/80 dark:hover:bg-blue-900/20 hover:border-blue-200 dark:hover:border-blue-500/30",
      iconHover: "group-hover:bg-blue-100 dark:group-hover:bg-blue-900/40"
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#051329] text-slate-900 dark:text-white font-sans overflow-x-hidden transition-colors duration-500">
      
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-32 overflow-hidden bg-gradient-to-br from-[#071936] to-[#002855] dark:from-[#030b18] dark:to-[#051329]">
        
        {/* CORAK ORGANIC LIQUID (Besar, Sedikit, dan Melebur Sempurna) */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg opacity='0.05' fill='none' stroke='%23ffffff' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />

        {/* Glows Background */}
        <div className="absolute top-[-5%] right-[5%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-400/20 dark:bg-blue-600/30 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse pointer-events-none" />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-blue-300/10 dark:bg-blue-800/20 rounded-full blur-[100px] md:blur-[140px] -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10 w-full">
          
          {/* KOLOM KIRI */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.8 }}
            className="text-left flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-100 font-bold text-[10px] md:text-xs mb-6 tracking-widest uppercase shadow-sm">
              <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-blue-300" />
              Digital Learning Bank Indonesia
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-black leading-[1.1] lg:leading-[0.85] mb-6 md:mb-8 text-white">
              Rupiah<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-blue-100 to-white">
                Masa Depan
              </span>
            </h1>
            
            <p className="text-blue-100/90 text-base md:text-lg max-w-md mb-10 leading-relaxed font-medium text-left">
              Platform interaktif untuk mengenal dan mencintai simbol kedaulatan bangsa melalui teknologi modern.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-start">
              <button 
                onClick={() => navigate("/materi")}
                className="relative px-8 md:px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-xl shadow-blue-500/40 transition-all flex items-center justify-center gap-3 transform hover:scale-105 active:scale-95 group overflow-hidden w-full sm:w-auto"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                Mulai Belajar <ArrowRight className="w-5 h-5 text-white" />
              </button>

              <button 
                onClick={() => setShowTutorial(true)}
                className="px-8 md:px-10 py-4 bg-white/10 backdrop-blur-xl border border-white/30 text-white rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-3 shadow-sm w-full sm:w-auto transform hover:scale-105 active:scale-95"
              >
                <PlayCircle className="w-5 h-5" />
                Lihat Panduan
              </button>
            </div>
          </motion.div>

          {/* KOLOM KANAN: Animasi 3D */}
          <div className="relative flex justify-center items-center py-10 md:py-20 select-none">
            <div className="absolute w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-blue-400/20 rounded-full blur-[80px] animate-pulse pointer-events-none" />
            
            <div className="perspective-[1500px] w-full max-w-[400px] md:max-w-[600px]">
              <motion.div 
                drag 
                dragConstraints={{ left: -300, right: 300, top: -200, bottom: 200 }}
                dragElastic={0.2}
                animate={{ rotateY: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative aspect-[16/9] w-full cursor-grab active:cursor-grabbing"
              >
                <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                  <img src={seratusdepan} alt="Depan" draggable="false" className="w-full h-full object-contain rounded-2xl drop-shadow-2xl pointer-events-none" />
                </div>
                <div className="absolute inset-0" style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}>
                  <img src={seratusbelakang} alt="Belakang" draggable="false" className="w-full h-full object-contain rounded-2xl drop-shadow-2xl pointer-events-none" />
                </div>
              </motion.div>
            </div>
            
            <div className="absolute -bottom-10 md:-bottom-12 flex flex-col items-center opacity-70">
              <span className="text-[9px] md:text-[10px] font-black tracking-[0.3em] md:tracking-[0.4em] text-white uppercase text-center bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 shadow-sm">
                Geser untuk posisi • Putar otomatis
              </span>
            </div>
          </div>
        </div>

        {/* Panah Scroll */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          onClick={() => window.scrollTo({ top: window.innerHeight - 80, behavior: 'smooth' })}
          className="absolute bottom-12 md:bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer z-[70] group p-4"
        >
          <span className="text-[10px] font-bold tracking-[0.3em] text-white/60 uppercase mb-1 opacity-50 group-hover:opacity-100 transition-opacity hidden md:block">
            Scroll ke bawah
          </span>
          <ChevronsDown className="w-6 h-6 md:w-8 md:h-8 text-white/80 animate-bounce opacity-70 group-hover:opacity-100 transition-opacity" />
        </motion.div>

        {/* LENGKUNGAN BAWAH */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10 transform translate-y-[1px]">
          <svg 
            className="relative block w-full h-[60px] md:h-[120px]" 
            viewBox="0 0 1440 120" 
            preserveAspectRatio="none"
          >
            <path 
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" 
              className="fill-[#F8FAFC] dark:fill-[#051329] transition-colors duration-500"
            ></path>
          </svg>
        </div>

      </section>

      {/* Feature Section */}
      <section className="py-16 md:py-32 relative z-10 bg-white/40 dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ y: -10 }} 
                className={`p-8 md:p-10 rounded-[2.5rem] bg-white/70 dark:bg-[#0a1f44]/40 backdrop-blur-xl border border-white dark:border-white/10 shadow-sm hover:shadow-lg transition-all duration-500 group ${feature.hoverClass}`}
              >
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white dark:bg-white/10 flex items-center justify-center mb-6 md:mb-8 shadow-sm transition-colors ${feature.iconHover}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">{feature.title}</h3>
                <p className="text-slate-600 dark:text-blue-100/80 leading-relaxed text-sm md:text-base">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 md:py-24 relative overflow-hidden border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 mb-12 md:mb-16 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Koleksi Galeri</h2>
        </div>
        <Swiper 
          spaceBetween={20} 
          slidesPerView={"auto"} 
          loop={true} 
          autoplay={{ delay: 0 }} 
          speed={6000} 
          modules={[Autoplay]} 
          className="w-full"
        >
          {[satudepan, duadepan, limadepan, sepuluhdepan, duapuluhdepan, limapuluhdepan, seratusdepan].map((img, i) => (
            <SwiperSlide key={i} className="!w-auto">
              <div className="px-2 py-4">
                <img 
                  src={img} 
                  alt="Currency" 
                  className="w-[280px] md:w-[450px] aspect-video object-contain rounded-3xl bg-white/80 dark:bg-white/5 backdrop-blur-xl p-3 border border-white dark:border-white/10 shadow-md" 
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />

      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />
    </div>
  );
}

export default LandingPage;