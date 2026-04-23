import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {Crown,Flag,MapPin,Star,Banknote,Users,GalleryHorizontalEnd,ChevronLeft,ChevronRight} from 'lucide-react';

import garuda1 from "../../asset/garuda1.png";
import globeindonesia from "../../asset/globeindonesia.jpg"
import sukarnohatta from "../../asset/Sukarno.png";
import pahlawan50 from "../../asset/pahlawan50.png";
import pahlawan20 from "../../asset/pahlawan20.png";
import pahlawan10 from "../../asset/pahlawan10.png";
import pahlawan5 from "../../asset/pahlawan5.png";
import pahlawan1 from "../../asset/pahlawan1.png";
import pahlawan2 from "../../asset/pahlawan2.png";
import satubelakang from "../../asset/1belakang.jpg";
import bandaneira from "../../asset/bandaneira.jpg";
import taritifa from "../../asset/taritifa.jpeg";
import anggreklarat from "../../asset/anggreklarat.jpeg";
import daubelakang from "../../asset/2belakang.jpg";
import ngaraisianok from "../../asset/ngaraisianok.jpeg";
import taripiring from "../../asset/taripiring.jpg";
import jeumpa from "../../asset/jeumpa.jpeg";
import limabelakang from "../../asset/5belakang.jpg";
import sedapmalam from "../../asset/sedapmalam.jpeg";
import gunungbromo from "../../asset/gunungbromo.jpeg";
import tarigambyong from "../../asset/tarigambyong.jpeg";
import sepuluhbelakang from "../../asset/10belakang.jpg";
import cempaka from "../../asset/cempaka.jpeg";
import wakatobi from "../../asset/wakatobi.jpeg";
import taripakarena from "../../asset/taripakarena.jpeg";
import duapuluhbelakang from "../../asset/20belakang.jpg";
import anggrekhitam from "../../asset/anggrekhitam.jpeg";
import derawan from "../../asset/derawan.jpeg";
import tarigong from "../../asset/tarigong.jpeg";
import limapuluhbelakang from "../../asset/50belakang.jpg";
import jepunbali from "../../asset/jepunbali.jpeg";
import tarilenong from "../../asset/tarilenong.jpg";
import pulaukomodo from "../../asset/pulaukomodo.jpeg";
import seratusbelakang from "../../asset/100belakang.jpg";
import anggrekbulan from "../../asset/anggrekbulan.jpeg";
import rajaampat from "../../asset/rajaampat.jpeg";
import taritopeng from "../../asset/taritopeng.jpg";


