import React, { useEffect, useState } from 'react';
import { Banknote, Sparkles, AlertTriangle, RefreshCcw, Shield, Building2 } from 'lucide-react';
import fotoULE from "../../asset/20depan.jpg";
import fotoUTLE from "../../asset/UTLE.jpg"
import uangcacat from "../../asset/uangcacat.png";
import uanglusuh from "../../asset/uanglusuh.png";

function KualitasUangRupiah() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 500);
  }, []);

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen pt-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">
            Kualitas Uang Rupiah
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Memahami standar dan kebijakan Bank Indonesia dalam menjaga kualitas uang Rupiah yang beredar.
          </p>
        </div>

        {/* Jenis Uang Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-8 flex items-center justify-center gap-2">
              <Banknote className="w-8 h-8 text-blue-500" />
              Jenis Uang Berdasarkan Kualitas
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* ULE Card */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-8 h-8 text-green-600" />
                  <h3 className="text-xl font-bold text-green-800">Uang Layak Edar (ULE)</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Uang asli yang masih dalam kondisi baik dan dapat digunakan untuk transaksi sehari-hari.
                </p>
               
                <div className="bg-white p- rounded-lg">
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                    <img
                    src= {fotoULE}
                    className="w-full rounded-lg shadow-md hover:scale-105 transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* UTLE Card */}
              <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                  <h3 className="text-xl font-bold text-red-800">Uang Tidak Layak Edar (UTLE)</h3>
                </div>
                <p className="text-gray-700">
                  Uang asli yang sudah tidak layak digunakan karena rusak, lusuh, atau cacat.
                </p>
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                    <img
                    src= {fotoUTLE}
                    className="w-full rounded-lg shadow-md hover:scale-105 transition-all duration-300"
                    />
                </div>
              </div>
            </div>

            {/* UTLE Types */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {[
                {
                  title: "Uang Lusuh",
                  description: "Uang dengan bentuk fisik tidak berubah tetapi kondisinya telah berubah dari aslinya",
                  imageNeeded: uanglusuh,
                },
                {
                  title: "Uang Cacat",
                  description: "Uang hasil cetak yang spesifikasinya tidak sesuai standar Bank Indonesia",
                  imageNeeded: uangcacat,
                },
                {
                  title: "Uang Rusak",
                  description: "Uang yang telah berubah fisik karena terbakar, berlubang, atau robek",
                  imageNeeded: fotoUTLE,
                },
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
                  <h4 className="text-lg font-semibold text-blue-900 mb-3">{item.title}</h4>
                  <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                  <img
                    src={item.imageNeeded} 
                    alt={item.title}
                    className="w-full rounded-lg shadow-md hover:scale-90 transition-all duration-300"
                  />  
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clean Money Policy Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-8 flex items-center justify-center gap-2">
              <RefreshCcw className="w-8 h-8 text-blue-500" />
              Clean Money Policy
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Building2 className="w-8 h-8 text-blue-500" />,
                  title: "Distribusi Merata",
                  description: "Penyebaran uang ke seluruh wilayah Indonesia",
                },
                {
                  icon: <RefreshCcw className="w-8 h-8 text-green-500" />,
                  title: "Penggantian Uang",
                  description: "Mengganti uang lusuh atau rusak dengan yang baru",
                },
                {
                  icon: <Shield className="w-8 h-8 text-red-500" />,
                  title: "Pencegahan",
                  description: "Mencegah peredaran uang palsu melalui edukasi",
                },
              ].map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    {item.icon}
                    <h3 className="text-lg font-semibold text-blue-900">{item.title}</h3>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Strategi Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-8 flex items-center justify-center gap-2">
              <Shield className="w-8 h-8 text-blue-500" />
              Strategi Peningkatan Kualitas
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Pengembangan Teknologi Inovasi Bahan",
                  description:
                    "Uang Rupiah dibuat dari serat kapas yang kuat. Dulu, pernah juga digunakan bahan polimer, tapi sekarang lebih sering memakai serat kapas agar lebih baik.",
                },
                {
                  title: "Pengembangan Teknologi Cetak",
                  description:
                    "Bank Indonesia melapisi uang dengan pelindung agar tidak mudah kotor atau rusak. Bahannya juga dibuat lebih tahan lama. (durable paper).",
                },
              ].map((item, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl shadow-md">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <p className="opacity-50"> <i>Referensi: Buku 1-Seri Cinta Rupiah 250322</i><br/>https://www.bi.go.id/id/rupiah/gambar-uang/Default.aspx </p>
      </div>
    </div>
  );
}

export default KualitasUangRupiah;