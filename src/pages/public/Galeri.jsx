import React, { useState } from "react";
import { createPortal } from "react-dom"; // PERBAIKAN: Import Portal untuk Modal Anti-Nabrak
import { motion, AnimatePresence } from "framer-motion";
import { Banknote, Coins, Award, X, Sun, Moon, Sparkles } from 'lucide-react';

// Import Aset
import seratusdepan from "../../asset/100depan.jpg"
import seratusbekalang from "../../asset/100belakang.jpg"
import seratusUVD from "../../asset/100UVD.jpeg";
import seratusUVB from "../../asset/100UVB.jpeg";
import limapuluhdepan from "../../asset/50depan.jpg";
import limapuluhbelakang from "../../asset/50belakang.jpg";
import limapuluhUVD from "../../asset/50UVD.jpeg";
import limapuluhUVB from "../../asset/50UVB.jpeg";
import duapuluhdepan from "../../asset/20depan.jpg";
import duapuluhbelakang from "../../asset/20belakang.jpg";
import duapuluhUVD from "../../asset/20UVD.jpeg";
import duapuluhUVB from "../../asset/20UVB.jpeg";
import sepuluhdepan from "../../asset/10depan.jpg";
import sepuluhbelakang from "../../asset/10belakang.jpg";
import sepuluhUVD from "../../asset/10UVD.jpeg";
import sepuluhUVB from "../../asset/10UVB.jpeg";
import limadepan from "../../asset/5depan.jpg";
import limabelakang from "../../asset/5belakang.jpg";
import limaUVD from "../../asset/5UVD.jpeg";
import limaUVB from "../../asset/5UVB.jpeg";
import duadepan from "../../asset/2depan.jpg";
import duabelakang from "../../asset/2belakang.jpg";
import duaUVD from "../../asset/2UVD.jpeg";
import duaUVB from "../../asset/2UVB.jpeg";
import satudepan from "../../asset/1depan.jpg";
import satubelakang from "../../asset/1belakang.jpg";
import satuUVD from "../../asset/1UVD.jpeg";
import satuUVB from "../../asset/1UVB.jpeg";
import satukoind from "../../asset/1koin.png";
import satukoinb from "../../asset/1koinb.png";
import limaratuskoind from "../../asset/500koind.png";
import limaratuskoinb from "../../asset/500koinb.png";
import duaratuskoind from "../../asset/200koind.png";
import duaratuskoinb from "../../asset/200koinb.png";
import seratuskoind from "../../asset/100koind.png";
import seratuskoinb from "../../asset/100koinb.png";
import seribukoinbl from "../../asset/100koinbl.jpeg";
import seribukoindl from "../../asset/100koindl.jpeg";
import limaratuskoindl from "../../asset/500koindl.jpeg";
import limaratuskoinbl from "../../asset/500koinbl.jpeg";
import duaratuskoindl from "../../asset/200koindl.jpeg";
import duaratuskoinbl from "../../asset/200koinbl.jpeg";
import seratuskoinblama from "../../asset/100koinblama.jpeg";
import seratuskoindlama from "../../asset/100koindlama.jpeg";
import limapuluhkoinb from "../../asset/50koinb.png";
import limapuluhkoind from "../../asset/50koind.png";
import saturpkoinb from "../../asset/1rpkoinb.jpeg";
import saturpkoind from "../../asset/1rpkoind.jpeg";
import uangkhusus from "../../asset/uangkhusus.jpg";
import uangkhususb from "../../asset/uangkhususb.jpg";
import seratusuncutb from "../../asset/100kuncutb.png";
import seratusuncutd from "../../asset/100kuncutd.png";
import seratusuncutb2 from "../../asset/100kuncutb2.png";
import seratusuncutd2 from "../../asset/100kuncutd2.png";
import limapuluhuncutb from "../../asset/50kuncutb.png";
import limapuluhuncutd from "../../asset/50kuncutd.png";
import limapuluhuncutb2 from "../../asset/50kuncutb2.png";
import limapuluhuncutd2 from "../../asset/50kuncutd2.png";
import duapuluhuncutb from "../../asset/20kuncutb.png";
import duapuluhuncutd from "../../asset/20kuncutd.png";
import duapuluhuncutb2 from "../../asset/20kuncutb2.png";
import duapuluhuncutd2 from "../../asset/20kuncutd2.png";
import sepuluhuncutb from "../../asset/10kuncutb.png";
import sepuluhuncutd from "../../asset/10kuncutd.png";
import sepuluhuncutb2 from "../../asset/10kuncutb2.png";
import sepuluhuncutd2 from "../../asset/10kuncutd2.png";
import duauncutb from "../../asset/2kuncutb.png";
import duauncutd from "../../asset/2kuncutd.png";
import duauncutb2 from "../../asset/2kuncutb2.png";
import duauncutd2 from "../../asset/2kuncutd2.png";
import seratusCOTWd from "../../asset/150kCOTWd.png";
import seratusCOTWb from "../../asset/150kCOTWb.png";
import sepuluhCOTWd from "../../asset/10kCOTWd.png";
import sepuluhCOTWb from "../../asset/10kCOTWb.png";
import limaratusribud from "../../asset/500kd.png";
import limaratusribub from "../../asset/500kb.png";
import limaratusribub2 from "../../asset/500kb2.png";
import limaratusribud2 from "../../asset/500kd2.png";
import duapuluhlimab from "../../asset/25kb.png";
import duapuluhlimab2 from "../../asset/25kb2.png";
import duapuluhlimad from "../../asset/25kd.png";
import duapuluhlimad2 from "../../asset/25kd2.png";
import tujuhlimaUVB from "../../asset/75kUVbjpg.jpg";
import tujuhlimaUVD from "../../asset/75kUV.jpg";
import seratusbekalang2016 from "../../asset/100000-TE2016-belakang.jpg";
import seratusdepan2016 from "../../asset/100000-TE2016-depan.jpg";
import seratusUVB2016 from "../../asset/100000-TE2016-belakang-UV.jpg";
import seratusUVD2016 from "../../asset/100000-TE2016-depan-UV.jpg";
import limapuluhbekalang2016 from "../../asset/50000-TE2016-belakang.jpg";
import limapuluhdepan2016 from "../../asset/50000-TE2016-depan.jpg";
import limapuluhUVB2016 from "../../asset/50000-TE2016-belakang-UV.jpg";
import limapuluhUVD2016 from "../../asset/50000-TE2016-depan-UV.jpg";
import duapuluhbekalang2016 from "../../asset/20000-TE2016-belakang.jpg";
import duapuluhdepan2016 from "../../asset/20000-TE2016-depan.jpg";
import duapuluhUVB2016 from "../../asset/20000-TE2016-belakang-UV.jpg";
import duapuluhUVD2016 from "../../asset/20000-TE2016-depan-UV.jpg";
import sepuluhbekalang2016 from "../../asset/10000-TE2016-belakang.jpg";
import sepuluhdepan2016 from "../../asset/10000-TE2016-depan.jpg";
import sepuluhUVB2016 from "../../asset/10000-TE2016-belakang-UV.jpg";
import sepuluhUVD2016 from "../../asset/10000-TE2016-depan-UV.jpg";
import limabelakang2016 from "../../asset/5000-TE2016-belakang.jpg";
import limadepan2016 from "../../asset/5000-TE2016-depan.jpg";
import limaUVB2016 from "../../asset/5000-TE2016-belakang-UV.jpg";
import limaUVD2016 from "../../asset/5000-TE2016-depan-UV.jpg";
import duabelakang2016 from "../../asset/2000-TE2016-belakang.jpg";
import duadepan2016 from "../../asset/2000-TE2016-depan.jpg";
import duaUVB2016 from "../../asset/2000-TE2016-belakang-UV.jpg";
import duaUVD2016 from "../../asset/2000-TE2016-depan-UV.jpg";
import satubelakang2016 from "../../asset/1000-TE2016-belakang.jpg";
import satudepan2016 from "../../asset/1000-TE2016-depan.jpg";
import satuUVB2016 from "../../asset/1000-TE2016-belakang-UV.jpg";
import satuUVD2016 from "../../asset/1000-TE2016-depan-UV.jpg";
import seratusdepan2014 from "../../asset/100Ribu-Depan-2014.jpeg";
import seratusbelakang2014 from "../../asset/100Ribu-Belakang-2014.jpeg";
import duabelakang2009 from "../../asset/2Ribu-Belakang-2009.jpeg";
import duadepan2009 from "../../asset/2Ribu-Depan-2009.jpeg";
import limapuluhdepan2005 from "../../asset/50000_2005a.png";
import limapuluhbelakang2005 from "../../asset/50000_2005b.png";
import limapuluhdepan2011 from "../../asset/50000_2011a.png";
import limapuluhbelakang2011 from "../../asset/50000_2011b.png";
import sepuluhdepan2005 from "../../asset/10000_2005a.png";
import sepuluhbelakang2005 from "../../asset/10000_2005b.png";
import sepuluhdepan2011 from "../../asset/10000_2010a.png";
import sepuluhbelakang2011 from "../../asset/10000_2010b.png";
import seratusbelakang2004 from "../../asset/Rp100000-2004-belakang-spesimen.jpg";
import seratusdepan2004 from "../../asset/Rp100000-2004-depan-spesimen.jpg";
import seratusbelakang2011 from "../../asset/100000_2011b.png";
import seratusdepan2011 from "../../asset/100000_2011a.png";
import duapuluhbelakang2011 from "../../asset/20000_2011b.png";
import duapuluhdepan2011 from "../../asset/20000_2011a.png";
import duapuluhbelakang2004 from "../../asset/Rp20000-2004-belakang-spesimen.jpg";
import duapuluhdepan2004 from "../../asset/Rp20000-2004-depan-spesimen.jpg";
import limabelakang2001 from "../../asset/Rp5000-2001-belakang-spesimen.jpg"
import limadepan2001 from "../../asset/Rp5000-2001-depan-spesimen.jpg";
import satubelakang2000 from "../../asset/Rp1000-2000-belakang-spesimen.jpg";
import satudepan2000 from "../../asset/Rp1000-2000-depan-spesimen.jpg";
import satusend from "../../asset/Rp1sen-1964-depan-spesimen.jpg";
import satusenb from "../../asset/Rp1sen-1964-belakang-spesimen.jpg";

