import React from "react";
import { Heart, BookOpen, BookImage, Brain, Gamepad, Earth as EarthIcon, GraduationCap, X } from "lucide-react";

function TutorialModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const tutorialSteps = [
    {
      title: "Beranda",
      icon: <Heart className="w-6 h-6 text-red-500" />,
      description: "Halaman utama yang menampilkan informasi tentang RupiahKu",
    },
    {
      title: "Materi",
      icon: <BookOpen className="w-6 h-6 text-blue-500" />,
      description: "Akses semua materi pembelajaran tentang Rupiah",
    },
    {
      title: "Galeri",
      icon: <BookImage className="w-6 h-6 text-green-500" />,
      description: "Kumpulan gambar dan informasi visual tentang Rupiah",
    },
    {
      title: "Kuis",
      icon: <Brain className="w-6 h-6 text-purple-500" />,
      description: "Uji pemahaman Anda dengan kuis interaktif",
    },
    {
      title: "Game",
      icon: <Gamepad className="w-6 h-6 text-cyan-500" />,
      description: "Permainan interaktif untuk pencairkan suasana",
    },
    {
      title: "Sumber",
      icon: <EarthIcon className="w-6 h-6 text-black" />,
      description: "Sumber dan Refensi pada laman ini",
    },
    {
      title: "Guru",
      icon: <GraduationCap className="w-6 h-6 text-yellow-500" />,
      description: "Khusus untuk guru - akses fitur administratif",
    },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 sticky top-0 bg-white pt-2">
          <h2 className="text-xl font-bold text-gray-800">Selamat Datang di RupiahKu! 👋</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-gray-600 mb-4 text-sm">
          Mari kenali fitur-fitur utama yang akan membantu Anda belajar tentang Rupiah:
        </p>

        <div className="space-y-3">
          {tutorialSteps.map((step, index) => (
            <div
              key={index}
              className="flex items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="bg-white p-2 rounded-full shadow-sm">{step.icon}</div>
              <div className="ml-3">
                <h3 className="font-semibold text-gray-800 text-sm">{step.title}</h3>
                <p className="text-gray-600 text-xs">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors text-sm"
        >
          Mengerti, Ayo Mulai Belajar!
        </button>
      </div>
    </div>
  );
}

export default TutorialModal;
