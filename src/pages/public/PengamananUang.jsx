import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Eye, EyeOff, Search, Info, Sparkles, AlertTriangle } from 'lucide-react';

// PERBAIKAN: Semua path gambar sekarang menggunakan ../../asset/
import uangwarna from "../../asset/uangwarna.jpg";
import benang from "../../asset/benang.png";
import colour from "../../asset/g.gif";
import latent from "../../asset/latent.gif";
import intaglio from "../../asset/intaglio.png";
import blindcode from "../../asset/blindcode.png";
import watermark from "../../asset/watermark.png";
import rectoverso from "../../asset/rectoverso.gif";
import microtext from "../../asset/microtext.png";
import Raster from "../../asset/raster.png";
import serialnumber from "../../asset/serialnumber.png";
import UV from "../../asset/UV.png";
import oknum from "../../asset/oknum.png";
import pengamanuang from "../../asset/unsurpengaman.jpg";
import dilihat from "../../asset/DILIHAT50ribu.gif";

function PengamananUang() {
  const [activeTab, setActiveTab] = useState('visible');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 500);
  }, []);

  const securityFeatures = {
    visible: [
      {
        title: "Warna uang Rupiah terlihat terang dan jelas",
        description: "Jika dilihat, warna uang akan terlihat jelas, baik tampak depan maupun tampak belakang.",
        image: uangwarna,
        icon: <Sparkles className="w-6 h-6 text-red-500" />
      },
      {
        title: "Benang Pengaman seperti Dianyam",
        description: "Benang yang dianyam di dalam kertas uang, terlihat sebagai garis melintang dari atas ke bawah. Terdapat benang pengaman seperti dianyam pada uang Rupiah kertas pecahan Rp100.000, Rp50.000 dan Rp20.000. Khusus untuk pecahan Rp100.000 dan  Rp50.000 akan berubah warna bila dilihat dari sudut pandang tertentu​",
        image: dilihat,
        icon: <Sparkles className="w-6 h-6 text-yellow-500" />
      },
      {
        title: "Benang Pengaman seperti ditanam",
        description: "Benang yang ditanam di dalam kertas uang, terlihat sebagai garis melintang dari atas ke bawah. Terdapat benang pengaman seperti ditanam pada uang Rupiah kertas pecahan Rp10.000, Rp5.000, Rp2.000, dan Rp1.000.",
        image: benang,
        icon: <Sparkles className="w-6 h-6 text-yellow-500" />
      },
      {
        title: "Berubah warna (colour shifting)",
        description: "Tinta yang dapat berubah warna ketika dilihat dari sudut pandang berbeda (color shifting ink)",
        image: colour,
        icon: <Sparkles className="w-6 h-6 text-blue-500" />
      },
      {
        title: "Gambar tersembunyi multiwarna (multi colour latent image)",
        description: "Pencetakan dua gambar yang saling mengisi membentuk gambar utuh ketika diterawang",
        image: colour,
        icon: <Sparkles className="w-6 h-6 text-green-500" />
      },
      {
        title: "Gambar tersembunyi (latent image)",
        description: "Teknik cetak yang mampu memunculkan tulisan tersembunyi berupatulisan “BI” apabila dilihat dari sudut pandang tertentu.",
        image: latent,
        icon: <Sparkles className="w-6 h-6 text-red-500" />
      },
      {
        title: "Cetak intaglio",
        description: "Hasil cetak berbentuk relief yang terasa kasar bila diraba (tactile). Cetak intaglio ini terdapat pada angka nominal, huruf terbilang, tulisan Bank Indonesia, gambar utama, dan lambang negara Burung Garuda.",
        image: intaglio,
        icon: <Sparkles className="w-6 h-6 text-yellow-500" />
      },
      {
        title: "Kode tunanetra (blind code)",
        description: "Kode tertentu yang diperuntukkan bagi tunanetra agar dapatmengenali jenis pecahan uang.",
        image: blindcode,
        icon: <Sparkles className="w-6 h-6 text-blue-500" />
      },
      {
        title: "Tanda air (watermark)",
        description: "Suatu gambar tertentu pada bahan kertas uang yang akan terlihat bila diterawang ke arah cahaya, umumnya berupa gambar pahlawan dan ornamen (electrotype).",
        image: watermark,
        icon: <Sparkles className="w-6 h-6 text-green-500" />
      },
      {
        title: "Gambar saling isi (rectoverso)",
        description: "Hasil cetak pada bagian muka dan belakang uang yang beradu tepat dan saling mengisi, menghasilkan gambar logo BI secara utuh apabila diterawangkan ke arah cahaya.",
        image: rectoverso,
        icon: <Sparkles className="w-6 h-6 text-red-500" />
      },
    ],
    tools: [
      {
        title: "Tinta tidak tampak (invisible ink) dan tinta tampak (visible ink)",
        description: "Tinta tidak tampak (invisible ink) merupakan hasil cetak tidak kasat mata yang akan memendar dibawah sinar ultraviolet. Sedangkan tinta tampak (visible ink) merupakan gambar tertentu yang dicetak dengan tinta tampakdan akan terlihat memendar apabila disinari dengan lampu ultraviolet.",
        image: UV
      },
      {
        title: "Micro Text",
        description: "Tulisan berukuran sangat kecil yang hanya dapat dibaca dengan kaca pembesar",
        image: microtext
      },
      {
        title: "Gambar Raster",
        description: "Gambar raster merupakan unsur pengaman berupa tulisan NKRI dan angka nominal uang secara acak.",
        image: Raster
      },
      {
        title: "Nomor seri (serial number)",
        description: "Nomor seri uang yang pada umumnya dibuat asimetris. Apabila disinari lampu ultra violet, nomor seri ini akan memendar berubah warna dari merah menjadi oranye dan hitam atau biru menjadi hijau.cak.",
        image: serialnumber
      }
    ],
    invisible: [
      {
        title: "Unsur-unsur pengaman tertutup",
        description: "Unsur-unsur pengaman tertutup dapat dikenali dengan lebih mudah jika fisik uang Rupiah dalam kondisi yang baik dan bersih. Dengan demikian, setiap orang harus berpartisipasi dalam menjaga keaslian Rupiah dan menjaga Rupiah agar tidak cepat rusak, lusuh dan kotor.",
        image: pengamanuang
      },
      {
        title: "Tindakan oknum masyarakat yang merusak",
        description: "Tindakan oknum masyarakat yang merusak, menghancurkan atau mengubahRupiah akan merusak unsur-unsur pengaman Rupiah, sekaligus akan dikenaisanksi tegas sebagaimana diatur dalam perundang-undangan. Berdasarkan Pasal35 Undang-Undang Nomor 7 Tahun 2011 tentang Mata Uang, setiap orang yangmerusak, memotong, menghancurkan dan atau mengubah uang Rupiah denganmaksud merendahkan kehormatan Rupiah sebagai simbol negara diancam denganpidana penjara paling lama lima tahun dan denda paling banyak Rp1 Miliar.",
        image: oknum
      }
    ]
  };
  const tabDefinitions = {
    visible: "Unsur terbuka merupakan unsur pengaman yang dapat dideteksi oleh pancaindra, sehingga masyarakat umum bisa mengenali keaslian uang Rupiah dengan cara 3D (Dilihat, Diraba, Diterawang). Berikut ini unsur-unsur pengaman bersifat terbuka (overt) yang saat ini terdapat pada uang Rupiah.",
    tools: "Unsur pengaman semi tertutup adalah fitur yang dapat dideteksi dengan alat bantu sederhana, seperti kaca pembesar dan lampu ultraviolet. Fitur ini dirancang untuk profesi seperti kasir bank, kasir supermarket, dan bendahara, guna memudahkan identifikasi keaslian uang Rupiah. Berikut adalah unsur-unsur pengaman semi tertutup yang ada pada uang Rupiah.",
    invisible: "Unsur pengaman tertutup merupakan unsur pengaman yang hanya dapatdideteksi menggunakan media atau peralatan laboratorium/forensik. Saat ini, BankIndonesia memiliki laboratorium khusus untuk mendeteksi ciri keaslian Rupiahyang tertutup ini, bernama Bank Indonesia Counterfeit Analysis Center (BI-CAC)."
  };

  const tabInfo = {
    visible: {
      icon: <Eye className="w-6 h-6" />,
      title: "(Overt/Level 1)",
      color: "from-green-50 to-green-100",
      textColor: "text-green-600",
      borderColor: "border-green-200",
      hoverColor: "hover:bg-green-50",
      pengertian :"Terbuka",
    },
    tools: {
      icon: <Search className="w-6 h-6" />,
      title: "(SemiCovert/Level 2)",
      color: "from-blue-50 to-blue-100",
      textColor: "text-blue-600",
      borderColor: "border-blue-200",
      hoverColor: "hover:bg-blue-50",
      pengertian :"Semi Terutup",
    },
    invisible: {
      icon: <EyeOff className="w-6 h-6" />,
      title: "(covert/level 3)",
      color: "from-purple-50 to-purple-100",
      textColor: "text-purple-600",
      borderColor: "border-purple-200",
      hoverColor: "hover:bg-purple-50",
      pengertian :"Tertutup",
    }
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen pt-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-blue-900 mb-4">
            Unsur Pengaman Uang Rupiah
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Mengenal berbagai fitur keamanan pada mata uang Rupiah untuk mencegah pemalsuan
          </p>
        </motion.div>


        {/* Main Features Section */}
        <section className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-8 flex items-center justify-center gap-2">
              <Shield className="w-8 h-8 text-blue-500" />
              Jenis Unsur Pengaman
            </h2>

            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {Object.entries(tabInfo).map(([key, info]) => (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
                    activeTab === key
                      ? `bg-gradient-to-r ${info.color} ${info.textColor} font-bold shadow-md`
                      : `bg-white ${info.textColor} border ${info.borderColor} ${info.hoverColor}`
                  }`}
                >
                  {info.icon}
                  {info.title}
                  <br></br>
                  {info.pengertian}
                </motion.button>
              ))}
            </div>

             {/* pengertian  */}

             <motion.div
                key={activeTab} Y
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 10 }} 
                transition={{ duration: 0.3 }} 
                className="mb-8 text-center font-sans"
            >
                <h5 className="text-gray-600 font-bold">{tabDefinitions[activeTab]}</h5>
            </motion.div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {securityFeatures[activeTab].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden"
                >
                  <div className="h-48 overflow-hidden relative">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    {feature.icon && (
                      <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-lg">
                        {feature.icon}
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Info Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-center text-blue-900 mb-8 flex items-center justify-center gap-2">
              <Info className="w-8 h-8 text-blue-500" />
              Pentingnya Mengenal Unsur Pengaman
            </h2>
            <p className="text-center text-gray-600 max-w-3xl mx-auto mb-8">
              Memahami unsur pengaman pada uang Rupiah membantu kita mengenali keaslian uang dan mencegah peredaran uang palsu. Mari bersama-sama menjaga keaslian Rupiah untuk ekonomi Indonesia yang lebih baik.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex justify-center"
            >

            </motion.div>
          </div>
        </motion.section>
        <p className="opacity-50"> <i>Referensi: Buku 1-Seri Cinta Rupiah 250322</i><br/>https://www.bi.go.id/id/rupiah/gambar-uang/Default.aspx </p>
      </div>
    </div>
  );
}

export default PengamananUang;