// STRING SVG ORGANIC LIQUID UNTUK WATERMARK
const liquidPatternLight = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='none' stroke='%233b82f6' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`;
const liquidPatternDark = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 1000' preserveAspectRatio='xMidYMid slice'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='180' stroke-linecap='round'%3E%3Cpath d='M -200 150 C 300 400, 500 -150, 900 200 C 1300 550, 1500 -100, 1900 250'/%3E%3Cpath d='M -200 650 C 200 950, 600 250, 1000 650 C 1400 1050, 1600 400, 1900 700'/%3E%3Cpath d='M 250 -200 C 550 200, -150 500, 250 900 C 650 1300, -50 1500, 350 1900'/%3E%3Cpath d='M 1150 -200 C 1500 300, 750 600, 1150 1000 C 1550 1400, 850 1600, 1250 1900'/%3E%3Cpath d='M -200 -200 C 400 300, 300 800, 900 1200 C 1500 1600, 1200 1800, 1800 2000'/%3E%3C/g%3E%3C/svg%3E")`;

const GaleriUang = () => {
  const [selectedMoney, setSelectedMoney] = useState(null);

  const sections = {
    kertas: {
      title: "Uang Kertas",
      icon: <Banknote className="w-8 h-8 md:w-10 md:h-10 text-blue-600 dark:text-blue-400" />,
      data: [
        {
          id: "100k",
          images: {
            depan: seratusdepan,
            belakang: seratusbekalang,
            uvDepan: seratusUVD,
            uvBelakang: seratusUVB,
          },
          nominal: "Rp 100.000",
          tahun: "2022",
          tokoh: "Soekarno dan Hatta",
          deskripsi: " Terbit pada 17 Agustus 2022",
          ukuran: "	151x65 mm",
        },
        {
          id: "50k",
          images: {
            depan: limapuluhdepan,
            belakang: limapuluhbelakang,
            uvDepan: limapuluhUVD,
            uvBelakang: limapuluhUVB,
          },
          nominal: "Rp 50.000",
          tahun: "2022",
          tokoh: "Ir. H. Djuanda Kartawidjaja",
          deskripsi: " Terbit pada 17 Agustus 2022",
          ukuran: "146x65 mm​",
        },
        {
          id: "20k",
          images: {
            depan: duapuluhdepan,
            belakang: duapuluhbelakang,
            uvDepan: duapuluhUVD,
            uvBelakang: duapuluhUVB,
          },
          nominal: "Rp 20.000",
          tahun: "2022",
          tokoh: "Dr. G.S.S.J. Ratulang",
          deskripsi: " Terbit pada 17 Agustus 2022",
          ukuran: "141x65 mm​",
        },
        {
          id: "10k",
          images: {
            depan: sepuluhdepan,
            belakang: sepuluhbelakang,
            uvDepan: sepuluhUVD,
            uvBelakang: sepuluhUVB,
          },
          nominal: "Rp 10.000",
          tahun: "2022",
          tokoh: "Frans Kaisiepo",
          deskripsi: " Terbit pada 17 Agustus 2022",
          ukuran: "136x65 mm​",
        },
        {
          id: "5k",
          images: {
            depan: limadepan,
            belakang: limabelakang,
            uvDepan: limaUVD,
            uvBelakang: limaUVB,
          },
          nominal: "Rp 5.000",
          tahun: "2022",
          tokoh: "Dr. K.H. Idham Chalid",
          deskripsi: " Terbit pada 17 Agustus 2022",
          ukuran: "131x65 mm​",
        },
        {
          id: "2k",
          images: {
            depan: duadepan,
            belakang: duabelakang,
            uvDepan: duaUVD,
            uvBelakang: duaUVB,
          },
          nominal: "Rp 2.000",
          tahun: "2022",
          tokoh: "Mohammad Hoesni Thamrin",
          deskripsi: " Terbit pada 17 Agustus 2022",
          ukuran: "126x65 mm​",
        },
        {
          id: "1k",
          images: {
            depan: satudepan,
            belakang: satubelakang,
            uvDepan: satuUVD,
            uvBelakang: satuUVB,
          },
          nominal: "Rp 1.000",
          tahun: "2022",
          tokoh: "Tjut Meutia​",
          deskripsi: " Terbit pada 17 Agustus 2022",
          ukuran: "121x65 mm​",
        },
        {
          id: "75k",
          images: {
            depan: uangkhusus,
            belakang: uangkhususb,
            uvDepan: tujuhlimaUVD,
            uvBelakang: tujuhlimaUVB,
          },
          nominal: "Rp 75.000",
          tahun: "2020",
          tokoh: "Dr. (H.C.) Ir. Soekarno dan Dr. (H.C.) Drs. Mohammad Hatta​",
          deskripsi: " Terbit pada 17 Agustus 2020",
          ukuran: "151x65 mm​",
        },
        {
          id: "100k2016",
          images: {
            depan: seratusdepan2016,
            belakang: seratusbekalang2016,
            uvDepan: seratusUVD2016,
            uvBelakang: seratusUVB2016,
          },
          nominal: "Rp 100.000",
          tahun: "2016",
          tokoh: "Soekarno dan Hatta",
          deskripsi: " Terbit pada 	19 Desember 2016",
          ukuran: "	151x65 mm",
        },
        {
          id: "50k2016",
          images: {
            depan: limapuluhdepan2016,
            belakang: limapuluhbekalang2016,
            uvDepan: limapuluhUVD2016,
            uvBelakang: limapuluhUVB2016,
          },
          nominal: "Rp 50.000",
          tahun: "2016",
          tokoh: "Ir. H. Djuanda Kartawidjaja",
          deskripsi: " Terbit pada 	19 Desember 2016",
          ukuran: "146x65 mm​",
        },
        {
          id: "20k2016",
          images: {
            depan: duapuluhdepan2016,
            belakang: duapuluhbekalang2016,
            uvDepan: duapuluhUVD2016,
            uvBelakang: duapuluhUVB2016,
          },
          nominal: "Rp 20.000",
          tahun: "2016",
          tokoh: "Dr. G.S.S.J. Ratulangi",
          deskripsi: " Terbit pada ​19 Desember 2016",
          ukuran: "147x65 mm​",
        },
        {
          id: "10k2016",
          images: {
            depan: sepuluhdepan2016,
            belakang: sepuluhbekalang2016,
            uvDepan: sepuluhUVD2016,
            uvBelakang: sepuluhUVB2016,
          },
          nominal: "Rp 10.000",
          tahun: "2016",
          tokoh: "Frans Kaisiepo",
          deskripsi: " Terbit pada ​19 Desember 2016",
          ukuran: "145x65 mm​",
        },
        {
          id: "5k2016",
          images: {
            depan: limadepan2016,
            belakang: limabelakang2016,
            uvDepan: limaUVD2016,
            uvBelakang: limaUVB2016,
          },
          nominal: "Rp 5.000",
          tahun: "2016",
          tokoh: "Dr. K.H. Idham Chalid",
          deskripsi: " Terbit pada ​19 Desember 2016",
          ukuran: "143x65 mm​",
        },
        {
          id: "2k2016",
          images: {
            depan: duadepan2016,
            belakang: duabelakang2016,
            uvDepan: duaUVD2016,
            uvBelakang: duaUVB2016,
          },
          nominal: "Rp 2.000",
          tahun: "2016",
          tokoh: "Mohammad Hoesni Thamrin",
          deskripsi: " Terbit pada ​19 Desember 2016",
          ukuran: "141x65 mm​",
        },
        {
          id: "1k2016",
          images: {
            depan: satudepan2016,
            belakang: satubelakang2016,
            uvDepan: satuUVD2016,
            uvBelakang: satuUVB2016,
          },
          nominal: "Rp 1.000",
          tahun: "2016",
          tokoh: "Tjut Meutia​",
          deskripsi: " Terbit pada ​19 Desember 2016",
          ukuran: "141x65 mm​",
        },
        {
          id: "100k2014",
          images: {
            depan: seratusdepan2014,
            belakang: seratusbelakang2014,
          },
          nominal: "Rp 100.000",
          tahun: "2014",
          tokoh: "Soekarno dan Hatta",
          deskripsi: " Terbit pada 	17 Agustus 2014",
          ukuran: "	151x65 mm",
        },
        {
          id: "2k2009",
          images: {
            depan: duadepan2009,
            belakang: duabelakang2009,
          },
          nominal: "Rp 2.000",
          tahun: "2009",
          tokoh: "Pangeran Antasari",
          deskripsi: " Terbit pada 	10 Juli 2009",
          ukuran: "	141x65 mm",
        },
        {
          id: "50k2009",
          images: {
            depan: limapuluhdepan2005,
            belakang: limapuluhbelakang2005,
          },
          nominal: "Rp 50.000",
          tahun: "2005",
          tokoh: "I Gusti Ngurah Rai",
          deskripsi: " Terbit pada  ​18 Oktober 2005",
          ukuran: "	149x65 mm",
        },
        {
          id: "50k2011",
          images: {
            depan: limapuluhdepan2011,
            belakang: limapuluhbelakang2011,
          },
          nominal: "Rp 50.000",
          tahun: "2005",
          tokoh: "I Gusti Ngurah Rai",
          deskripsi: " Terbit pada  1 Agustus 2011 ​",
          ukuran: "	149x65 mm",
        },
        {
          id: "10k2009",
          images: {
            depan: sepuluhdepan2005,
            belakang: sepuluhbelakang2005,
          },
          nominal: "Rp 10.000",
          tahun: "2005",
          tokoh: "Sultan Mahmud Badaruddin II",
          deskripsi: " Terbit pada   ​20 Oktober 2005​",
          ukuran: "	145x65 mm",
        },
        {
          id: "10k2011",
          images: {
            depan: sepuluhdepan2011,
            belakang: sepuluhbelakang2011,
          },
          nominal: "Rp 10.000",
          tahun: "2005",
          tokoh: "Sultan Mahmud Badaruddin II",
          deskripsi: " Terbit pada  3 Juni 2010 ​",
          ukuran: "	145x65 mm",
        },
        {
          id: "100k2004",
          images: {
            depan: seratusdepan2004,
            belakang: seratusbelakang2004,
          },
          nominal: "Rp 100.000",
          tahun: "2004",
          tokoh: "Soekarno dan Hatta",
          deskripsi: " Terbit pada 	29 Desember 2004",
          ukuran: "	151x65 mm",
        },
        {
          id: "100k2011",
          images: {
            depan: seratusdepan2011,
            belakang: seratusbelakang2011,
          },
          nominal: "Rp 100.000",
          tahun: "2001 Upgrading",
          tokoh: "Soekarno dan Hatta",
          deskripsi: " Terbit pada 	1 Agustus 2004",
          ukuran: "	151x65 mm",
        },
        {
          id: "20k2011",
          images: {
            depan: duapuluhdepan2011,
            belakang: duapuluhbelakang2011,
          },
          nominal: "Rp 20.000",
          tahun: "2004 Upgrading",
          tokoh: "Oto Iskandar Di Nata",
          deskripsi: " Terbit pada 	1 Agustus 2011 ​",
          ukuran: "	147x65 mm",
        },
        {
          id: "20k2004",
          images: {
            depan: duapuluhdepan2004,
            belakang: duapuluhbelakang2004,
          },
          nominal: "Rp 20.000",
          tahun: "2004 ",
          tokoh: "Oto Iskandar Di Nata",
          deskripsi: " Terbit pada 	29 Desember 2004 ​",
          ukuran: "	147x65 mm",
        },
        {
          id: "5k2001",
          images: {
            depan: limadepan2001,
            belakang: limabelakang2001,
          },
          nominal: "Rp 5.000",
          tahun: "2001 ",
          tokoh: "Imam Bondjol ",
          deskripsi: " Terbit pada 	6 November 2001 ​",
          ukuran: "	143x65 mm",
        },
        {
          id: "1k200",
          images: {
            depan: satudepan2000,
            belakang: satubelakang2000,
          },
          nominal: "Rp 1.000",
          tahun: "2000 ",
          tokoh: "Kapitan Pattimura",
          deskripsi: " Terbit pada 	29 November 2000 ​",
          ukuran: "	141x65 mm",
        },
        {
          id: "1sen",
          images: {
            depan: satusend,
            belakang: satusenb,
          },
          nominal: "Rp 0,01",
          tahun: "1964",
          tokoh: "Kapitan Pattimura",
          deskripsi: " Terbit pada 13 Desember 1965​",
          ukuran: "	104x52 mm",
        },
      ]
    },
    koin: {
      title: "Uang Logam",
      icon: <Coins className="w-8 h-8 md:w-10 md:h-10 text-yellow-600 dark:text-yellow-400" />,
      data: [
        {
          id: "1000ko",
          images: {
            depan: satukoinb,
            belakang: satukoind
          },
          nominal: "Rp 1.000",
          tahun: "2016",
          material: "Nickel plated steel",
          deskripsi: "Mr. I Gusti Ketut Pudja",
          diameter: "24.10 mm"
        },
        {
          id: "500ko",
          images: {
            depan: limaratuskoinb,
            belakang: limaratuskoind
          },
          nominal: "Rp 500",
          tahun: "2016",
          material: "Alumunium",
          deskripsi: "Letjen TNI T.B Simatupang",
          diameter: "27.20 mm"
        },
        {
          id: "200ko",
          images: {
            depan: duaratuskoinb,
            belakang: duaratuskoind
          },
          nominal: "Rp 200",
          tahun: "2016",
          material: "Alumunium",
          deskripsi: "Dr. Tjiptomangunkusumo",
          diameter: "25.00 mm"
        },
        {
          id: "100ko",
          images: {
            depan: seratuskoinb,
            belakang: seratuskoind
          },
          nominal: "Rp 100",
          tahun: "2016",
          material: "Alumunium",
          deskripsi: "Prof. Dr. Ir. Herman Johannes",
          diameter: "23.00 mm"
        },
        {
          id: "1000kol",
          images: {
            depan: seribukoindl,
            belakang: seribukoinbl
          },
          nominal: "Rp 1000",
          tahun: "2010",
          material: "Nickel plated steel",
          deskripsi: "Angklung",
          diameter: "24.15 mm"
        },
        {
          id: "500kol",
          images: {
            depan: limaratuskoinbl ,
            belakang:  limaratuskoindl
          },
          nominal: "Rp 500",
          tahun: "2003",
          material: "Aluminium",
          deskripsi: "Bunga Melati",
          diameter: "27.00 mm"
        },
        {
          id: "200kol",
          images: {
            depan: duaratuskoinbl ,
            belakang: duaratuskoindl
          },
          nominal: "Rp 200",
          tahun: "2003",
          material: "Aluminium",
          deskripsi: "Burung Jalak Bali",
          diameter: "25.00 mm"
        },
        {
          id: "100kol",
          images: {
            depan: seratuskoinblama,
            belakang: seratuskoindlama
          },
          nominal: "Rp 100",
          tahun: "1999",
          material: "Aluminium",
          deskripsi: "Burung Kakaktua Raja",
          diameter: "23.00 mm"
        },
        {
          id: "50ko",
          images: {
            depan: limapuluhkoind,
            belakang: limapuluhkoinb
          },
          nominal: "Rp 50",
          tahun: "1999",
          material: "Aluminium",
          deskripsi: "Burung Kepodang",
          diameter: "20.00 mm"
        },
        {
          id: "1ko",
          images: {
            depan: saturpkoind,
            belakang: saturpkoinb
          },
          nominal: "Rp 1",
          tahun: "1970",
          material: "Aluminium",
          deskripsi: "Burung Sikatan",
          diameter: "22.00 mm"
        },
      ]
    },
    khusus: {
      title: "Uang Khusus",
      icon: <Award className="w-8 h-8 md:w-10 md:h-10 text-purple-600 dark:text-purple-400" />,
      data: [
        {
          id: "75k",
          images: {
            depan: uangkhusus,
            belakang: uangkhususb,
            uvDepan: tujuhlimaUVD,
            uvBelakang: tujuhlimaUVB,
          },
          nominal: "Rp 75.000",
          tahun: "2020",
          deskripsi: "Hari Ulang Tahun Kemerdekaan Republik Indonesia yang ke-75 Tahun",
          ukuran: " 151 x 65 mm"
        },
        {
          id: "100kh",
          images: {
            depan: seratusuncutd,
            belakang: seratusuncutb
          },
          nominal: "Rp 100.000",
          tahun: "2004",
          deskripsi: "Uang Kertas Bersambung 2 Bilyet",
          ukuran: "151 x 130 mm​"
        },
        {
          id: "100kh2",
          images: {
            depan: seratusuncutd2,
            belakang: seratusuncutb2
          },
          nominal: "Rp 100.000",
          tahun: "2004",
          deskripsi: "Uang Kertas Bersambung 4 Bilyet",
          ukuran: "302 x 130 mm​"
        },
        {
          id: "50kh",
          images: {
            depan: limapuluhuncutd,
            belakang: limapuluhuncutb
          },
          nominal: "Rp 50.000",
          tahun: "2005",
          deskripsi: "Uang Kertas Bersambung 2 Bilyet",
          ukuran: "149 x 130 mm​"
        },
        {
          id: "50kh2",
          images: {
            depan: limapuluhuncutd2,
            belakang: limapuluhuncutb2
          },
          nominal: "Rp 50.000",
          tahun: "2005",
          deskripsi: "Uang Kertas Bersambung 4 Bilyet",
          ukuran: "298 x 130 mm​"
        },
        {
          id: "20kh",
          images: {
            depan: duapuluhuncutd,
            belakang: duapuluhuncutb
          },
          nominal: "Rp 20.000",
          tahun: "2004",
          deskripsi: "Uang Kertas Bersambung 2 Bilyet",
          ukuran: "147 x 130 mm​"
        },
        {
          id: "20kh2",
          images: {
            depan: duapuluhuncutd2,
            belakang: duapuluhuncutb2
          },
          nominal: "Rp 20.000",
          tahun: "2004",
          deskripsi: "Uang Kertas Bersambung 4 Bilyet",
          ukuran: "294 x 130 mm​"
        },
        {
          id: "10kh",
          images: {
            depan: sepuluhuncutd,
            belakang: sepuluhuncutb
          },
          nominal: "Rp 10.000",
          tahun: "2005",
          deskripsi: "Uang Kertas Bersambung 2 Bilyet",
          ukuran: "145 x 130 mm​"
        },
        {
          id: "10kh2",
          images: {
            depan: sepuluhuncutd2,
            belakang: sepuluhuncutb2
          },
          nominal: "Rp 10.000",
          tahun: "2005",
          deskripsi: "Uang Kertas Bersambung 4 Bilyet",
          ukuran: "290 x 130 mm​"
        },
        {
          id: "2kh",
          images: {
            depan: duauncutd,
            belakang: duauncutb
          },
          nominal: "Rp 2.000",
          tahun: "2000",
          deskripsi: "Uang Kertas Bersambung 2 Bilyet",
          ukuran: "141 x 130 mm​"
        },
        {
          id: "2kh2",
          images: {
            depan: duauncutd2,
            belakang: duauncutb2
          },
          nominal: "Rp 2.000",
          tahun: "2009",
          deskripsi: "Uang Kertas Bersambung 4 Bilyet",
          ukuran: "282 x 130 mm​"
        },
        {
          id: "100kCOTW",
          images: {
            depan: seratusCOTWd,
            belakang: seratusCOTWb
          },
          nominal: "Rp 100.000",
          tahun: "1999",
          deskripsi: "CHILDREN OF THE WORLD",
          ukuran: "22 mm​"
        },
        {
          id: "10kCOTW",
          images: {
            depan: sepuluhCOTWd,
            belakang: sepuluhCOTWb
          },
          nominal: "Rp 10.000",
          tahun: "1987",
          deskripsi: "CHILDREN OF THE WORLD",
          ukuran: "38,61 mm​"
        },
        {
          id: "500kd",
          images: {
            depan: limaratusribud,
            belakang: limaratusribub
          },
          nominal: "Rp 500.000",
          tahun: "2001",
          deskripsi: "100 Tahun Pemimpin R.I.",
          ukuran: "28.2 mm​"
        },
        {
          id: "500k2",
          images: {
            depan: limaratusribud2,
            belakang: limaratusribub2
          },
          nominal: "Rp 500.000",
          tahun: "2001",
          deskripsi: "100 Tahun Pemimpin R.I.",
          ukuran: "28.00 mm​"
        },
        {
          id: "25kd",
          images: {
            depan: duapuluhlimad,
            belakang: duapuluhlimab
          },
          nominal: "Rp 25.000",
          tahun: "2001",
          deskripsi: "100 Tahun Pemimpin R.I.",
          ukuran: "38,61 mm​"
        },
        {
          id: "25k2",
          images: {
            depan: duapuluhlimad2,
            belakang: duapuluhlimab2
          },
          nominal: "Rp 25.000",
          tahun: "2001",
          deskripsi: "100 Tahun Pemimpin R.I.",
          ukuran: "38,61 mm​"
        },
      ]
    }
  };

  const DetailModal = ({ money, onClose }) => {
    const [rotation, setRotation] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [showUV, setShowUV] = useState(false);

    const handleMouseDown = (e) => {
      setIsDragging(true);
      setStartX(e.clientX);
    };

    const handleMouseMove = (e) => {
      if (isDragging) {
        const delta = e.clientX - startX;
        setRotation(prev => prev + delta * 0.5);
        setStartX(e.clientX);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    const handleTouchStart = (e) => {
      setIsDragging(true);
      setStartX(e.touches[0].clientX);
    };

    const handleTouchMove = (e) => {
      if (isDragging) {
        const delta = e.touches[0].clientX - startX;
        setRotation(prev => prev + delta * 0.5);
        setStartX(e.touches[0].clientX);
      }
    };

    const handleTouchEnd = () => {
      setIsDragging(false);
    };

    const normalizedRotation = ((rotation % 360) + 360) % 360;
    const isShowingBack = normalizedRotation > 90 && normalizedRotation < 270;

    const modalContent = (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 z-[99999] font-sans"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative bg-white/95 dark:bg-[#0a1f44]/95 backdrop-blur-2xl border border-white/50 dark:border-white/10 rounded-3xl p-5 sm:p-6 md:p-8 max-w-4xl w-full max-h-[95vh] overflow-y-auto font-sans shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          {/* Watermark Cairan Mode Terang */}
          <div 
            className="absolute inset-0 z-0 pointer-events-none dark:hidden opacity-[0.05]"
            style={{ 
              backgroundImage: liquidPatternLight,
              backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
            }}
          />
          {/* Watermark Cairan Mode Gelap */}
          <div 
            className="absolute inset-0 z-0 pointer-events-none hidden dark:block opacity-[0.05]"
            style={{ 
              backgroundImage: liquidPatternDark,
              backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
            }}
          />

          {/* PERBAIKAN: Header Modal responsif untuk Layar Sempit */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-800 dark:text-white flex-1 min-w-[150px]">
              {money.nominal}
            </h3>
            <div className="flex items-center gap-2 sm:gap-4">
              {money.images.uvDepan && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowUV(!showUV)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 rounded-full shadow-lg transition-all text-xs sm:text-sm md:text-base font-bold ${
                    showUV 
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-transparent' 
                      : 'bg-white/50 dark:bg-white/5 text-purple-600 dark:text-purple-400 border-2 border-purple-600 dark:border-purple-400 backdrop-blur-md'
                  }`}
                >
                  {showUV ? <Sun className="w-3.5 h-3.5 md:w-5 md:h-5" /> : <Moon className="w-3.5 h-3.5 md:w-5 md:h-5" />}
                  <span>{showUV ? 'Normal' : 'Mode UV'}</span>
                </motion.button>
              )}
              <button
                onClick={onClose}
                className="p-2 sm:p-2.5 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-600 dark:text-white rounded-full transition-colors backdrop-blur-md flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative mb-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-white/5 backdrop-blur-md border border-blue-100 dark:border-white/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] md:text-xs mb-4 shadow-sm mx-auto flex justify-center w-max tracking-widest uppercase">
              <Sparkles className="w-3 h-3" />
              Putar Kanan & Kiri
            </div>
            
            <div className="flex justify-center bg-slate-100/50 dark:bg-slate-900/30 rounded-3xl p-2 sm:p-4 border border-slate-200/50 dark:border-white/5 shadow-inner backdrop-blur-sm">
              <motion.div
                className="relative aspect-[3/2] w-full max-w-3xl rounded-xl overflow-hidden cursor-grab active:cursor-grabbing"
                style={{ perspective: 1500 }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <motion.div
                  style={{
                    rotateY: rotation,
                    transformStyle: "preserve-3d",
                    transition: isDragging ? "none" : "transform 0.3s ease-out"
                  }}
                  className="w-full h-full relative"
                >
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    style={{
                      rotateY: 0,
                      backfaceVisibility: "hidden",
                      zIndex: isShowingBack ? 0 : 1
                    }}
                  >
                    <img
                      src={showUV ? money.images.uvDepan : money.images.depan}
                      alt="Tampilan Depan"
                      className="w-full h-full object-contain drop-shadow-xl pointer-events-none"
                    />
                  </motion.div>

                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    style={{
                      rotateY: 180,
                      backfaceVisibility: "hidden",
                      zIndex: isShowingBack ? 1 : 0
                    }}
                  >
                    <img
                      src={showUV ? money.images.uvBelakang : money.images.belakang}
                      alt="Tampilan Belakang"
                      className="w-full h-full object-contain drop-shadow-xl pointer-events-none"
                    />
                  </motion.div>
                </motion.div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/60 dark:bg-black/60 backdrop-blur-md text-white px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold tracking-wider shadow-md pointer-events-none whitespace-nowrap">
                  {isShowingBack ? "SISI BELAKANG" : "SISI DEPAN"}
                </div>
              </motion.div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 bg-slate-50/50 dark:bg-white/5 p-4 sm:p-6 rounded-2xl border border-slate-100 dark:border-white/5 relative z-10 backdrop-blur-sm text-slate-800 dark:text-slate-200">
            <div>
              <h4 className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-slate-400 dark:text-slate-500 mb-1">Tahun Emisi</h4>
              <p className="font-semibold text-sm sm:text-base">{money.tahun}</p>
            </div>
            {money.tokoh && (
              <div>
                <h4 className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-slate-400 dark:text-slate-500 mb-1">Tokoh Pahlawan</h4>
                <p className="font-semibold text-sm sm:text-base">{money.tokoh}</p>
              </div>
            )}
            <div className="md:col-span-2">
              <h4 className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-slate-400 dark:text-slate-500 mb-1">Deskripsi Tambahan</h4>
              <p className="font-semibold text-sm sm:text-base leading-relaxed">{money.deskripsi}</p>
            </div>
            {money.ukuran && (
              <div>
                <h4 className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-slate-400 dark:text-slate-500 mb-1">Dimensi Fisik</h4>
                <p className="font-semibold text-sm sm:text-base">{money.ukuran}</p>
              </div>
            )}
            {money.material && (
              <div>
                <h4 className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-slate-400 dark:text-slate-500 mb-1">Bahan Material</h4>
                <p className="font-semibold text-sm sm:text-base">{money.material}</p>
              </div>
            )}
            {money.diameter && (
              <div>
                <h4 className="text-[10px] sm:text-xs uppercase tracking-widest font-black text-slate-400 dark:text-slate-500 mb-1">Ukuran Diameter</h4>
                <p className="font-semibold text-sm sm:text-base">{money.diameter}</p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    );

    // KUNCI ANTI-NABRAK: Render Modal langsung ke Body HTML menggunakan React Portal
    return createPortal(modalContent, document.body);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#051329] text-slate-900 dark:text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8 transition-colors duration-500 relative overflow-hidden">
      
      {/* Background Glows Global */}
      <div className="absolute top-[-5%] right-[5%] w-[300px] md:w-[400px] h-[300px] md:h-[400px] bg-blue-300/30 dark:bg-blue-600/20 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[400px] md:w-[500px] h-[400px] md:h-[500px] bg-purple-200/40 dark:bg-blue-800/20 rounded-full blur-[100px] md:blur-[140px] -z-10 pointer-events-none" />

      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-7xl mx-auto text-center mb-16 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-white/5 backdrop-blur-md border border-blue-100 dark:border-white/10 text-blue-700 dark:text-blue-300 font-bold text-[10px] md:text-xs mb-4 shadow-sm tracking-widest uppercase">
          <Sparkles className="w-3 h-3" />
          Katalog Resmi
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
          Galeri <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-500 dark:from-blue-300 dark:to-blue-500">Uang Rupiah</span>
        </h1>
        <p className="text-base md:text-lg text-slate-600 dark:text-blue-100/80 font-medium">
          Koleksi interaktif sejarah dan detail dari setiap lembaran kedaulatan kita.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {Object.entries(sections).map(([key, section]) => (
          <motion.section
            key={key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative overflow-hidden bg-white/60 dark:bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-10 shadow-sm border border-white dark:border-white/10 group"
          >
            {/* Watermark Cairan Mode Terang */}
            <div 
              className="absolute inset-0 z-0 pointer-events-none dark:hidden opacity-[0.1]"
              style={{ 
                backgroundImage: liquidPatternLight,
                backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
              }}
            />
            {/* Watermark Cairan Mode Gelap */}
            <div 
              className="absolute inset-0 z-0 pointer-events-none hidden dark:block opacity-[0.03]"
              style={{ 
                backgroundImage: liquidPatternDark,
                backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'
              }}
            />

            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="p-4 bg-white/80 dark:bg-white/10 backdrop-blur-md rounded-2xl shadow-sm border border-white dark:border-white/10">
                {section.icon}
              </div>
              <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight">{section.title}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 relative z-10">
              {section.data.map((money) => (
                <motion.div
                  key={money.id}
                  layout
                  whileHover={{ y: -8 }}
                  className="bg-white/80 dark:bg-[#0a1f44]/50 backdrop-blur-lg rounded-[1.5rem] p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-white dark:border-white/10 cursor-pointer flex flex-col group/card"
                  onClick={() => setSelectedMoney(money)}
                >
                  {/* PERBAIKAN: Dibuat lebih besar (h-40/h-52) tanpa border/padding sempit */}
                  <div className="h-40 sm:h-48 lg:h-52 mb-5 w-full flex items-center justify-center">
                    <img
                      src={money.images.depan}
                      alt={money.nominal}
                      className="w-full h-full object-contain drop-shadow-md group-hover/card:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{money.nominal}</h3>
                  <p className="text-sm text-slate-500 dark:text-blue-100/60 leading-relaxed line-clamp-2 mt-auto">
                    {money.deskripsi}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto text-center mt-12 relative z-10"
      >
        <p className="text-xs md:text-sm text-slate-400 dark:text-slate-500 font-medium bg-white/50 dark:bg-white/5 inline-block px-6 py-2 rounded-full backdrop-blur-sm"> 
          <i>Sumber Referensi Resmi: <a href="https://www.bi.go.id/id/rupiah/gambar-uang/Default.aspx" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">Bank Indonesia</a></i> 
        </p>
      </motion.div>

      {selectedMoney && (
        <AnimatePresence>
          <DetailModal
            money={selectedMoney}
            onClose={() => setSelectedMoney(null)}
          />
        </AnimatePresence>
      )}
      
    </div>
  );
};

export default GaleriUang;