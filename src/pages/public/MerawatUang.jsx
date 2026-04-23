import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, AlertTriangle, CheckCircle2, Building2, Banknote } from 'lucide-react';
import fotomerawat from "../../asset/dummy.png"
import menyimpanuang from "../../asset/menyimpanuang.png"
import gedungbi from "../../asset/gedungbi.jpeg";

function MerawatUang() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const sections = [
    {
      title: "Cara Merawat Uang Rupiah",
      icon: <Wallet className="w-8 h-8 text-blue-500" />,
      items: [
        "Simpan uang di dompet agar tidak terlipat-lipat, lusuh, atau rusak",
        "Jangan membasahi, mencoret, meremas, atau men-stapler uang",
        "Jaga kebersihan uang agar ciri aslian tetap terlihat jelas"
      ],
      image: fotomerawat
    },
    {  
      title: "Cara Menyimpan Uang yang Benar",
      icon: <CheckCircle2 className="w-8 h-8 text-green-500" />,
      items: [
        "Gunakan dompet yang pas untuk uang kertas",
        "Simpan di tempat yang bersih dan kering",
        "Gunakan dompet khusus untuk koin"
      ],
      image: menyimpanuang
    },
    {
      title: "Peran Bank Indonesia",
      icon: <Building2 className="w-8 h-8 text-purple-500" />,
      items: [
        "Bekerja sama dengan bank untuk distribusi uang",
        "Memastikan kualitas uang tetap baik",
        "Melakukan penukaran uang rusak"
      ],
      image: gedungbi
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20 pb-12 font-sans">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 px-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
          Merawat Uang Rupiah
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Mari belajar cara merawat uang Rupiah dengan benar agar tetap bersih dan terjaga kualitasnya!
        </p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4"
      >
        {sections.map((section, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  {section.icon}
                  <h2 className="text-2xl font-bold text-gray-900">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-4 text-xl">
                  {section.items.map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.2 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="relative h-[300px] md:h-auto">
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        ))}

        {/* Dampak dan Manfaat */}
        <motion.div
          variants={itemVariants}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          <div className="bg-red-50 p-8 rounded-2xl border-2 border-red-100">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-red-500" />
              <h2 className="text-2xl font-bold text-gray-900">
                Risiko Tidak Merawat Uang
              </h2>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-red-600">•</span>
                <span className="text-gray-700">Uang cepat rusak dan tidak layak edar</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-red-600">•</span>
                <span className="text-gray-700">Menyulitkan Bank Indonesia menjaga kualitas uang</span>
              </li>
            </ul>
          </div>

          <div className="bg-green-50 p-8 rounded-2xl border-2 border-green-100">
            <div className="flex items-center gap-3 mb-6">
              <Banknote className="w-8 h-8 text-green-500" />
              <h2 className="text-2xl font-bold text-gray-900">
                Manfaat Merawat Uang
              </h2>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-green-600">•</span>
                <span className="text-gray-700">Usia uang menjadi lebih panjang</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600">•</span>
                <span className="text-gray-700">Tanda keaslian uang tetap terjaga</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600">•</span>
                <span className="text-gray-700">Meningkatkan kepercayaan masyarakat</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center bg-blue-900 text-white p-8 rounded-2xl"
        >
          <h2 className="text-2xl font-bold mb-4">
            Mari Jaga Uang Rupiah Kita!
          </h2>
          <p className="text-blue-100">
            Dengan merawat uang Rupiah, kita ikut menjaga simbol negara Indonesia.
          </p>
        </motion.div>
      </motion.div>
        <p className="opacity-50 pl-20 pt-10"> <i>Referensi: Buku 1-Seri Cinta Rupiah 250322</i> </p>
    </div>
  );
}

export default MerawatUang;