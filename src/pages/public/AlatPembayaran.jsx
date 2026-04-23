import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Banknote,Scale,Store,CheckCircle2, Globe, FileText,Ban,Receipt,CreditCard} from 'lucide-react';
import kewajibannkri from '../../asset/kewajibannkri.png';
import pengecualian from "../../asset/pengecualian.png";
function AlatPembayaran() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  const mainSections = [
    {
      title: "Kewajiban Penggunaan Rupiah di NKRI",
      icon: <Banknote className="w-8 h-8 text-green-500" />,
      description: "Berdasarkan UU Nomor 7 Tahun 2011 dan PBI Nomor 17/3/PBI/2015, setiap transaksi di wilayah NKRI wajib menggunakan Rupiah.",
      points: [
        "Setiap transaksi yang mempunyai tujuan pembelajaran",
        "Penyelesaian kewajiban lainnya yang harus dipenuhi dengan uang",
        "Transaksi keuangan lainnya mencakup penyetoran Rupiah dalam berbagai nominal oleh nasabah ke Bank",
        "Kewajiban penggunaan Rupiah berlaku untuk transaksi tunai dengan uang fisik serta nontunai melalui cek, bilyet giro, kartu, dan uang elektronik."
      ],
      image: kewajibannkri
    },
    {
      title: "Resiko Hukum atas Penggunaan Pembayaran Selain Rupiah",
      icon: <Globe className="w-8 h-8 text-blue-500" />,
      description: "Terdapat beberapa transaksi yang dikecualikan dari kewajiban penggunaan Rupiah sesuai PBI Nomor 17/3/PBI/2015.",
      points: [
        "Pengawasan Langsung dan Tidak Langsung",
        "Pengawasan Langsung diperiksa langsung oleh Bank Indonesia",
        "Pengawasan Tidak Langsung melalu kegiatan analisis dan evaluasi",
      ],
      image: pengecualian
    },
  ];

  const transactionTypes = [
    {
      icon: <Receipt className="w-12 h-12 text-green-500" />,
      title: "Transaksi Wajib Rupiah",
      examples: [
        "Transaksi pembayaran",
        "Penyelesaian kewajiban",
        "Transaksi keuangan lainnya",
        "Penyetoran uang ke bank"
      ],
      color: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: <CreditCard className="w-12 h-12 text-blue-500" />,
      title: "Metode Pembayaran",
      examples: [
        "Uang kertas dan logam (tunai)",
        "Cek dan bilyet giro",
        "Kartu kredit dan debit",
        "Uang elektronik"
      ],
      color: "bg-blue-50",
      borderColor: "border-blue-200"
    }
  ];

  const sanctions = [
    {
      title: "Sanksi Administratif",
      icon: <FileText className="w-8 h-8" />,
      items: [
        "Teguran tertulis",
        "Kewajiban membayar",
        "Larangan ikut lalu lintas pembayaran"
      ],
      color: "bg-yellow-50"
    },
    {
      title: "Sanksi Kewajiban Membayar",
      icon: <Scale className="w-8 h-8" />,
      items: [
        "1% dari nilai transaksi",
        "Maksimal Rp1 miliar",
        "Berlaku setelah 2 kali teguran"
      ],
      color: "bg-orange-50"
    },
    {
      title: "Sanksi Pidana",
      icon: <Ban className="w-8 h-8" />,
      items: [
        "Kurungan maksimal 1 tahun",
        "Denda maksimal Rp200 juta",
        "Berlaku untuk penolakan Rupiah"
      ],
      color: "bg-red-50"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pt-20">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16 px-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
          Rupiah sebagai Alat Pembayaran yang Sah
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Dasar hukum dan ketentuan penggunaan Rupiah di wilayah Negara Kesatuan Republik Indonesia
        </p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4"
      >
        {/* Main Sections */}
        {mainSections.map((section, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="mb-16 bg-white rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  {section.icon}
                  <h2 className="text-2xl font-bold text-gray-900">
                    {section.title}
                  </h2>
                </div>
                <p className="text-gray-600 mb-6 text-lg">{section.description}</p>
                <ul className="space-y-4">
                  {section.points.map((point, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.2 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="relative h-[300px] md:h-auto">
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        ))}

        {/* Transaction Types */}
        <motion.div
          variants={itemVariants}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-center mb-8 flex items-center justify-center gap-2">
            <Store className="w-8 h-8 text-blue-500" />
            <span>Transaksi dan Metode Pembayaran</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {transactionTypes.map((type, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className={`${type.color} border-2 ${type.borderColor} rounded-2xl p-8 shadow-lg`}
              >
                <div className="flex items-center gap-4 mb-6">
                  {type.icon}
                  <h3 className="text-xl font-bold">{type.title}</h3>
                </div>
                <ul className="space-y-3">
                  {type.examples.map((example, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sanctions Section */}
        <motion.div
          variants={itemVariants}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-center mb-8 flex items-center justify-center gap-2">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <span>Sanksi Pelanggaran</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {sanctions.map((sanction, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className={`${sanction.color} rounded-2xl p-6 shadow-lg`}
              >
                <div className="flex items-center gap-3 mb-4">
                  {sanction.icon}
                  <h3 className="text-lg font-bold">{sanction.title}</h3>
                </div>
                <ul className="space-y-2">
                  {sanction.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Legal Basis */}
        <motion.div
          variants={itemVariants}
          className="mb-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-white"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center justify-center gap-2">
            <FileText className="w-8 h-8" />
            Dasar Hukum
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <h3 className="font-bold mb-4">UU Nomor 7 Tahun 2011</h3>
              <p>Tentang Mata Uang yang menegaskan kewajiban penggunaan Rupiah dalam setiap transaksi di wilayah NKRI.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <h3 className="font-bold mb-4">PBI Nomor 17/3/PBI/2015</h3>
              <p>Tentang Kewajiban Penggunaan Rupiah di Wilayah Negara Kesatuan Republik Indonesia.</p>
            </div>
          </div>
        </motion.div>
        <p className="opacity-50"> <i>Referensi: Buku 2-Seri Bangga Rupiah 250322</i></p>
      </motion.div>
    </div>
  );
}

export default AlatPembayaran;