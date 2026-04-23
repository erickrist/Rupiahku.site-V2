import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {Coins,History, Flag,AlertTriangle,BookOpen,Building2,ChevronLeft,ChevronRight,Landmark,Banknote} from 'lucide-react';
import dejavasche from "../../asset/dejavache.jpeg";
import dainippon from "../../asset/dainippon.jpeg";
import ori from "../../asset/ORI.jpg";

function SatuMataUang() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const historicalImages = [
    {
      url: dejavasche,
      title: "De Javasche Bank",
      description: "Uang kertas De Javasche Bank, sisa zaman kolonial Belanda"
    },
    {
      url: dainippon,
      title: "Uang Pendudukan Jepang",
      description: "Dai Nippon emisi 1943 dengan pecahan bernilai 100 Rupiah"
    },
    {
      url: ori,
      title: "ORI Pertama",
      description: "Oeang Republik Indonesia pertama yang beredar 30 Oktober 1946"
    }
  ];

  const sejarahRupiah = [
    {
      year: "2 Oktober 1945",
      title: "Maklumat Pemerintah RI",
      description: "Pemerintah menetapkan uang NICA tidak berlaku dan memberlakukan empat jenis mata uang sebagai alat pembayaran sah.",
      icon: <Flag className="w-6 h-6 text-red-500" />
    },
    {
      year: "7 November 1945",
      title: "Pembentukan Panitia",
      description: "Menteri Keuangan A.A Maramis membentuk Panitia Penyelenggara Pencetakan Uang Kertas Republik Indonesia.",
      icon: <Building2 className="w-6 h-6 text-blue-500" />
    },
    {
      year: "Januari 1946",
      title: "Pencetakan ORI",
      description: "Pencetakan ORI dimulai di Jakarta, kemudian dipindah ke Yogyakarta, Surakarta, Malang, dan Ponorogo.",
      icon: <Banknote className="w-6 h-6 text-green-500" />
    },
    {
      year: "30 Oktober 1946",
      title: "ORI Mulai Beredar",
      description: "ORI pertama kali beredar dengan tanda tangan Menteri Keuangan A.A Maramis.",
      icon: <Coins className="w-6 h-6 text-yellow-500" />
    },
    {
      year: "1950",
      title: "Rupiah Sebagai Mata Uang Tunggal",
      description: "Pemerintah RIS menetapkan Rupiah sebagai satu-satunya alat pembayaran yang sah.",
      icon: <Landmark className="w-6 h-6 text-purple-500" />
    }
  ];

  const sections = [
    {
      title: "Pentingnya Satu Mata Uang",
      icon: <Landmark className="w-8 h-8 text-blue-500" />,
      points: [
        "Indonesia adalah negara besar dengan latar belakang sosial budaya dan ekonomi berbeda",
        "Mata uang tunggal menjaga kestabilan Rupiah",
        "Memungkinkan penanganan krisis keuangan, deflasi atau inflasi secara otonomi",
        "Memberikan otonomi untuk mengalirkan modal sesuai peraturan"
      ],
      color: "from-blue-50 to-blue-100"
    },
    {
      title: "Tantangan Multi Currency",
      icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
      points: [
        "Memerlukan upaya politik dan ekonomis yang kuat untuk menjaga kedaulatan",
        "Potensi selisih nilai tukar antar mata uang",
        "Kesulitan mengontrol peredaran uang di masyarakat",
        "Tantangan dalam merumuskan kebijakan moneter"
      ],
      color: "from-red-50 to-red-100"
    }
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === historicalImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? historicalImages.length - 1 : prev - 1
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-blue-50 pt-20 font-sans">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 px-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Satu Negara, Satu Mata Uang
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Sejarah dan pentingnya Rupiah sebagai mata uang tunggal Indonesia
        </p>
      </motion.div>

      {/* Historical Images Carousel */}
      <div className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-2">
          <History className="w-8 h-8 text-blue-500" />
          Sejarah Rupiah
        </h2>
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[16/9] rounded-xl overflow-hidden"
            >
              <img
                src={historicalImages[currentImageIndex].url}
                alt={historicalImages[currentImageIndex].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-xl font-bold mb-2">
                  {historicalImages[currentImageIndex].title}
                </h3>
                <p className="text-white/90">
                  {historicalImages[currentImageIndex].description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>
        </div>
      </div>

      {/* Timeline Section */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200" />
          <div className="space-y-12">
            {sejarahRupiah.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex items-center ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                <div className="w-1/2 px-6">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-6 rounded-xl shadow-lg"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      {event.icon}
                      <h3 className="text-xl font-bold">{event.title}</h3>
                    </div>
                    <p className="text-gray-600">{event.description}</p>
                  </motion.div>
                </div>
                <div className="relative flex items-center justify-center w-8 h-8">
                  <div className="absolute w-4 h-4 bg-blue-500 rounded-full" />
                  <div className="absolute w-8 h-8 bg-blue-200 rounded-full animate-ping" />
                </div>
                <div className="w-1/2 px-6">
                  <div className="text-2xl font-bold text-blue-500">{event.year}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Sections */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-2 gap-8">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`bg-gradient-to-br ${section.color} rounded-2xl p-8 shadow-xl`}
            >
              <div className="flex items-center gap-3 mb-6">
                {section.icon}
                <h2 className="text-2xl font-bold">{section.title}</h2>
              </div>
              <ul className="space-y-4">
                {section.points.map((point, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </span>
                    <span className="text-gray-700">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quote Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-blue-100 to-blue-200 py-16 mb-16"
      >
        <div className="max-w-4xl mx-auto px-4 text-center">
          <BookOpen className="w-12 h-12 text-blue-500 mx-auto mb-6" />
          <blockquote className="text-xl md:text-2xl text-gray-800 italic mb-4">
            "Besok tanggal 30 Oktober 1946 adalah suatu hari yang mengandung sejarah bagi tanah air kita. Rakyat kita menghadapi penghidupan baru. Besok mulai beredar Oeang Republik Indonesia sebagai satu-satunya alat pembayaran yang sah."
          </blockquote>
          <p className="text-gray-600">- Wakil Presiden Mohammad Hatta, 29 Oktober 1946</p>
        </div>
      </motion.div>
      <p className="opacity-50"> <i>Referensi: Buku 2-Seri Bangga Rupiah 250322</i><br/>https://www.bi.go.id/id/rupiah/gambar-uang/Default.aspx </p>
    </div>
  );
}

export default SatuMataUang;