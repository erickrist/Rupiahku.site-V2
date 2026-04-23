import React, { useState } from "react";
import Logo from "../../asset/logo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css/animate.min.css";

// Data pelajaran
const lessons = [
  {
    id: 1,
    title: "Pembelajaran 01: ​Cinta Rupiah - Keaslian & Merawat Rupiah",
    time: "25 mins",
    description:
      "Cinta Rupiah merupakan perwujudan dari kemampuan Masyarakat untuk mengenal karakteristik dan desain Rupiah, memperlakukan Rupiah secara tepat, menjaga dirinya dari kejahatan uang palsu.",
    description2: "3 Cinta dengan: Mengenali, Merawat, Menjaga",
    videoUrl: "https://youtu.be/zUUSeNVSWe0?si=X62tQDBEEDwyQnY8",
  },
  {
    id: 2,
    title: "Pembelajaran 02: Bangga Rupiah - Identitas dan Simbol Bangsa",
    time: "20 mins",
    description:
      "Bangga Rupiah merupakan perwujudan dari kemampuan ​Masyarakat memahami rupiah sebagai alat pembayaran yang SAH, simbol kedaulatan NKRI, dan alat pemersatu bangsa.",
    description2: "3 Bangga sebagai: Simbol Kedaulatan, Pembayaran yang SAH, Pemersatu Bangsa.",
    videoUrl: "https://youtu.be/ASkS5LsQQSs?si=VMM5ASqVmOVbKW0h",
  },
  {
    id: 3,
    title: "Pembelajaran 03: Paham Rupiah - Fungsi Rupiah dalam Perekonomian​​",
    time: "25 mins",
    description:
      "Paham Rupiah merupakan perwujudan kemampuan Masyarakat memahami peran Rupiah dalam peredaran uang, stabilitas ekonomi, dan fungsinya sebagai alat penyimpan nilai kemampuan.",
    description2: "3 Paham dalam: Bertransaksi, Berbelanja, Berhemat.",
    videoUrl: "https://youtu.be/tR5vdJfeFb0?si=g_STNyQaqDUriyWX",
  },
];

const LearningPage = () => {
  const [selectedLesson, setSelectedLesson] = useState(null);

  const renderVideo = (videoUrl) => {
    const videoId = videoUrl.split("v=")[1] || videoUrl.split("/").pop();
    return (
      <iframe
        className="w-100 mt-4 rounded animate__animated animate__fadeIn"
        height="315"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    );
  };

  return (
    <div className="bg-light">
      {/* Header */}
      <div className="bg-primary text-white py-3 text-center shadow-sm">
        <h1 className="mb-0">Cinta, Bangga, Paham Rupiah</h1>
        <p className="mb-0">Belajar tentang Rupiah dengan cara yang menyenangkan!</p>
      </div>

      {/* Main Content */}
      <div className="container-fluid mt-4">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3 bg-primary text-white py-4 animate__animated animate__fadeInLeft">
            <h2 className="text-center">Daftar Pelajaran</h2>
            <div className="mt-3">
              {lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  className="btn btn-light text-primary w-100 text-start mb-2 rounded shadow-sm"
                  onClick={() => setSelectedLesson(lesson)}
                >
                  <span className="fw-bold">{lesson.title}</span> <br />
                  <small className="text-muted">{lesson.time}</small>
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="col-md-9 py-4 animate__animated animate__fadeInRight">
            <h2 className="text-primary text-center mb-4">
              {selectedLesson
                ? selectedLesson.title
                : "Pilih Pelajaran untuk Memulai"}
            </h2>
            {selectedLesson ? (
              <div className="bg-white shadow rounded p-4">
                <p>{selectedLesson.description}</p>
                <p>{selectedLesson.description2}</p>
                {renderVideo(selectedLesson.videoUrl)}
              </div>
            ) : (
              <p className="text-muted text-center">
                Pilih pelajaran dari daftar di sebelah kiri untuk memulai.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white py-3 text-center mt-4">
        <img src={Logo} alt="Logo" className="mb-2" style={{ width: "50px" }} />
        <p className="mb-0">&copy; 2025 - RupiahKu | Bank Indonesia</p>
      </footer>
    </div>
  );
};

export default LearningPage;
