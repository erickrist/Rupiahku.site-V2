import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, User, BookOpen, CheckCircle, XCircle } from 'lucide-react';
import { db } from '../../services/firebaseConfig';
import { collection, query, where, getDocs } from 'firebase/firestore';

const DetailJawaban = () => {
  const { identitasId, subQuiz } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [detailData, setDetailData] = useState({
    siswa: null,
    jawaban: [],
    pertanyaan: []
  });

  const fetchDetailData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Ambil data identitas siswa
      const identitasRef = collection(db, "identitas");
      const identitasSnap = await getDocs(query(identitasRef, where("__name__", "==", identitasId)));
      const siswaData = identitasSnap.docs[0]?.data();

      // Ambil data subQuiz
      const subQuizRef = collection(db, "subQuiz");
      const subQuizSnap = await getDocs(query(subQuizRef, where("judul", "==", subQuiz)));
      const subQuizId = subQuizSnap.docs[0]?.id;

      // Ambil semua pertanyaan dari subQuiz
      const pertanyaanRef = collection(db, "pertanyaan");
      const pertanyaanSnap = await getDocs(query(pertanyaanRef, where("subQuizId", "==", subQuizId)));
      const pertanyaanData = pertanyaanSnap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      // Ambil jawaban siswa
      const jawabanRef = collection(db, "jawabanSiswa");
      const jawabanSnap = await getDocs(
        query(jawabanRef, 
          where("identitasId", "==", identitasId),
          where("subQuiz", "==", subQuiz)
        )
      );
      const jawabanData = jawabanSnap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setDetailData({
        siswa: siswaData,
        pertanyaan: pertanyaanData,
        jawaban: jawabanData
      });

    } catch (err) {
      console.error("Error fetching detail:", err);
      setError("Gagal memuat data detail. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }, [identitasId, subQuiz]);

  useEffect(() => {
    fetchDetailData();
  }, [fetchDetailData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <p className="text-red-500">{error}</p>
          <button
            onClick={() => navigate('/guru')}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.button
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          onClick={() => navigate('/guru')}
          className="mb-6 flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Kembali ke Daftar</span>
        </motion.button>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-xl shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-blue-600 text-white p-6">
            <div className="flex items-center gap-4 mb-4">
              <User className="w-8 h-8" />
              <h1 className="text-2xl font-bold">Detail Jawaban Siswa</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-blue-200">Nama Lengkap</p>
                <p className="font-semibold">{detailData.siswa?.fullName}</p>
              </div>
              <div>
                <p className="text-blue-200">Kelas</p>
                <p className="font-semibold">{detailData.siswa?.userClass}</p>
              </div>
              <div>
                <p className="text-blue-200">Nomor Absen</p>
                <p className="font-semibold">{detailData.siswa?.absentNumber}</p>
              </div>
            </div>
          </div>

          {/* Quiz Info */}
          <div className="border-b p-6">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-semibold">{subQuiz}</h2>
            </div>
          </div>

          {/* Daftar Jawaban */}
          <div className="p-6">
            <div className="space-y-8">
              {detailData.pertanyaan.map((pertanyaan, index) => {
                const jawaban = detailData.jawaban.find(j => j.pertanyaanId === pertanyaan.id);
                const jawabanSiswa = parseInt(jawaban?.jawaban);
                const isBenar = jawaban?.benar || false;

                return (
                  <motion.div
                    key={pertanyaan.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-lg shadow-md p-6"
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        Soal {index + 1}
                      </span>
                    </div>

                    <div className="space-y-4">
                      <p className="text-gray-900 font-medium text-lg">
                        {pertanyaan.pertanyaan}
                      </p>
                      
                      <div className="space-y-3">
                        {pertanyaan.opsi.map((opsi, opsiIndex) => (
                          <div
                            key={opsiIndex}
                            className={`p-4 rounded-lg border-2 ${
                              opsiIndex === jawabanSiswa
                                ? isBenar
                                  ? 'border-green-500 bg-green-50'
                                  : 'border-red-500 bg-red-50'
                                : opsiIndex === pertanyaan.jawabanBenar && !isBenar
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <span className="font-medium text-gray-600">
                                  {String.fromCharCode(65 + opsiIndex)}.
                                </span>
                                <span className={`${
                                  (opsiIndex === jawabanSiswa && isBenar) || 
                                  (opsiIndex === pertanyaan.jawabanBenar && !isBenar)
                                    ? 'text-green-700 font-medium'
                                    : opsiIndex === jawabanSiswa && !isBenar
                                    ? 'text-red-700 font-medium'
                                    : 'text-gray-700'
                                }`}>
                                  {opsi}
                                </span>
                              </div>
                              
                              {opsiIndex === jawabanSiswa && (
                                isBenar ? (
                                  <div className="flex items-center gap-2 text-green-600">
                                    <CheckCircle className="w-5 h-5" />
                                    <span className="text-sm font-medium">Jawaban Anda (Benar)</span>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-2 text-red-600">
                                    <XCircle className="w-5 h-5" />
                                    <span className="text-sm font-medium">Jawaban Anda (Salah)</span>
                                  </div>
                                )
                              )}
                              
                              {opsiIndex === pertanyaan.jawabanBenar && !isBenar && opsiIndex !== jawabanSiswa && (
                                <div className="flex items-center gap-2 text-green-600">
                                  <CheckCircle className="w-5 h-5" />
                                  <span className="text-sm font-medium">Jawaban Benar</span>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DetailJawaban;