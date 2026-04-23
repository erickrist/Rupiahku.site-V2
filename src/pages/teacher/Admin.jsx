import React, { useEffect, useState } from "react";
import { db, auth, } from "../../services/firebaseConfig";
import { collection, getDocs, deleteDoc, doc, query, where } from "firebase/firestore";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Trash2, GraduationCap, Loader2,  LogOut, User, AlertTriangle, BookPlus } from 'lucide-react';
import { useNavigate } from "react-router-dom";


const HalamanGuru = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUserName(user.displayName || user.email || "");
      } else {
        navigate('/login');
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const querySnapshot = await getDocs(collection(db, "identitas"));
      const data = [];
      
      for (const doc of querySnapshot.docs) {
        const identitasData = doc.data();
        const jawabanQuery = query(
          collection(db, "jawabanSiswa"),
          where("identitasId", "==", doc.id)
        );
        const jawabanSnapshot = await getDocs(jawabanQuery);
        
        if (jawabanSnapshot.docs.length > 0) {
          // Mengelompokkan jawaban berdasarkan subQuiz
          const subQuizResults = {};
          jawabanSnapshot.docs.forEach(jawaban => {
            const data = jawaban.data();
            if (!subQuizResults[data.subQuiz]) {
              subQuizResults[data.subQuiz] = {
                benar: 0,
                total: 0
              };
            }
            subQuizResults[data.subQuiz].total++;
            if (data.benar) {
              subQuizResults[data.subQuiz].benar++;
            }
          });

          // Menambahkan hasil setiap subQuiz ke data
          Object.entries(subQuizResults).forEach(([subQuiz, result]) => {
            const nilai = (result.benar / result.total) * 100;
            data.push({
              id: doc.id,
              ...identitasData,
              subQuiz,
              nilai: nilai.toFixed(1),
              totalSoal: result.total,
              jawabanBenar: result.benar,
              createdAt: jawabanSnapshot.docs[0].data().createdAt
            });
          });
        }
      }
      
      setResults(data.sort((a, b) => b.createdAt.seconds - a.createdAt.seconds));
    } catch (error) {
      console.error("Error fetching data:", error);
      setError("Gagal memuat data. Silakan coba lagi nanti.");
    } finally {
      setLoading(false);
    }
  };

  
  

  const getQuizColor = (quizType) => {
    switch (quizType) {
      case "Cinta":
        return "bg-red-100 text-red-800 ring-red-600/20";
      case "Bangga":
        return "bg-green-100 text-green-800 ring-green-600/20";
      case "Paham":
        return "bg-blue-100 text-blue-800 ring-blue-600/20";
      case "Pretest":
        return "bg-purple-100 text-purple-800 ring-purple-600/20";
      default:
        return "bg-gray-100 text-gray-800 ring-gray-600/20";
    }
  };

  const handleDownloadExcel = async () => {
    try {
      // Kelompokkan hasil berdasarkan subQuiz
      const groupedResults = results.reduce((acc, result) => {
        if (!acc[result.subQuiz]) {
          acc[result.subQuiz] = [];
        }
        acc[result.subQuiz].push(result);
        return acc;
      }, {});
  
      // Buat workbook baru
      const workbook = XLSX.utils.book_new();
  
      // Buat worksheet untuk setiap subQuiz
      for (const [subQuiz, quizResults] of Object.entries(groupedResults)) {
        // Ambil jawaban detail untuk setiap siswa
        const detailedData = await Promise.all(
          quizResults.map(async (result) => {
            const jawabanQuery = query(
              collection(db, "jawabanSiswa"),
              where("identitasId", "==", result.id),
              where("subQuiz", "==", subQuiz)
            );
            const jawabanSnapshot = await getDocs(jawabanQuery);
            const jawaban = jawabanSnapshot.docs.map(doc => doc.data());
            
            // Susun jawaban siswa secara berurutan
            const jawabanArray = jawaban.map(j => j.jawaban);
            
            return {
              "Nama Lengkap": result.fullName,
              "Kelas": result.userClass,
              "Nomor Absen": result.absentNumber,
              "Sub Quiz": result.subQuiz,
              "Nilai": result.nilai,
              "Benar/Total": `${result.jawabanBenar}/${result.totalSoal}`,
              "Tanggal": formatDate(result.createdAt),
              ...jawabanArray.reduce((acc, jawaban, index) => {
                acc[`Jawaban ${index + 1}`] = String.fromCharCode(65 + parseInt(jawaban));
                return acc;
              }, {})
            };
          })
        );
  
        // Buat worksheet dan tambahkan ke workbook
        const worksheet = XLSX.utils.json_to_sheet(detailedData);
        
        // Atur lebar kolom
        const columnWidths = [
          { wch: 20 }, // Nama Lengkap
          { wch: 10 }, // Kelas
          { wch: 10 }, // Nomor Absen
          { wch: 15 }, // Sub Quiz
          { wch: 10 }, // Nilai
          { wch: 12 }, // Benar/Total
          { wch: 20 }, // Tanggal
        ];
        
        worksheet['!cols'] = columnWidths;
        
        XLSX.utils.book_append_sheet(workbook, worksheet, subQuiz);
      }
  
      // Generate dan download file Excel
      const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
      const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
      saveAs(blob, `Hasil_Quiz_${formatDate(new Date())}.xlsx`);
    } catch (error) {
      console.error("Error generating Excel:", error);
      alert("Terjadi kesalahan saat mengunduh file Excel");
    }
  };
  
  const formatDate = (timestamp) => {
    if (!timestamp) return '-';
    
    try {
      const date = timestamp instanceof Date ? timestamp : timestamp.toDate();
      return date.toLocaleString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
    } catch (error) {
      console.error("Error formatting date:", error);
      return '-';
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus semua data?")) return;

    try {
      setLoading(true);
      for (const result of results) {
        await deleteDoc(doc(db, "identitas", result.id));
        const jawabanQuery = query(
          collection(db, "jawabanSiswa"),
          where("identitasId", "==", result.id)
        );
        const jawabanSnapshot = await getDocs(jawabanQuery);
        for (const doc of jawabanSnapshot.docs) {
          await deleteDoc(doc.ref);
        }
      }
      setResults([]);
      alert("Semua data berhasil dihapus!");
    } catch (error) {
      console.error("Error resetting data:", error);
      alert("Gagal menghapus data. Silakan coba lagi nanti.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    auth.signOut();
    navigate('/login');
  };

  const editquiz = () => {
    navigate('/guru/quiz');
  };
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 py-6 sm:py-12 px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="flex items-center justify-between mb-8 mt-5">
          <div className="hidden sm:flex items-center gap-3">
            <div className="bg-white p-2 rounded-full shadow-md">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm text-blue-600 font-medium">Selamat datang,</span>
              <span className="text-lg font-bold text-blue-900">{userName}</span>
            </div>
          </div>

          <div className="flex sm:hidden items-center gap-2">
            <div className="bg-white p-1.5 rounded-full shadow-md">
              <User className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-sm font-bold text-blue-900 truncate max-w-[100px]">{userName}</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <GraduationCap className="w-6 h-6 sm:w-10 sm:h-10 text-blue-600" />
            <h1 className="text-xl sm:text-3xl font-bold text-blue-900">
              Halaman Guru
            </h1>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors shadow-md"
          >
            <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-base">Logout</span>
          </motion.button>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-4 sm:p-6"
        >
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 className="w-8 h-8 text-blue-500" />
              </motion.div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-12 text-red-600">
              <p>{error}</p>
            </div>
          ) : results.length === 0 ? (
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="flex flex-col items-center justify-center py-12 text-gray-500 gap-4"
            >
              <AlertTriangle angle className="w-12 h-12" />
              <p className="text-lg font-medium text-center">Tidak ada hasil kuis yang tersedia.</p>
            </motion.div>
          ) : (
            <div className="overflow-x-auto -mx-4 sm:mx-0">
              <div className="inline-block min-w-full align-middle">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b">
                      <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[11px] sm:text-sm font-semibold text-gray-900">Nama Lengkap</th>
                      <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[11px] sm:text-sm font-semibold text-gray-900">Kelas</th>
                      <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[11px] sm:text-sm font-semibold text-gray-900">No. Absen</th>
                      <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[11px] sm:text-sm font-semibold text-gray-900">Sub Kuis</th>
                      <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[11px] sm:text-sm font-semibold text-gray-900">Nilai</th>
                      <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[11px] sm:text-sm font-semibold text-gray-900">Benar/Total</th>
                      <th className="px-2 sm:px-6 py-2 sm:py-4 text-left text-[11px] sm:text-sm font-semibold text-gray-900">Tanggal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <AnimatePresence>
                      {results.map((result, index) => (
                        <motion.tr
                          key={`${result.id}-${result.subQuiz}`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="hover:bg-gray-50"
                        >
                          <td className="px-2 sm:px-6 py-2 sm:py-4 text-[11px] sm:text-sm text-gray-900">{result.fullName}</td>
                          <td className="px-2 sm:px-6 py-2 sm:py-4 text-[11px] sm:text-sm text-gray-900">{result.userClass}</td>
                          <td className="px-2 sm:px-6 py-2 sm:py-4 text-[11px] sm:text-sm text-gray-900">{result.absentNumber}</td>
                          <td className="px-2 sm:px-6 py-2 sm:py-4">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${getQuizColor(result.subQuiz)}`}>
                              {result.subQuiz}
                            </span>
                          </td>
                          <td className="px-2 sm:px-6 py-2 sm:py-4 text-[11px] sm:text-sm text-gray-900 font-medium">
                            {result.nilai}
                          </td>
                          <td className="px-2 sm:px-6 py-2 sm:py-4 text-[11px] sm:text-sm text-gray-900">
                            {result.jawabanBenar}/{result.totalSoal}
                          </td>
                          <td className="px-2 sm:px-6 py-2 sm:py-4 text-[11px] sm:text-sm text-gray-900">
                            {formatDate(result.createdAt)}
                          </td>
                          <td className="px-2 sm:px-6 py-2 sm:py-4">
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
       
            </div>
          )}

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-3 mt-8"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadExcel}
              className="inline-flex items-center justify-center px-3 sm:px-6 py-2 sm:py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors gap-1.5 sm:gap-2 text-xs sm:text-base"
            >
              <Download className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              Download Excel
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleReset}
              className="inline-flex items-center justify-center px-3 sm:px-6 py-2 sm:py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors gap-1.5 sm:gap-2 text-xs sm:text-base"
            >
              <Trash2 className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              Hapus Data
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={editquiz}
              className="inline-flex items-center justify-center px-3 sm:px-6 py-2 sm:py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors gap-1.5 sm:gap-2 text-xs sm:text-base"
            >
              <BookPlus className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              Edit Kuis
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>

     
    </motion.div>
  );
};

export default HalamanGuru;