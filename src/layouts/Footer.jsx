import React from "react";
import { useLocation } from "react-router-dom";
import Logo from "../asset/rupiahkuu.png";
import Logobi from "../asset/Logo BI Biru.png";
import LogoCBP from "../asset/Logo_CBP_Rupiah_Biru.png";

function Footer() {
  const location = useLocation();

  if (["/login", "/register", "/quiz"].includes(location.pathname)) return null;

  return (
    // PERBAIKAN: Menambahkan bg-white/90 (terang) dan dark:bg-[#051329] (gelap) 
    // Persis seperti warna Header agar serasi dan menyatu!
    <footer className="relative bg-white/90 dark:bg-[#051329] backdrop-blur-xl border-t border-slate-200 dark:border-white/10 transition-colors duration-500 overflow-hidden">
      
      {/* Garis Aksen Biru di atas Footer */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="flex flex-col items-center justify-center text-center relative z-10">
          
          {/* Bagian Logo */}
          <div className="flex flex-row items-center justify-center gap-4 md:gap-8 mb-6">
            <img 
              src={Logo} 
              alt="RupiahKu" 
              className="w-12 h-12 md:w-16 md:h-16 object-contain" 
            />
            <div className="h-8 md:h-12 w-px bg-slate-300 dark:bg-white/20" />
            <img 
              src={Logobi} 
              alt="Bank Indonesia" 
              className="w-28 md:w-40 h-auto object-contain brightness-100 dark:brightness-150" 
            />
            <div className="h-8 md:h-12 w-px bg-slate-300 dark:bg-white/20" />
            <img 
              src={LogoCBP} 
              alt="Bank Indonesia" 
              className="w-24 md:w-32 h-auto object-contain brightness-100 dark:brightness-150" 
            />
          </div>

          {/* Bagian Teks (Sudah diset text-slate-900 untuk terang, text-white untuk gelap) */}
          <div className="max-w-2xl space-y-2">
            <p className="text-slate-900 dark:text-white text-sm md:text-base font-bold transition-colors">
              ©2026 <span className="text-blue-700 dark:text-blue-400">RupiahKu</span> | Bank Indonesia
            </p>
            
            <p className="text-slate-600 dark:text-blue-100 text-xs md:text-sm leading-relaxed transition-colors">
              Mengenal, Mencintai, dan Bangga pada Rupiah sebagai Simbol Kedaulatan Negara.
            </p>
            
            <div className="pt-4 mt-2 border-t border-slate-200 dark:border-white/10 inline-block px-12">
              <p className="text-slate-500 dark:text-blue-300 font-bold text-[10px] md:text-[11px] uppercase tracking-[0.4em]">
                Teknologi Pendidikan UNNES
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </footer>
  );
}

export default Footer;