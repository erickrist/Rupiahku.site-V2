import React from 'react';
import { motion } from 'framer-motion';
import { Building, PiggyBank, Ban as Bank, ArrowRightLeft, CircleDollarSign, Wallet, Scale, Banknote } from 'lucide-react';
import jenisuang from "../../asset/jenisuang.png";

function PeranRupiah() {
  const sections = [
    {
      title: "Peran Rupiah dalam Lembaga Keuangan",
      icon: <Bank className="w-12 h-12 text-blue-500" />,
      content: [
        {
          subtitle: "Apa itu Lembaga Keuangan?",
          points: [
            "Bank adalah Lembaga yang dapat menghimpun dana dari masyarakat  dalam bentuk simpanan ",
            "Bank adalah Lembaga yang dapat menghimpun dana dari lembaga dalam bentuk simpanan ",
            "Bank menyalurkannya dalam bentuk kredit atau pembiyayaan",
            "Semua kegiatan bank menggunakan Uang Rupiah"
          ]
        }
      ],
      image: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&q=80&w=2400"
    },
    {
      title: "Jenis Uang yang Beredar",
      icon: <Banknote className="w-12 h-12 text-yellow-500" />,
      content: [
        {
          subtitle: "M0 - Uang Primer",
          points: [
            "Uang tunai kertas dan logam (uang kartal) yang kita pegang",
            "Uang yang disimpan bank (saldo rekening giro) di Bank Indonesia"
          ]
        },
        {
          subtitle: "M1 - Uang Beredar Sempit",
          points: [
            "Uang tunai kertas dan logam (uang kartal) di masyarakat",
            "Uang giral (saldo rekening giro)"
          ]
        },
        {
          subtitle: "M2 - Uang Beredar Luas",
          points: [
            "Uang Kartal",
            "Uang Giral (saldo rekening giro)",
            "Uang Kuasi(Tabungan, deposito, valas, dan Surat Berharga)"
          ]
        }
      ],
      image: jenisuang
    },
    {
      title: "Likuiditas Bank",
      icon: <Scale className="w-12 h-12 text-green-500" />,
      content: [
        {
          subtitle: "Apa itu Likuiditas?",
          points: [
            "Kemampuan bank membayar ketika ada yang mengambil uangnya",
            "Semakin banyak uang yang dimiliki bank, semakin baik likuiditasnya",
            "Bank Indonesia membantu jika ada bank yang kekurangan uang",
            "Likuiditas yang baik membuat bank dipercaya masyarakat"
          ]
        }
      ],
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=2400"
    }
  ];

  const moneyTypes = [
    {
      icon: <CircleDollarSign className="w-8 h-8" />,
      title: "Uang Kartal",
      description: "Uang kertas dan logam yang kita gunakan sehari-hari"
    },
    {
      icon: <Wallet className="w-8 h-8" />,
      title: "Uang Giral",
      description: "Uang yang ada di rekening giro bank"
    },
    {
      icon: <PiggyBank className="w-8 h-8" />,
      title: "Uang Kuasi",
      description: "Tabungan, deposito, dan uang dalam mata uang asing"
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12 px-4"
      >
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Peran Rupiah dalam Perekonomian
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Mari belajar tentang bagaimana Rupiah bekerja dalam sistem keuangan Indonesia! 🏦
        </p>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {sections.map((section, index) => (
          <motion.section
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="mb-16"
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden ">
              <div className="grid md:grid-cols-2 gap-8 p-8 text-xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-50 p-3 rounded-full">
                      {section.icon}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {section.title}
                    </h2>
                  </div>
                  {section.content.map((contentBlock, i) => (
                    <div key={i} className="space-y-4">
                      <h3 className="text-xl font-semibold text-blue-700">
                        {contentBlock.subtitle}
                      </h3>
                      <ul className="space-y-3">
                        {contentBlock.points.map((point, j) => (
                          <motion.li
                            key={j}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: j * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <ArrowRightLeft className="w-5 h-5 text-blue-500 mt-1" />
                            <span className="text-gray-700">{point}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="relative">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="rounded-xl shadow-lg w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.section>
        ))}

        {/* Money Types */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">
            Jenis-Jenis Uang di Indonesia
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {moneyTypes.map((type, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl shadow-md"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-white p-2 rounded-full text-blue-500">
                    {type.icon}
                  </div>
                  <h3 className="text-xl font-bold text-blue-900">
                    {type.title}
                  </h3>
                </div>
                <p className="text-gray-700">
                  {type.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Bank Indonesia Role */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-8 rounded-2xl">
            <div className="flex justify-center mb-4">
              <Building className="w-16 h-16" />
            </div>
            <h2 className="text-2xl font-bold mb-4">
              Bank Indonesia
            </h2>
            <p className="text-lg mb-6">
              Bank Indonesia adalah bank yang mengatur semua bank di Indonesia. Mereka membuat dan mengatur uang Rupiah agar ekonomi kita tetap sehat.
            </p>
          </div>
        </motion.section>
        <p className="opacity-50"> <i>Referensi: Buku 3-Seri Paham Rupiah 250322</i></p>
      </div>
    </div>
  );
}

export default PeranRupiah;