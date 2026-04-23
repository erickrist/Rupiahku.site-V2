import React from 'react';
import { motion } from 'framer-motion';
import { Star, Flag,  Ban as Bank, GalleryVertical, Ship, HeartHandshake, Coins,  Home } from 'lucide-react';
import gedungbi2 from "../../asset/gedungbi2.jpeg";
import wilayahindonesia from "../../asset/Fotolanding.png"

function SimbolKedaulatan() {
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

  const mainSections = [
    {
      title: "Otoritas Pencipta Uang",
      icon: <Home className="w-8 h-8 text-blue-500" />,
      description: "Bank Indonesia adalah bank sentral yang memiliki tugas khusus mengatur sistem pembayaran dan menjaga kestabilan Rupiah. Mereka bekerja keras agar Rupiah tetap kuat dan terpercaya!",
      points: [
        "Satu-satunya yang berwenang mengeluarkan, mengedarkan, dan pencabutan/penarikan Rupiah",
        "Bekerja sama dengan Perusahaan Umum Percetakan Uang Republik Indonesia(PERURI) untuk mencetak uang",
        "Melaporkan pengelolaan Rupiah ke DPR setiap 3 bulan",
        "Mengawasi peredaran Rupiah di seluruh Indonesia"
      ],
      image: gedungbi2
    },
    {
      title: "Rupiah Melambangkan Wilayah Indonesia",
      icon: <Flag className="w-8 h-8 text-red-500" />,
      description: "Rupiah adalah mata uang resmi Indonesia yang diatur dalam UUD 1945. Penggunaannya wajib di seluruh wilayah NKRI sebagai bukti kedaulatan negara!",
      points: [
        "Wajib digunakan untuk semua transaksi di Indonesia",
        "Berlaku untuk WNI dan WNA di wilayah NKRI",
        "Ada sanksi bagi yang menolak menggunakan Rupiah",
        "Menjadi simbol kemandirian ekonomi Indonesia"
      ],
      image: wilayahindonesia
    },
  ];

  const funFacts = [
    {
      icon: <Ship className="w-8 h-8 text-blue-300" />,
      title: "Petualangan Rupiah",
      content: "TNI AL membantu Bank Indonesia mengantar Rupiah ke pulau-pulau terpencil. Seperti misi rahasia yang keren!"
    },
    {
      icon: <HeartHandshake className="w-8 h-8 text-pink-300" />,
      title: "Rupiah Pemersatu",
      content: "Rupiah adalah satu-satunya mata uang yang sah di Indonesia, menyatukan lebih dari 17.000 pulau!"
    },
    {
      icon: <Coins className="w-8 h-8 text-yellow-300" />,
      title: "Denda Menolak Rupiah",
      content: "Ada denda sampai Rp200 juta bagi yang menolak Rupiah. Wow, besar sekali ya!"
    }
  ];

  const activities = [
    {
      title: "Mari Mengenal Rupiah",
      description: "Yuk, pelajari tentang Rupiah:",
      tasks: [
        "Cari tahu tentang Bank Indonesia",
        "Pelajari sejarah Rupiah",
        "Kenali tanda-tanda keaslian Rupiah",
        "Pahami pentingnya menggunakan Rupiah"
      ]
    },
    {
      title: "Ayo Jaga Rupiah",
      description: "Cara kita mendukung Rupiah:",
      tasks: [
        "Selalu gunakan Rupiah untuk transaksi",
        "Jaga uang Rupiah tetap bersih dan rapi",
        "Laporkan jika menemukan Rupiah palsu",
        "Bangga menggunakan Rupiah"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20 font-sans">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 px-4"
      >
        <div className="flex justify-center mb-6">
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
          Rupiah Sebagai Simbol Kedaulatan 
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Bank Indonesia dan Pemerintah bekerja sama menjaga Rupiah sebagai simbol kedaulatan negara dan alat pembayaran yang sah di seluruh wilayah Indonesia.
        </p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 text-xl"
      >
        {mainSections.map((section, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-[1.02] transition-all duration-300"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  {section.icon}
                  <h2 className="text-2xl font-bold text-gray-900">
                    {section.title}
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 text-lg">{section.description}</p>
                <ul className="space-y-4">
                  {section.points.map((point, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.2 }}
                      className="flex items-start gap-3"
                    >
                      <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{point}</span>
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

        {/* Fun Facts */}
        <motion.div
          variants={itemVariants}
          className="mb-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2 justify-center">
            <GalleryVertical className="w-8 h-8" />
            Fakta Seru Tentang Rupiah
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {funFacts.map((fact, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-lg rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  {fact.icon}
                  <h3 className="font-bold text-lg">{fact.title}</h3>
                </div>
                <p className="text-white/90">
                  {fact.content}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Activities Section */}
        <motion.div
          variants={itemVariants}
          className="mb-16 grid md:grid-cols-2 gap-8"
        >
          {activities.map((activity, index) => (
            <div key={index} className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold text-blue-900 mb-4">{activity.title}</h3>
              <p className="text-gray-700 mb-4">{activity.description}</p>
              <ul className="space-y-3">
                {activity.tasks.map((task, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-sm">
                      {idx + 1}
                    </div>
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
        <p className="opacity-50 "> <i>Referensi: Buku 2-Seri Bangga Rupiah 250322</i></p>
      </motion.div>
    </div>
  );
}

export default SimbolKedaulatan;