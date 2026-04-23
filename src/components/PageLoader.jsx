import React, { useState, useLayoutEffect, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import loading from '../asset/Logo_CBP_Rupiah_Biru.png';

function PageLoader() {
  // Kita mulai dengan true agar saat komponen di-mount oleh key di App.jsx,
  // dia langsung menutup layar SEBELUM halaman baru sempat muncul.
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Matikan loading setelah 1 detik
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          // Initial 1 agar tidak ada jeda transparansi sama sekali (PENTING!)
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F8FAFC] dark:bg-[#051329] pointer-events-auto"
        >
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.9, 1, 0.9] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-400/30 blur-3xl rounded-full scale-150 -z-10" />
            <img 
              src={loading} 
              alt="RupiahKu Loading" 
              className="w-28 h-28 md:w-36 md:h-36 object-contain drop-shadow-2xl" 
            />
          </motion.div>

          <div className="mt-10 flex flex-col items-center gap-3">
            <span className="text-blue-800 dark:text-blue-300 font-black tracking-[0.5em] uppercase text-xs md:text-sm">
              RupiahKu
            </span>
            <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-bounce" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default PageLoader;