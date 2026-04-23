import React, {useState} from "react";
import { BookOpen, Coins, Shield, Eye, Lock, Banknote } from 'lucide-react';

// PERBAIKAN: Mengubah ../asset/ menjadi ../../asset/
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



function Inflasi() {
  const sections = [
    {
      title: "Apa itu Inflasi?",
      icon: <TrendingUp className="w-12 h-12 text-red-500" />,
      content: "Inflasi adalah ketika harga barang-barang naik secara terus-menerus dalam waktu yang lama. Bayangkan seperti balon yang terus membesar, harga-harga juga terus naik! 🎈",
      image: inflasifoto,
      imageAlt: "Ilustrasi kenaikan harga"
    },
    {
      title: "Apa yang Dihitung dalam Inflasi?",
      icon: < ChartBarBig className="w-12 h-12 text-red-500" />,
      subtitle: "Badan Pusat Statistik (BPS) menghitung inflasi dari 11 kelompok barang dan jasa:",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2400",
      imageAlt: "Perhitungan statistik",
      items: [
        { 
          icon: <ShoppingCart />, 
          text: "Makanan, minuman, dan tembakau",
          image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=2400"
        },
        { 
          icon: <Wallet />, 
          text: "Pakaian dan alas kaki",
          image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2400"
        },
        { 
          icon: <Building2 />, 
          text: "Rumah, air, listrik, dan bahan bakar",
          image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=2400"
        },
        { 
          icon: <PiggyBank />, 
          text: "Peralatan rumah tangga",
          image: peralatan
        },
        { 
          icon: <Users />, 
          text: "Kesehatan",
          image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=2400"
        },
        { 
          icon: <TrendingUp />, 
          text: "Transportasi",
          image: transportasi
        },
        { 
          icon: <Scale />, 
          text: "Informasi, komunikasi, jasa keuangan",
          image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=2400"
        },
        { 
          icon: <ShoppingCart />, 
          text: "Rekreasi, olahraga, budaya",
          image: rekreasi
        },
        { 
          icon: <Building2 />, 
          text: "Pendidikan",
          image: pendidikan
        },
        { 
          icon: <Wallet />, 
          text: "Restoran",
          image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2400"
        },
        { 
          icon: <Users />, 
          text: "Perawatan pribadi",
          image: perawatan
        }
      ]
    }
  ];

  const inflationTypes = [
    {
      title: "Berdasarkan Tingkat Keparahan",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=2400",
      imageAlt: "Grafik inflasi",
      types: [
        {
          name: "Inflasi Ringan",
          description: "Kenaikan harga di bawah 10% per tahun",
          color: "bg-green-100",
          icon: <ArrowUpCircle className="text-green-500" />,
          image: persensepuluh
        },
        {
          name: "Inflasi Sedang",
          description: "Kenaikan harga 10-25% per tahun",
          color: "bg-yellow-100",
          icon: <ArrowUpCircle className="text-yellow-500" />,
          image: persendualima
        },
        {
          name: "Inflasi Berat",
          description: "Kenaikan harga 25-100% per tahun",
          color: "bg-orange-100",
          icon: <ArrowUpCircle className="text-orange-500" />,
          image: persenseratus
        },
        {
          name: "Hiperinflasi",
          description: "Kenaikan harga lebih dari 100% per tahun",
          color: "bg-red-100",
          icon: <AlertTriangle className="text-red-500" />,
          image: persenlebihseratus
        }
      ]
    }
  ];

  const impacts = {
    positive: [
      {
        text: "Meningkatkan pendapatan nasional",
        image: pendapatan
      },
      {
        text: "Mendorong orang untuk bekerja, menabung, dan berinvestasi",
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&q=80&w=2400"
      },
      {
        text: "Mengurangi pengangguran",
        image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=2400"
      },
      {
        text: "Meningkatkan upah Kerja",
        image: upah
      }
    ],
    negative: [
      {
        text: "Harga barang-barang menjadi mahal",
        image: mahal
      },
      {
        text: "Biaya hidup meningkat",
        image: biayameningkat
      },
      {
        text: "Kesejahteraan masyarakat menurun",
        image: kesejahteraanmenurun
      },
      {
        text: "Biaya produksi mahal",
        image: produksi
      }
    ]
  };

  const tips = [
    {
      title: "Belanja dengan Bijak",
      description: "Beli barang yang benar-benar dibutuhkan saja",
      icon: <ShoppingCart className="w-6 h-6" />,
      image: bijak
    },
    {
      title: "Cinta Produk Indonesia",
      description: "Pilih produk buatan Indonesia daripada barang impor",
      icon: <Users className="w-6 h-6" />,
      image: love
    },
    {
      title: "Rajin Menabung",
      description: "Sisihkan uang untuk ditabung setiap dapat uang jajan",
      icon: <PiggyBank className="w-6 h-6" />,
      image: nabung
    },
  ];

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 px-4"
      >
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Mengenal Inflasi
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Yuk, belajar tentang inflasi dan bagaimana cara menghadapinya! 💰
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Basic Concept */}
        {sections.map((section, index) => (
          <motion.section
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-red-50 p-3 rounded-full">
                      {section.icon}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {section.title}
                    </h2>
                  </div>
                  
                  {section.content && (
                    <p className="text-lg text-gray-700 mb-6">{section.content}</p>
                  )}
                </div>
                <div className="relative h-64 rounded-xl overflow-hidden">
                  <img
                    src={section.image}
                    alt={section.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {section.items && (
                <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.items.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-blue-50 rounded-xl overflow-hidden"
                    >
                      <div className="h-48 relative">
                        <img
                          src={item.image}
                          alt={item.text}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 flex items-center gap-3">
                        <div className="text-blue-500">
                          {item.icon}
                        </div>
                        <span className="text-gray-700">{item.text}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.section>
        ))}

        {/* Inflation Types */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Jenis-Jenis Inflasi
          </h2>
          {inflationTypes.map((category, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl p-8 mb-8">
              <div className="mb-8 relative h-64 rounded-xl overflow-hidden">
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-6">
                {category.title}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.types.map((type, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className={`${type.color} rounded-xl overflow-hidden`}
                  >
                    <div className="h-48 relative">
                      <img
                        src={type.image}
                        alt={type.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        {type.icon}
                        <h4 className="font-bold text-gray-900">{type.name}</h4>
                      </div>
                      <p className="text-gray-700">{type.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.section>

        {/* Impacts */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Dampak Inflasi
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50 rounded-2xl shadow-xl overflow-hidden">
              <h3 className="text-xl font-bold text-green-800 p-8 flex items-center gap-2">
                <ArrowUpCircle className="w-6 h-6" />
                Dampak Positif
              </h3>
              <div className="space-y-4 p-8">
                {impacts.positive.map((impact, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-xl overflow-hidden"
                  >
                    <div className="h-48 relative mb-4">
                      <img
                        src={impact.image}
                        alt={impact.text}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <ChevronRight className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{impact.text}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="bg-red-50 rounded-2xl shadow-xl overflow-hidden">
              <h3 className="text-xl font-bold text-red-800 p-8 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6" />
                Dampak Negatif
              </h3>
              <div className="space-y-4 p-8">
                {impacts.negative.map((impact, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-xl overflow-hidden"
                  >
                    <div className="h-48 relative mb-4">
                      <img
                        src={impact.image}
                        alt={impact.text}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <ChevronRight className="w-5 h-5 text-red-500" />
                      <span className="text-gray-700">{impact.text}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Tips Section */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl shadow-xl p-8 text-white">
            <h2 className="text-2xl font-bold text-center mb-8">
              Apa yang Bisa Kita Lakukan?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {tips.map((tip, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden"
                >
                  <div className="h-60 relative">
                    <img
                      src={tip.image}
                      alt={tip.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      {tip.icon}
                      <h3 className="font-bold">{tip.title}</h3>
                    </div>
                    <p className="text-white/90">{tip.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
        <p className="opacity-50"> <i>Referensi: Buku 3-Seri Paham Rupiah 250322</i></p>
      </div>
    </div>
  );
}

export default Inflasi;