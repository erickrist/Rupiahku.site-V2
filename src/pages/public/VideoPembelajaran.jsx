import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X,  MonitorPlay } from 'lucide-react';

const videos = [
  {
    title: "CINTA, BANGGA, PAHAM",
    url: "https://www.youtube.com/embed/g1ubYWafc8Q",
    description: "Video Pembelajaran tentang cinta, bangga, paham rupiah",
    icon: <MonitorPlay className="w-6 h-6 text-blue-500" />
  },
  {
    title: "Merawat Rupiah Bersama",
    url: "https://www.youtube.com/embed/fQHXo350o-A?si=nVpPe_Px0531rUpI",
    description: "Sebagai warga negara Indonesia yang baik Mari bersama-sama merawat Rupiah ",
    icon: <MonitorPlay className="w-6 h-6 text-red-500" />
  },
  {
    title: "Dimulai dari Kita",
    url: "https://www.youtube.com/embed/GzLLbWADnm8?si=VZvzeYvGVCTCZu-u",
    description: "Rupiah adalah salah satu simbol kedaulatan negara",
    icon: <MonitorPlay className="w-6 h-6 text-green-500" />
  },
  {
    title: "Cinta Rupiah",
    url: "https://www.youtube.com/embed/zUUSeNVSWe0?si=fynF3JDFlcReCNgQ",
    description: "Seperti Cinta Rupiah. Mampu merawat, menjaga, dan tidak membiarkannya rusak juga bukti cinta Indonesia.",
    icon: <MonitorPlay className="w-6 h-6 text-red-500" />
  },
  {
    title: "Bangga Rupiah",
    url: "https://www.youtube.com/embed/ASkS5LsQQSs?si=EUe036KAGYU123ae",
    description: "Layaknya para pejuang tanah air menciptakan alat tukar bernama Rupiah, yang kini dapat kita gunakan dan banggakan setiap hari.",
    icon: <MonitorPlay className="w-6 h-6 text-green-500" />
  },
  {
    title: "Paham Rupiah",
    url: "https://www.youtube.com/embed/tR5vdJfeFb0?si=Vj5MqRwkbHBX8Hhe",
    description: "Mulai sekarang, lebih peka terhadap orang yang kita sayang, yuk! Seperti kisah pada video di atas.",
    icon: <MonitorPlay className="w-6 h-6 text-blue-500" />
  },
];

const VideoPembelajaran = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const openVideo = (video) => {
    setSelectedVideo(video);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 via-white to-red-50">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center pt-20 px-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500 mb-4 pb-2">
          Video Pembelajaran Interaktif
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
          Mari belajar dengan cara yang menyenangkan melalui video-video edukatif
        </p>
      </motion.div>

      {/* Video Grid */}
      <div className="flex-grow max-w-7xl mx-auto px-4 mb-16">
        <div className="grid md:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-video bg-gray-100">
                <iframe
                  className="w-full h-full"
                  src={video.url}
                  title={video.title}
                  allowFullScreen
                  frameBorder="0"
                ></iframe>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  {video.icon}
                  <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                    {video.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4">{video.description}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openVideo(video)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full hover:from-purple-600 hover:to-blue-600 transition-colors"
                >
                  <Play className="w-5 h-5" />
                  <span>Tonton Video</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Video */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                  {selectedVideo.title}
                </h3>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="aspect-video bg-black">
                <iframe
                  className="w-full h-full"
                  src={selectedVideo.url}
                  title={selectedVideo.title}
                  allowFullScreen
                  frameBorder="0"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VideoPembelajaran;