import React from 'react';
import { motion } from 'framer-motion';
import {Calculator,Scale,Repeat,PiggyBank,ArrowRightLeft,Store,Clock,DollarSign,Building,} from 'lucide-react';

function FungsiUang() {
  const functions = [
    {
      title: "Satuan Hitung",
      icon: <Calculator className="w-8 h-8 text-blue-500" />,
      description: "Uang sebagai satuan ukuran yang menentukan nilai dari berbagai jenis barang dan jasa",
      points: [
        "Memudahkan penilaian barang dan jasa",
        "Memungkinkan pertukaran barang yang berbeda secara fisik",
        "Menjadi standar pengukuran nilai",
        "Memudahkan transaksi modern"
      ],
      color: "from-blue-50 to-blue-100",
      icon2: <Scale className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Penyimpan Nilai",
      icon: <PiggyBank className="w-8 h-8 text-green-500" />,
      description: "Uang dapat menyimpan nilai dari masa sekarang ke masa mendatang",
      points: [
        "Mengalihkan daya beli antar waktu",
        "Menjadi pilihan simpanan kekayaan",
        "Memungkinkan jual-beli di masa depan",
        "Alternatif investasi selain aset fisik"
      ],
      color: "from-green-50 to-green-100",
      icon2: <Clock className="w-6 h-6 text-green-500" />
    }
  ];

  const barterExample = {
    title: "Keterbatasan Sistem Barter",
    story: {
      character: "Ahmad",
      item1: "seekor ayam",
      need: "garam",
      challenge: "harus mencari orang yang mau menukar garam dengan ayam",
      conclusion: "Kondisi ini terlalu kaku dan sulit dipenuhi"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 pt-20">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 px-4"
      >

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Fungsi Uang dalam Kehidupan
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Memahami peran penting uang sebagai satuan hitung dan penyimpan nilai
        </p>
      </motion.div>

      {/* Main Functions */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-2 gap-8">
          {functions.map((func, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`bg-gradient-to-br ${func.color} rounded-2xl p-8 shadow-xl`}
            >
              <div className="flex items-center gap-3 mb-6">
                {func.icon}
                <h2 className="text-2xl font-bold">{func.title}</h2>
              </div>
              <p className="text-gray-700 mb-6">{func.description}</p>
              <ul className="space-y-4">
                {func.points.map((point, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    {func.icon2}
                    <span className="text-gray-700">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Barter System Limitations */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-4 mb-16"
      >
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-400 p-6">
            <div className="flex items-center gap-3">
              <Repeat className="w-8 h-8 text-white" />
              <h2 className="text-2xl font-bold text-white">{barterExample.title}</h2>
            </div>
          </div>
          
          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ x: -50 }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                className="bg-yellow-50 p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Store className="w-6 h-6 text-yellow-500" />
                  Contoh Kasus Barter
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {barterExample.story.character} memiliki {barterExample.story.item1} dan
                  membutuhkan {barterExample.story.need}. Dia {barterExample.story.challenge}.
                </p>
              </motion.div>

              <motion.div
                initial={{ x: 50 }}
                whileInView={{ x: 0 }}
                viewport={{ once: true }}
                className="bg-green-50 p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <ArrowRightLeft className="w-6 h-6 text-green-500" />
                  Solusi dengan Uang
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Dengan uang, seseorang dapat langsung membeli barang yang dibutuhkan
                  tanpa harus mencari orang yang mau menukar barang yang dimiliki.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-blue-100 to-green-100 py-16 mb-16"
      >
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 flex items-center justify-center gap-2">
            <Building className="w-8 h-8 text-blue-500" />
            Manfaat Uang dalam Perekonomian Modern
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: <Scale className="w-12 h-12 text-blue-500" />,
                title: "Pengukuran Nilai",
                description: "Memudahkan penentuan nilai barang dan jasa secara terukur"
              },
              {
                icon: <PiggyBank className="w-12 h-12 text-purple-500" />,
                title: "Penyimpanan Kekayaan",
                description: "Menjadi alat penyimpan nilai yang praktis dan efisien"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <div className="flex justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
      <p className="opacity-50"> <i>Referensi: Buku 3-Seri Paham Rupiah 250322</i> </p>
    </div>
  );
}

export default FungsiUang;