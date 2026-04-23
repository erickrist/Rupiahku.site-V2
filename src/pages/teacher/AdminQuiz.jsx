import React, { useState, useEffect } from 'react';
import { db, serverTimestamp } from '../../services/firebaseConfig';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import { Settings, Plus, Edit, Trash, Save, ImageIcon, MoveLeft } from 'lucide-react';
import cloudinaryConfig from '../../services/CloudynaryConfig';
import { useNavigate } from 'react-router-dom';

const AdminQuiz = () => {
  const [subQuizzes, setSubQuizzes] = useState([]);
  const [selectedSubQuiz, setSelectedSubQuiz] = useState(0);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newSubQuizTitle, setNewSubQuizTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();
  
  useEffect(() => {
    loadQuizData();
  }, []);

  const backto = () => {
    navigate('/guru');
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', cloudinaryConfig.uploadPreset);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      const data = await response.json();
      setImageUrl(data.secure_url);
      
      // Update state editingQuestion dengan URL gambar
      if (editingQuestion) {
        setEditingQuestion({
          ...editingQuestion,
          gambar: data.secure_url
        });
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Gagal mengunggah gambar');
    } finally {
      setUploading(false);
    }
  };

  const handleAddSubQuiz = async () => {
    if (!newSubQuizTitle.trim()) return; // Cegah input kosong
  
    try {
      // Ambil ID kuis utama
      const quizSnapshot = await getDocs(collection(db, 'quiz'));
      const quizData = quizSnapshot.docs[0];
  
      if (!quizData) {
        console.error("Quiz utama tidak ditemukan.");
        return;
      }
  
      // Tambah sub-kuis ke Firestore
      const subQuizRef = await addDoc(collection(db, 'subQuiz'), {
        judul: newSubQuizTitle,
        quizId: quizData.id,
        createdAt: serverTimestamp()
      });
  
      // Tambahkan pertanyaan default (opsional)
      const defaultQuestions = [
        { pertanyaan: "Contoh pertanyaan 1", opsi: ["A", "B", "C", "D"], jawabanBenar: 0, subQuizId: subQuizRef.id },
        { pertanyaan: "Contoh pertanyaan 2", opsi: ["A", "B", "C", "D"], jawabanBenar: 1, subQuizId: subQuizRef.id }
      ];
  
      const questionPromises = defaultQuestions.map(q => addDoc(collection(db, 'pertanyaan'), q));
      await Promise.all(questionPromises);
  
      // Perbarui state agar langsung tampil di UI
      setSubQuizzes(prev => [...prev, { id: subQuizRef.id, judul: newSubQuizTitle, pertanyaan: defaultQuestions }]);
      setNewSubQuizTitle(''); // Reset input
  
    } catch (error) {
      console.error("Error menambahkan sub-kuis:", error);
    }
  };
  const handleDeleteSubQuiz = async (subQuizId) => {
    try {
      // Hapus semua pertanyaan terkait dari koleksi "pertanyaan"
      const questionsSnapshot = await getDocs(query(collection(db, 'pertanyaan'), where('subQuizId', '==', subQuizId)));
      const questionDeletePromises = questionsSnapshot.docs.map(qDoc => deleteDoc(doc(db, 'pertanyaan', qDoc.id)));
      await Promise.all(questionDeletePromises);
  
      // Hapus subQuiz dari Firestore
      await deleteDoc(doc(db, 'subQuiz', subQuizId));
  
      // Perbarui state agar UI langsung diperbarui
      const updatedSubQuizzes = subQuizzes.filter(subQuiz => subQuiz.id !== subQuizId);
      setSubQuizzes(updatedSubQuizzes);
  
      // Reset pilihan subQuiz jika yang dihapus adalah subQuiz yang sedang dipilih
      if (selectedSubQuiz >= updatedSubQuizzes.length) {
        setSelectedSubQuiz(0);
      }
    } catch (error) {
      console.error("Error deleting subQuiz:", error);
    }
  };
  

  const loadQuizData = async () => {
    try {
      // Ambil data utama kuis
      const quizSnapshot = await getDocs(collection(db, 'quiz'));
      const quizData = quizSnapshot.docs[0];
  
      if (quizData) {
        const subQuizSnapshot = await getDocs(
          query(collection(db, 'subQuiz'), where('quizId', '==', quizData.id))
        );
  
        const subQuizPromises = subQuizSnapshot.docs.map(async (subQuizDoc) => {
          const questionsSnapshot = await getDocs(
            query(collection(db, 'pertanyaan'), where('subQuizId', '==', subQuizDoc.id))
          );
  
          const questions = questionsSnapshot.docs.map(qDoc => ({
            id: qDoc.id,
            ...qDoc.data()
          }));
  
          return {
            id: subQuizDoc.id,
            ...subQuizDoc.data(),
            pertanyaan: questions
          };
        });
  
        let loadedSubQuizzes = await Promise.all(subQuizPromises);
  
        // Urutkan subQuiz sesuai dengan urutan yang benar
        const order = ["Cinta", "Bangga", "Paham"];
        loadedSubQuizzes.sort((a, b) => order.indexOf(a.judul) - order.indexOf(b.judul));
  
        setSubQuizzes(loadedSubQuizzes);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error loading quiz data:', error);
      setLoading(false);
    }
  };
  
  const handleAddQuestion = async () => {
    if (!subQuizzes[selectedSubQuiz]) return;

    const newQuestion = {
      pertanyaan: '',
      opsi: ['', '', '', ''],
      jawabanBenar: 0,
      subQuizId: subQuizzes[selectedSubQuiz].id,
      gambar: null // Tambahkan field gambar
    };

    try {
      const docRef = await addDoc(collection(db, 'pertanyaan'), {
        ...newQuestion,
        createdAt: serverTimestamp()
      });

      const updatedSubQuizzes = [...subQuizzes];
      updatedSubQuizzes[selectedSubQuiz].pertanyaan.push({
        ...newQuestion,
        id: docRef.id
      });
      setSubQuizzes(updatedSubQuizzes);
      setEditingQuestion({ ...newQuestion, id: docRef.id });
    } catch (error) {
      console.error('Error adding question:', error);
    }
  };

  const handleSaveQuestion = async () => {
    if (!editingQuestion?.id) return;

    try {
      await updateDoc(doc(db, 'pertanyaan', editingQuestion.id), {
        pertanyaan: editingQuestion.pertanyaan,
        opsi: editingQuestion.opsi,
        jawabanBenar: editingQuestion.jawabanBenar,
        gambar: editingQuestion.gambar || null // Tambahkan field gambar
      });

      const updatedSubQuizzes = [...subQuizzes];
      const questionIndex = updatedSubQuizzes[selectedSubQuiz].pertanyaan
        .findIndex(q => q.id === editingQuestion.id);
      
      if (questionIndex !== -1) {
        updatedSubQuizzes[selectedSubQuiz].pertanyaan[questionIndex] = editingQuestion;
      }
      
      setSubQuizzes(updatedSubQuizzes);
      setEditingQuestion(null);
    } catch (error) {
      console.error('Error saving question:', error);
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    try {
      await deleteDoc(doc(db, 'pertanyaan', questionId));
      
      const updatedSubQuizzes = [...subQuizzes];
      updatedSubQuizzes[selectedSubQuiz].pertanyaan = 
        updatedSubQuizzes[selectedSubQuiz].pertanyaan.filter(q => q.id !== questionId);
      
      setSubQuizzes(updatedSubQuizzes);
    } catch (error) {
      console.error('Error deleting question:', error);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Manajemen Kuis</h1>
          <Settings className="w-6 h-6 text-gray-600" />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Tambah SubKuis</h2>
          <div className="flex flex-wrap sm:flex-nowrap gap-2">
            <input
              type="text"
              value={newSubQuizTitle}
              onChange={(e) => setNewSubQuizTitle(e.target.value)}
              placeholder="Nama SubKuis"
              className="flex-1 w-full p-2 border rounded"
            />
            <button
              onClick={handleAddSubQuiz}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 w-full sm:w-auto"
            >
              Tambah SubKuis
            </button>
          </div>
        </div>


        <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="bg-white rounded-xl shadow-lg p-6 sm:flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 overflow-x-auto gap-4 w-full">
            {/* Daftar SubQuiz */}
            <div className="flex gap-4 overflow-x-auto sm:overflow-visible whitespace-nowrap pb-2 w-full">
              {subQuizzes.map((subQuiz, index) => (
                <button
                  key={subQuiz.id}
                  onClick={() => setSelectedSubQuiz(index)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex-shrink-0 ${
                    selectedSubQuiz === index
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {subQuiz.judul}
                </button>
              ))}
            </div>

     
            {subQuizzes.length > 0 && (
              <button
                onClick={() => {
                  if (window.confirm('Apakah Anda yakin ingin menghapus subquiz ini?')) {
                    handleDeleteSubQuiz(subQuizzes[selectedSubQuiz].id);
                  }
                }}
                className="p-2 text-red-500 bg-red-50 hover:bg-red-300 rounded flex items-center gap-2 flex-shrink-0"
              >
                <Trash className="w-4 h-4" />
                Hapus SubKuis
              </button>
            )}
          </div>
        </div>



          <div className="space-y-6 pt-4">
          <div className="space-y-6 pt-4">
        {subQuizzes[selectedSubQuiz]?.pertanyaan.map((question, index) => (
          <div
            key={question.id}
            className="border rounded-lg p-4 hover:border-blue-300 transition-colors"
          >
            {editingQuestion?.id === question.id ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editingQuestion.pertanyaan}
                  onChange={e => setEditingQuestion({
                    ...editingQuestion,
                    pertanyaan: e.target.value
                  })}
                  className="w-full p-2 border rounded"
                  placeholder="Pertanyaan"
                />

                {/* Upload Gambar */}
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200">
                    <ImageIcon className="w-5 h-5" />
                    <span>Upload Gambar</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  {uploading && <span>Mengunggah...</span>}
                </div>

                {/* Preview Gambar */}
                {(editingQuestion.gambar || imageUrl) && (
                  <div className="relative">
                    <img
                      src={editingQuestion.gambar || imageUrl}
                      alt="Preview"
                      className="max-w-full h-auto rounded-lg"
                    />
                    <button
                      onClick={() => {
                        setEditingQuestion({
                          ...editingQuestion,
                          gambar: null
                        });
                        setImageUrl('');
                      }}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Opsi Jawaban */}
                {editingQuestion.opsi.map((option, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-2">
                    <input
                      type="radio"
                      checked={editingQuestion.jawabanBenar === optIndex}
                      onChange={() => setEditingQuestion({
                        ...editingQuestion,
                        jawabanBenar: optIndex
                      })}
                    />
                    <input
                      type="text"
                      value={option}
                      onChange={e => {
                        const newOpsi = [...editingQuestion.opsi];
                        newOpsi[optIndex] = e.target.value;
                        setEditingQuestion({
                          ...editingQuestion,
                          opsi: newOpsi
                        });
                      }}
                      className="flex-1 p-2 border rounded"
                      placeholder={`Opsi ${optIndex + 1}`}
                    />
                  </div>
                ))}
                <button
                  onClick={handleSaveQuestion}
                  className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  <Save className="w-4 h-4" />
                  Simpan
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">
                    {index + 1}. {question.pertanyaan}
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingQuestion(question)}
                      className="p-2 text-blue-500 hover:bg-blue-50 rounded"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteQuestion(question.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Tampilkan gambar jika ada */}
                {question.gambar && (
                  <div className="mb-4">
                    <img
                      src={question.gambar}
                      alt="Gambar soal"
                      className="max-w-full h-auto rounded-lg"
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  {question.opsi.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className={`p-3 rounded ${
                        question.jawabanBenar === optIndex
                          ? 'bg-green-100 border-green-300'
                          : 'bg-gray-50 border-gray-200'
                      } border`}
                    >
                      {option}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      <div className="flex flex-col sm:flex-row justify-between gap-2">
        <button
          onClick={handleAddQuestion}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 w-full sm:w-auto"
        >
          <Plus className="w-4 h-4" />
          Tambah Pertanyaan
        </button>
        <button
          onClick={backto}
          className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 w-full sm:w-auto"
        >
          <MoveLeft className="w-4 h-4" />
          Kembali
        </button>
      </div>
      </div>
    </div>
      </div>
      </div>
    </div>
  );
};

export default AdminQuiz;