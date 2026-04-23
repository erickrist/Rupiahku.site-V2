import { collection, addDoc } from 'firebase/firestore';
import { db, serverTimestamp } from '../../services/firebaseConfig'; // Pastikan ini sesuai dengan config Firestore-mu

const addSubQuizzes = async (quizId) => {
  const subQuizData = [
    { judul: "Cinta", deskripsi: "Materi tentang cinta rupiah", quizId },
    { judul: "Bangga", deskripsi: "Materi tentang bangga rupiah", quizId },
    { judul: "Paham", deskripsi: "Materi tentang paham rupiah", quizId }
  ];

  try {
    for (const subQuiz of subQuizData) {
      await addDoc(collection(db, "subQuiz"), {
        ...subQuiz,
        createdAt: serverTimestamp()
      });
    }
    console.log("SubQuizzes berhasil ditambahkan!");
  } catch (error) {
    console.error("Gagal menambahkan SubQuizzes:", error);
  }
};

export default addSubQuizzes;
