import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs,
  query,
  where,
  serverTimestamp, 
  enableIndexedDbPersistence,
} from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBw97FDkH1Iiq4-X3MAAW6wxbg6J2ehD2c",
  authDomain: "rupiahku-e2b30.firebaseapp.com",
  projectId: "rupiahku-e2b30",
  storageBucket: "rupiahku-e2b30.appspot.com",
  messagingSenderId: "613249925378",
  appId: "1:613249925378:web:60cd7a9a3c4360c7f3821b",
  measurementId: "G-N645X3V1RY",
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

enableIndexedDbPersistence(db)
  .then(() => {
    console.log("Offline mode enabled for Firestore.");
  })
  .catch((err) => {
    console.error("Error enabling offline mode:", err);
  });

// Fungsi untuk menyimpan identitas siswa
const saveIdentitas = async (identitasData) => {
  try {
    const docRef = await addDoc(collection(db, "identitas"), {
      ...identitasData,
      createdAt: serverTimestamp(),
    });
    console.log("Identitas berhasil disimpan dengan ID:", docRef.id);
    return docRef;
  } catch (error) {
    console.error("Gagal menyimpan identitas:", error);
    throw error;
  }
};

// Fungsi untuk mendapatkan quiz
const getQuizzes = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "quiz"));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Gagal mengambil quiz:", error);
    throw error;
  }
};

// Fungsi untuk mendapatkan sub quiz berdasarkan quiz ID
const getSubQuizzes = async (quizId) => {
  try {
    const q = query(collection(db, "subQuiz"), where("quizId", "==", quizId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Gagal mengambil sub quiz:", error);
    throw error;
  }
};

// Fungsi untuk mendapatkan pertanyaan berdasarkan sub quiz ID
const getPertanyaan = async (subQuizId) => {
  try {
    const q = query(collection(db, "pertanyaan"), where("subQuizId", "==", subQuizId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Gagal mengambil pertanyaan:", error);
    throw error;
  }
};

// Fungsi untuk menyimpan jawaban siswa
const saveJawabanSiswa = async (jawabanData) => {
  try {
    const docRef = await addDoc(collection(db, "jawabanSiswa"), {
      ...jawabanData,
      createdAt: serverTimestamp(),
    });
    console.log("Jawaban berhasil disimpan dengan ID:", docRef.id);
    return docRef;
  } catch (error) {
    console.error("Gagal menyimpan jawaban:", error);
    throw error;
  }
};

const getJawabanSiswa = async (identitasId, subQuizId) => {
  try {
    const q = query(
      collection(db, "jawabanSiswa"),
      where("identitasId", "==", identitasId),
      where("subQuizId", "==", subQuizId)
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Gagal mengambil jawaban siswa:", error);
    throw error;
  }
};

export { 
  app, 
  auth, 
  db, 
  storage, 
  analytics, 
  serverTimestamp,
  saveIdentitas,
  getQuizzes,
  getSubQuizzes,
  getPertanyaan,
  saveJawabanSiswa,
  getJawabanSiswa
};