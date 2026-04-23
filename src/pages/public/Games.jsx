import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad, Star, Trophy, Users, Clock } from 'lucide-react';
import Coin from "../../asset/coin.png";
import Mengurutkan from "../../asset/mengurutkan uang.png";
import Labirin from "../../asset/labirin.png";
import CoinCar from "../../asset/CoinCar.png";

function Games() {
  const games = [
    {
      id: "1138044590",
      title: "Collect Coin",
      description: "Mengumpulakan Uang Koin",
      difficulty: "Mudah",
      thumbnail: Coin,
      playTime: "10-15 menit",
      players: "1 pemain"
    },
    {
      id: "1139740218",
      title: "Mengurutkan Uang",
      description: "Asah kemampuan Mengurutkan nominal dengan uang Rupiah melalui game interaktif!",
      difficulty: "Sulit",
      thumbnail: Mengurutkan,
      playTime: "15-20 menit",
      players: "1 pemain"
    },
    {
      id: "1139738018",
      title: "Labirin Case",
      description: "Mari jelajahi Labirin untuk mengetahui isnya",
      difficulty: "Sedang",
      category: "Sejarah",
      thumbnail: Labirin,
      playTime: "20-25 menit",
      players: "1 pemain"
    },
    {
      id: "1139737216",
      title: "Coin Car",
      description: "Mengumpulkan Uang, Mengumpulkan Coin, Dengan Mobil",
      difficulty: "Sedang",
      category: "Petualangan",
      thumbnail: CoinCar,
      playTime: "25-30 menit",
      players: "1 pemain"
    },
  ];

  const [selectedGame, setSelectedGame] = React.useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Mudah":
        return "bg-green-100 text-green-800";
      case "Sedang":
        return "bg-yellow-100 text-yellow-800";
      case "Sulit":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
            <Gamepad className="w-10 h-10 text-blue-500" />
            Games RupiahKu
          </h1>
          <p className="text-xl text-gray-600">
            Belajar tentang Rupiah melalui permainan yang seru dan mendidik!
          </p>
        </motion.div>

        {selectedGame ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl p-6 mb-8"
          >
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  {games.find(game => game.id === selectedGame)?.title}
                </h2>
                <p className="text-gray-600">
                  {games.find(game => game.id === selectedGame)?.description}
                </p>
              </div>
              <button
                onClick={() => setSelectedGame(null)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
              >
                Kembali ke Daftar Game
              </button>
            </div>
            <div className="aspect-video w-full bg-gray-100 rounded-xl overflow-hidden">
              <iframe
                src={`https://scratch.mit.edu/projects/${selectedGame}/embed`}
                allowTransparency="true"
                frameBorder="0"
                scrolling="no"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {games.map((game) => (
              <motion.div
                key={game.id}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 cursor-pointer overflow-hidden"
                onClick={() => setSelectedGame(game.id)}
              >
                <div className="relative">
                  <img
                    src={game.thumbnail}
                    alt={game.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{game.title}</h3>
                  <p className="text-gray-600 mb-4">{game.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${getDifficultyColor(game.difficulty)}`}>
                      <Trophy className="w-3 h-3 inline mr-1" />
                      {game.difficulty}
                    </span>
                    <span className="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-1 rounded-full">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {game.playTime}
                    </span>
                    <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-1 rounded-full">
                      <Users className="w-3 h-3 inline mr-1" />
                      {game.players}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <Star className="w-4 h-4 text-yellow-500" />
                      <Star className="w-4 h-4 text-yellow-500" />
                    </div>
                    <button className="text-blue-500 hover:text-blue-600 font-medium">
                      Main Sekarang
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default Games;