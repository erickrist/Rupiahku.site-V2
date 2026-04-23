import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, BookOpen, Heart, ChevronLeft, Menu, X, Home, ArrowLeft, Info, HomeIcon } from 'lucide-react';
import {
  saveIdentitas,
  getQuizzes,
  getSubQuizzes,
  getPertanyaan,
  saveJawabanSiswa
} from '../../services/firebaseConfig';

const Quiz = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    userClass: '',
    absentNumber: '',
  });
  const [identitasId, setIdentitasId] = useState('');
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [selectedSubQuiz, setSelectedSubQuiz] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [completedSubQuizzes, setCompletedSubQuizzes] = useState({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [questions, setQuestions] = useState({});
  const [loading, setLoading] = useState(true);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentSubQuizScore, setCurrentSubQuizScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [showReview, setShowReview] = useState(false);
  const [userAnswers, setUserAnswers] = useState({});
  const [showInstructions, setShowInstructions] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadQuizData();
  }, []);

  const loadQuizData = async () => {
    try {
      setLoading(true);
      const quizzes = await getQuizzes();
      if (quizzes.length > 0) {
        const subQuizzes = await getSubQuizzes(quizzes[0].id);
        const questionsData = {};
        
        await Promise.all(
          subQuizzes.map(async (subQuiz) => {
            const pertanyaan = await getPertanyaan(subQuiz.id);
            questionsData[subQuiz.judul] = pertanyaan;
          })
        );
        
        setQuestions(questionsData);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading quiz data:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.userClass || !formData.absentNumber) {
      alert('Semua data harus diisi!');
      return;
    }

    try {
      const docRef = await saveIdentitas(formData);
      setIdentitasId(docRef.id);
      setIsFormSubmitted(true);
    } catch (error) {
      console.error('Error saving identitas:', error);
      alert('Terjadi kesalahan saat menyimpan data.');
    }
  };

  const startSubQuiz = (subQuiz) => {
    setSelectedSubQuiz(subQuiz);
    setShowInstructions(true);
  };

  const startQuiz = () => {
    setCurrentQuestion(0);
    setCorrectAnswers(0);
    setCurrentSubQuizScore(0);
    setQuizStarted(true);
    setIsSidebarOpen(false);
    setUserAnswers({});
    setShowReview(false);
    setShowInstructions(false);
  };

  const handleAnswerSubmit = async () => {
    if (selectedOption === null) {
      alert('Pilih jawaban terlebih dahulu!');
      return;
    }

    const currentQuestions = questions[selectedSubQuiz];
    const currentQ = currentQuestions[currentQuestion];
    const isCorrect = selectedOption === currentQ.jawabanBenar;

    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion]: {
        selectedOption,
        isCorrect,
        question: currentQ
      }
    }));

    if (isCorrect) {
      setCorrectAnswers(prev => prev + 1);
    }

    try {
      await saveJawabanSiswa({
        identitasId,
        subQuizId: currentQ.subQuizId,
        pertanyaanId: currentQ.id,
        jawaban: selectedOption,
        benar: isCorrect,
        subQuiz: selectedSubQuiz
      });

      setSelectedOption(null);

      if (currentQuestion + 1 < currentQuestions.length) {
        setCurrentQuestion(prev => prev + 1);
      } else {
        const finalScore = (correctAnswers + (isCorrect ? 1 : 0)) / currentQuestions.length * 100;
        setCurrentSubQuizScore(finalScore);
        setCompletedSubQuizzes(prev => ({
          ...prev,
          [selectedSubQuiz]: finalScore
        }));
        setShowReview(true);
      }
    } catch (error) {
      console.error('Error saving answer:', error);
      alert('Terjadi kesalahan saat menyimpan jawaban.');
    }
  };

  const getQuizIcon = (quizName) => {
    switch (quizName) {
      case 'Cinta':
        return <Heart className="w-5 h-5" />;
      case 'Bangga':
        return <BookOpen className="w-5 h-5" />;
      case 'Paham':
        return <Brain className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const renderInstructions = () => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-6">
          <Info className="w-8 h-8 text-blue-500" />
          <h2 className="text-3xl font-bold text-blue-900">Petunjuk Pengerjaan</h2>
        </div>

        <div className="space-y-4 text-gray-700">
          <p className="font-semibold text-lg text-blue-800">
            Quiz: {selectedSubQuiz}
          </p>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Ketentuan Umum:</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Quiz terdiri dari {questions[selectedSubQuiz]?.length || 0} soal pilihan ganda</li>
              <li>Setiap soal memiliki 4 pilihan jawaban (A, B, C, D)</li>
              <li>Tidak ada batasan waktu dalam pengerjaan</li>
              <li>Pastikan memilih jawaban dengan teliti</li>
            </ul>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Cara Pengerjaan:</h3>
            <ol className="list-decimal list-inside space-y-2">
              <li>Baca setiap pertanyaan dengan seksama</li>
              <li>Pilih salah satu jawaban yang menurut Anda benar</li>
              <li>Klik tombol "Selanjutnya" untuk melanjutkan ke soal berikutnya</li>
              <li>Setelah selesai, Anda akan melihat hasil dan review jawaban</li>
            </ol>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Penilaian:</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Setiap jawaban benar akan mendapatkan poin</li>
              <li>Nilai akhir dihitung berdasarkan jumlah jawaban benar</li>
              <li>Hasil dan pembahasan akan ditampilkan setelah quiz selesai</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setShowInstructions(false);
              setSelectedSubQuiz('');
            }}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={startQuiz}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex-1"
          >
            Mulai Kuis
          </motion.button>
        </div>
      </motion.div>
    );
  };

  const renderReview = () => {
    const currentQuestions = questions[selectedSubQuiz];
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-blue-900 mb-4">Review Jawaban</h2>
        <div className="bg-blue-50 p-4 rounded-lg mb-6">
          <p className="text-lg font-semibold">Nilai Akhir: {currentSubQuizScore.toFixed(1)}</p>
          <p>Jawaban Benar: {correctAnswers} dari {currentQuestions.length}</p>
        </div>
        {currentQuestions.map((question, index) => {
          const userAnswer = userAnswers[index];
          return (
            <div key={index} className={`p-6 rounded-lg ${userAnswer?.isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
              <h3 className="text-lg font-semibold mb-3">
                {index + 1}. {question.pertanyaan}
              </h3>
              {question.gambar && (
                <img src={question.gambar} alt="Soal" className="mb-4 rounded-lg max-w-full h-auto" />
              )}
              <div className="space-y-2">
                {question.opsi.map((option, optIndex) => (
                  <div
                    key={optIndex}
                    className={`p-3 rounded-lg ${
                      optIndex === question.jawabanBenar
                        ? 'bg-green-100 border-green-500 border'
                        : optIndex === userAnswer?.selectedOption
                        ? 'bg-red-100 border-red-500 border'
                        : 'bg-white border border-gray-200'
                    }`}
                  >
                    {String.fromCharCode(65 + optIndex)}. {option}
                    {optIndex === question.jawabanBenar && (
                      <span className="ml-2 text-green-600">(Jawaban Benar)</span>
                    )}
                  </div>
                ))}
              </div>
             
            </div>
          );
        })}
        <div className="flex gap-4">
          <button
            onClick={() => {
              setQuizStarted(false);
              setShowReview(false);
            }}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Kembali ke Daftar Quiz
          </button>
          {/* <button
            onClick={() => startSubQuiz(selectedSubQuiz)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Coba Lagi
          </button> */}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200"
    >
      {!isFormSubmitted ? (
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center py-10"
        >
          <motion.h2 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-4xl font-bold mb-8 text-blue-900"
          >
            💡 Mulai Kuis
          </motion.h2>
          <motion.form
            onSubmit={handleFormSubmit}
            className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-lg font-semibold text-gray-700">Nama Lengkap</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full p-3 mt-2 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                />
              </motion.div>
              
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <label className="block text-lg font-semibold text-gray-700">Kelas</label>
                <input
                  type="text"
                  name="userClass"
                  value={formData.userClass}
                  onChange={handleInputChange}
                  className="w-full p-3 mt-2 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                />
              </motion.div>
              
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-lg font-semibold text-gray-700">Nomor Absen</label>
                <input
                  type="number"
                  name="absentNumber"
                  value={formData.absentNumber}
                  onChange={handleInputChange}
                  className="w-full p-3 mt-2 rounded-xl border border-blue-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                />
              </motion.div>
            </div>
            <div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full mt-8 py-4 bg-blue-600 text-white rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-colors"
              >
                Mulai Kuis
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/")}
                className="w-full mt-4 py-4 bg-red-500 text-white rounded-xl font-semibold shadow-lg hover:bg-red-600 transition-colors"
              >
                Kembali ke Beranda
              </motion.button>
            </div>
          </motion.form>
        </motion.div>
      ) : !quizStarted && !showInstructions ? (
        <div className="p-6 max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-between items-center mb-6 gap-2 sm:gap-0">
            <h2 className="text-2xl font-bold">Pilih Sub Kuis</h2>
            <div className="flex gap-2 w-full sm:w-auto">
              {/* <button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/")}
                className="flex items-center gap-2 px-4 py-2 w-full sm:w-auto bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <HomeIcon />
                Kembali ke Beranda
              </button> */}
              <button
                onClick={() => setIsFormSubmitted(false)}
                className="flex items-center gap-2 px-4 py-2 w-full sm:w-auto bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Kembali
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.keys(questions).map((subQuiz) => (
              <motion.div
                key={subQuiz}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`p-6 rounded-xl shadow-lg ${
                  completedSubQuizzes[subQuiz] ? 'bg-green-50' : 'bg-white'
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  {getQuizIcon(subQuiz)}
                  <h3 className="text-xl font-semibold">{subQuiz}</h3>
                </div>
                {completedSubQuizzes[subQuiz] ? (
                  <div>
                    <p className="text-green-600 font-medium">
                      Nilai: {completedSubQuizzes[subQuiz].toFixed(1)}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">Quiz telah selesai</p>
                    {/* <button
                      onClick={() => startSubQuiz(subQuiz)}
                      className="w-full mt-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Coba Lagi
                    </button> */}
                  </div>
                ) : (
                  <button
                    onClick={() => startSubQuiz(subQuiz)}
                    className="w-full mt-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Mulai Kuis
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      ) : showInstructions ? (
        renderInstructions()
      ) : (
        <div className="flex">
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                exit={{ x: -300 }}
                transition={{ type: "spring", stiffness: 200, damping: 30 }}
                className="fixed lg:relative top-0 left-0 w-72 h-screen bg-white shadow-2xl z-50"
              >
                <div className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-blue-900">Quiz Sections</h2>
                    <button
                      onClick={() => setIsSidebarOpen(false)}
                      className="lg:hidden text-gray-500 hover:text-gray-700"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    {Object.keys(questions).map((subQuiz) => (
                      <motion.button
                        key={subQuiz}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        disabled={completedSubQuizzes[subQuiz]}
                        onClick={() => {
                          setSelectedSubQuiz(subQuiz);
                          setIsSidebarOpen(false);
                        }}
                        className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
                          selectedSubQuiz === subQuiz
                            ? "bg-blue-100 text-blue-900"
                            : "hover:bg-gray-100"
                        } ${completedSubQuizzes[subQuiz] && "opacity-50 cursor-not-allowed"}`}
                      >
                        {getQuizIcon(subQuiz)}
                        <span className="font-medium">{subQuiz}</span>
                        {completedSubQuizzes[subQuiz] && (
                          <span className="ml-auto text-green-500">✓</span>
                        )}
                      </motion.button>
                    ))}
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate("/")}
                    className="mt-6 w-full p-4 bg-gray-100 text-gray-700 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
                  >
                    <Home className="w-5 h-5" />
                    <span>Kembali ke Beranda</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white rounded-full shadow-lg"
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-1 p-6 lg:p-10"
          >
            <div className="max-w-3xl mx-auto">
              {showReview ? (
                renderReview()
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white rounded-2xl shadow-xl p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    {getQuizIcon(selectedSubQuiz)}
                    <h2 className="text-3xl font-bold text-blue-900">{selectedSubQuiz}</h2>
                  </div>
                  
                  <div className="mb-8">
                    <div className="flex items-center justify-between text-gray-600 mb-2">
                      <span>Progress</span>
                      <span>{currentQuestion + 1}/{questions[selectedSubQuiz]?.length || 0}</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ 
                          width: `${((currentQuestion + 1) / (questions[selectedSubQuiz]?.length || 1)) * 100}` 
                        }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                  </div>

                  {questions[selectedSubQuiz] && questions[selectedSubQuiz][currentQuestion] && (
                    <motion.div
                      key={currentQuestion}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="mb-8"
                    >
                      <h3 className="text-xl font-semibold text-gray-800 mb-6">
                        {currentQuestion + 1}. {questions[selectedSubQuiz][currentQuestion].pertanyaan}
                      </h3>

                      {questions[selectedSubQuiz][currentQuestion].gambar && (
                        <div className="mb-6">
                          <img
                            src={questions[selectedSubQuiz][currentQuestion].gambar}
                            alt="Gambar soal"
                            className="max-w-full h-auto rounded-lg shadow-md"
                          />
                        </div>
                      )}
                      
                      <div className="space-y-4">
                        {questions[selectedSubQuiz][currentQuestion].opsi.map((option, index) => (
                          <motion.div
                            key={index}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                          >
                            <label
                              className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                selectedOption === index
                                  ? "border-blue-500 bg-blue-50"
                                  : "border-gray-200 hover:border-blue-200"
                              }`}
                            >
                              <input
                                type="radio"
                                name="answer"
                                value={index}
                                checked={selectedOption === index}
                                onChange={() => setSelectedOption(index)}
                                className="sr-only"
                              />
                              <span className="text-gray-700 font-medium">
                                {String.fromCharCode(65 + index)}. {option}
                              </span>
                            </label>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  <div className="flex justify-between gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCurrentQuestion(prev => Math.max(prev - 1, 0))}
                      disabled={currentQuestion === 0}
                      className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      <span>Sebelumnya</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleAnswerSubmit}
                      className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                    >
                      {currentQuestion === questions[selectedSubQuiz]?.length - 1 ? 'Selesai' : 'Selanjutnya'}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default Quiz;