function IdentitasBangsa() {
  const [[page, direction], setPage] = useState([0, 0]);
  const [currentCulturalGroup, setCurrentCulturalGroup] = useState(0);

  const culturalData = [
    {
      groupImage: satubelakang,
      spots: [
        {
          name: "Banda Neira",
          type: "Keindahan Alam",
          region: "Kepulauan Banda",
          image: bandaneira,
        },
        {
          name: "Tari Tifa",
          type: "Tarian Tradisional",
          region: "Papua dan Maluku",
          image: taritifa,
        },
        {
          name: "Bunga Anggrek Larat",
          type: "Bunga",
          region: " Kepulauan Tanimbar",
          image: anggreklarat,
        },
      ],
    },
    {
      groupImage: daubelakang,
      spots: [
        {
          name: "Ngarai Sianok",
          type: "Keindahan Alam",
          region: "Sumatera Barat",
          image: ngaraisianok,
        },
        {
          name: "Tari Piring",
          type: "Tarian Tradisional",
          region: "Mingangkabau",
          image: taripiring,
        },
        {
          name: "Bunga Jeumpa",
          type: "Bunga",
          region: " Aceh",
          image: jeumpa,
        },
      ],
    },
    {
      groupImage: limabelakang,
      spots: [
        {
          name: "Gunung Bromo",
          type: "Keindahan Alam",
          region: "Jawa Timur",
          image: gunungbromo,
        },
        {
          name: "Tari Gambyong",
          type: "Tarian Tradisional",
          region: "Surakarta",
          image: tarigambyong,
        },
        {
          name: "Sedap Malam",
          type: "Bunga",
          region: "Jawa Timur",
          image: sedapmalam,
        },
      ],
    },
    {
      groupImage: sepuluhbelakang,
      spots: [
        {
          name: "Taman Nasional Wakatobi",
          type: "Keindahan Alam",
          region: "Sulawesi Tenggara",
          image: wakatobi,
        },
        {
          name: "Tari Pakarena",
          type: "Tarian Tradisional",
          region: "Sulawesi Selatan",
          image: taripakarena,
        },
        {
          name: "Cempaka Hutan Kasar",
          type: "Bunga",
          region: "Sulawesi",
          image: cempaka,
        },
      ],
    },
    {
      groupImage: duapuluhbelakang,
      spots: [
        {
          name: " Derawan",
          type: "Keindahan Alam",
          region: "Kalimantan Timur",
          image: derawan,
        },
        {
          name: "Tari Gong",
          type: "Tarian Tradisional",
          region: "Kalimantan Timur",
          image: tarigong,
        },
        {
          name: "Anggrek Hitam",
          type: "Bunga",
          region: "Kalimantan",
          image: anggrekhitam,
        },
      ],
    },
    {
      groupImage: limapuluhbelakang,
      spots: [
        {
          name: "Taman Nasional Komodo",
          type: "Keindahan Alam",
          region: "Nusa Tenggara Timur",
          image: pulaukomodo,
        },
        {
          name: "Tari Legong",
          type: "Tarian Tradisional",
          region: "Bali",
          image: tarilenong,
        },
        {
          name: "Jepun Bali",
          type: "Bunga",
          region: "Bali",
          image: jepunbali,
        },
      ],
    },
    {
      groupImage: seratusbelakang,
      spots: [
        {
          name: "Raja Ampat,",
          type: "Keindahan Alam",
          region: "Papua",
          image: rajaampat,
        },
        {
          name: "Tari Topeng Betawi",
          type: "Tarian Tradisional",
          region: "Betawi",
          image: taritopeng,
        },
        {
          name: "Anggrek Bulan",
          type: "Bunga",
          region: "Ambon",
          image: anggrekbulan,
        },
      ],
    },
  ];

  const heroes = [
    {
      name: "Soekarno-Hatta",
      image: sukarnohatta,
      description: "Proklamator kemerdekaan Indonesia ",
      denomination: "Rp100.000"
    },
    {
      name: "Ir. h. djuanda kartawidjaja",
      image: pahlawan50,
      description: "Deklarasi Djuanda tahun 1957",
      denomination: "Rp50.000"
    },
    {
      name: "Dr. G.S.S.J. Ratulangi",
      image: pahlawan20,
      description: "Menyebarkan berita proklamasi kemerdekaan Indonesia",
      denomination: "Rp20.000"
    },
    {
      name: "Frans Kaisiepo",
      image: pahlawan10,
      description: "Usahanya seumur hidup untuk mempersatukan Irian Barat dengan Indonesia",
      denomination: "Rp10.000"
    },
    {
      name: "Dr. K.H. Idham Chalid",
      image: pahlawan5,
      description: "Tokoh bangsa, tokoh agama, tokoh organisasi besar Islam Nahdlatul Ulama (NU) ",
      denomination: "Rp5.000"
    },
    {
      name: "Mohammad Hoesni Thamrin",
      image: pahlawan2,
      description: "mendirikan Perkoempoelan Kaoem Betawi dan Partai Indonesia Raya (Parindra) ",
      denomination: "Rp2.000"
    },
    {
      name: "Tjut Meutia",
      image: pahlawan1,
      description: "Menjaga kemerdekaan Aceh dan perlawanan terhadap penjajahan Belanda ",
      denomination: "Rp1.000"
    },
  ];

  const paginate = (newDirection) => {
    const newPage = page + newDirection;
    if (newPage >= 0 && newPage < heroes.length) {
        setPage([newPage, newDirection]);
    }
  };

  const navigateCulturalGroup = (direction) => {
    const newGroup = currentCulturalGroup + direction;
    if (newGroup >= 0 && newGroup < culturalData.length) {
      setCurrentCulturalGroup(newGroup);
    }
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const sections = [
    {
      title: "Simbol Garuda Pancasila",
      icon: <Crown className="w-8 h-8 text-yellow-500" />,
      content: [
        "Garuda adalah burung gagah yang jadi lambang negara kita",
        "Bulu-bulunya punya arti spesial: 17-8-1945",
        "Membawa perisai dengan 5 simbol Pancasila",
        "Cakarnya menggenggam pita bertuliskan 'Bhinneka Tunggal Ika'"
      ],
      image: garuda1,
      color: "from-yellow-50 to-amber-100"
    },
    {
      title: "Negara Kesatuan Republik Indonesia",
      icon: <Flag className="w-8 h-8 text-red-500" />,
      content: [
        "Terdiri dari 17.491 pulau yang indah",
        "Punya 34 provinsi dengan budaya unik",
        "Terletak di antara dua benua dan dua samudera(Asia dan Australia)",
        "Negara kepulauan terbesar di dunia"
      ],
      image: globeindonesia,
      color: "from-red-50 to-rose-100"
    }
  ];

  

  const variants = {
    enter: (direction) => ({
        x: direction > 0 ? 1000 : -1000,
        opacity: 0
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1
    },
    exit: (direction) => ({
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0
    })
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-red-50 pt-20 font-sans">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 px-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="flex  p-4 rounded-full mb-6"
        >
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800 mb-0 pb-2 ">
         Rupiah Sebagai Identitas 
        </h2>
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800 mb-0 ">
         &
        </h2>
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800 mb-0 pb-2 ">
         Karakteristik Bangsa Indonesia 
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Mari mengenal lebih dekat simbol kedaulatan dan jati diri bangsa kita
        </p>
      </motion.div>

      {/* Main Sections */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-2 gap-8 ">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className={`bg-gradient-to-br ${section.color} rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-4">
                {section.icon}
                <h2 className="text-xl font-bold">{section.title}</h2>
              </div>
              <div className="mb-0 h-48  overflow-hidden rounded-xl ">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  src={section.image}
                  alt={section.title}
                  className="w-full h-full "
                />
              </div>
              <ul className="space-y-2">
                {section.content.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-2"
                  >
                    <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Pahlawan Gallery - Updated to Carousel */}
      <div className="bg-gradient-to-r from-blue-100 to-purple-200 py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-2">
            <Users className="w-8 h-8 text-red-500" />
            Pahlawan di Uang Kita
          </h2>
          
          <div className="relative h-[500px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="absolute w-full max-w-2xl"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-lg">
                  <div className="h-64 overflow-hidden">
                    <img
                      src={heroes[page].image}
                      alt={heroes[page].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-4">{heroes[page].name}</h3>
                    <p className="text-gray-600 text-lg mb-4">{heroes[page].description}</p>
                    <div className="flex items-center gap-2 text-green-600 text-lg">
                      <Banknote className="w-6 h-6" />
                      <span>{heroes[page].denomination}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Desktop Navigation Buttons */}
            <div className="hidden md:flex absolute w-full justify-between px-4 z-10" style={{ left: '-80px', right: '-80px', width: 'calc(100% + 160px)' }}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(-1)}
                className={`bg-white p-3 rounded-full shadow-lg ${page <= 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                disabled={page <= 0}
              >
                <ChevronLeft className="w-6 h-6 text-red-500" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(1)}
                className={`bg-white p-3 rounded-full shadow-lg ${page >= heroes.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                disabled={page >= heroes.length - 1}
              >
                <ChevronRight className="w-6 h-6 text-red-500" />
              </motion.button>
            </div>

            {/* Mobile Navigation Buttons */}
            <div className="flex md:hidden absolute bottom-[-60px] w-full justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(-1)}
                className={`bg-white p-3 rounded-full shadow-lg ${page <= 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                disabled={page <= 0}
              >
                <ChevronLeft className="w-6 h-6 text-red-500" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => paginate(1)}
                className={`bg-white p-3 rounded-full shadow-lg ${page >= heroes.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'}`}
                disabled={page >= heroes.length - 1}
              >
                <ChevronRight className="w-6 h-6 text-red-500" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Cultural Spots */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <div className="relative">
          <h2 className="text-3xl font-bold text-center mb-8 flex items-center justify-center gap-2">
            <GalleryHorizontalEnd className="w-8 h-8 text-red-500" />
            Keindahan Nusantara
          </h2>

          {/* Desktop Navigation Buttons */}
          <div className="hidden md:flex justify-between absolute top-1/2 -translate-y-1/2" style={{ left: '-80px', right: '-80px', width: 'calc(100% + 160px)' }}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigateCulturalGroup(-1)}
              className={`bg-white p-3 rounded-full shadow-lg ${
                currentCulturalGroup <= 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
              disabled={currentCulturalGroup <= 0}
            >
              <ChevronLeft className="w-6 h-6 text-red-500" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigateCulturalGroup(1)}
              className={`bg-white p-3 rounded-full shadow-lg ${
                currentCulturalGroup >= culturalData.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
              disabled={currentCulturalGroup >= culturalData.length - 1}
            >
              <ChevronRight className="w-6 h-6 text-red-500" />
            </motion.button>
          </div>

          {/* Mobile Navigation Buttons */}
          <div className="flex md:hidden justify-center gap-4 mb-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigateCulturalGroup(-1)}
              className={`bg-white p-3 rounded-full shadow-lg ${
                currentCulturalGroup <= 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
              disabled={currentCulturalGroup <= 0}
            >
              <ChevronLeft className="w-6 h-6 text-red-500" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigateCulturalGroup(1)}
              className={`bg-white p-3 rounded-full shadow-lg ${
                currentCulturalGroup >= culturalData.length - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-100'
              }`}
              disabled={currentCulturalGroup >= culturalData.length - 1}
            >
              <ChevronRight className="w-6 h-6 text-red-500" />
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCulturalGroup}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-10">
                {/* Foto utama */}
                <div className="w-full flex justify-center overflow-hidden rounded-xl shadow-lg mb-8">
                <img
                  src={culturalData[currentCulturalGroup].groupImage}
                  alt={`Group ${currentCulturalGroup + 1}`}
                  className="w-1/2 rounded-lg shadow-md group-hover:scale-105 transition-all duration-300 m-1"
                />
              </div>

                {/* Grid kartu */}
                <div className="grid md:grid-cols-3 gap-8">
                  {culturalData[currentCulturalGroup].spots.map((spot, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white rounded-xl overflow-hidden shadow-lg"
                    >
                      <div className="h-48 overflow-hidden relative">
                        <img
                          src={spot.image}
                          alt={spot.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">{spot.name}</h3>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-5 h-5" />
                          <span>{spot.region}</span>
                        </div>
                        <p className="text-gray-500 mt-2">{spot.type}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="opacity-50 pl-20"> <i>Referensi: Buku 2-Seri Bangga Rupiah 250322</i><br/>https://www.bi.go.id/id/rupiah/gambar-uang/Default.aspx </p>
      </div>
    </div>      
  );
}

export default IdentitasBangsa;