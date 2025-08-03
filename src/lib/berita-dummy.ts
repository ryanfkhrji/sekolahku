import image1 from "@/assets/image-1.png";
import image2 from "@/assets/image-2.png";
import image3 from "@/assets/image-3.png";

type Berita = {
  id: number;
  judul: string;
  deskripsi: string;
  image: string;
  tanggal: string;
  jenisBerita: string;
};

export const Beritas: Berita[] = [
  {
    id: 1,
    judul: "Upacara Bendera Hari Senin Berlangsung Khidmat",
    deskripsi: "Seluruh siswa dan guru mengikuti upacara bendera dengan tertib dan penuh semangat di lapangan sekolah.",
    image: image1,
    tanggal: "2025-07-29",
    jenisBerita: "Berita Sekolah",
  },
  {
    id: 2,
    judul: "SMKN 1 Depok Juara 1 Lomba LKS Tingkat Provinsi",
    deskripsi: "Siswa jurusan RPL berhasil meraih juara pertama dalam Lomba Kompetensi Siswa tingkat Provinsi Jawa Barat.",
    image: image2,
    tanggal: "2025-07-25",
    jenisBerita: "Prestasi",
  },
  {
    id: 3,
    judul: "Pengumuman Libur Hari Raya Idul Adha",
    deskripsi: "Libur Idul Adha dimulai tanggal 5 Juli 2025 sampai 7 Juli 2025. Sekolah akan kembali aktif pada 8 Juli 2025.",
    image: image3,
    tanggal: "2025-06-30",
    jenisBerita: "Pengumuman",
  },
  {
    id: 4,
    judul: "Pelatihan Digital Marketing untuk Siswa Multimedia",
    deskripsi: "Siswa jurusan Multimedia mengikuti pelatihan digital marketing yang diisi oleh praktisi dari industri kreatif.",
    image: image1,
    tanggal: "2025-07-20",
    jenisBerita: "Berita Sekolah",
  },
  {
    id: 5,
    judul: "Kunjungan Industri ke PT Astra Honda Motor",
    deskripsi: "Jurusan TBSM melakukan kunjungan industri ke PT AHM untuk melihat proses produksi sepeda motor.",
    image: image2,
    tanggal: "2025-07-18",
    jenisBerita: "Berita Sekolah",
  },
  {
    id: 6,
    judul: "Ujian Tengah Semester Akan Dimulai Minggu Depan",
    deskripsi: "UTS semester ganjil akan dimulai pada tanggal 5 Agustus 2025. Siswa diminta untuk mempersiapkan diri dengan baik.",
    image: image3,
    tanggal: "2025-07-28",
    jenisBerita: "Pengumuman",
  },
  {
    id: 7,
    judul: "Siswa APH Sukses Menyajikan Layanan Hotel Simulasi",
    deskripsi: "Siswa jurusan Akomodasi Perhotelan menunjukkan kemampuan pelayanan terbaiknya dalam ujian praktik hotel.",
    image: image1,
    tanggal: "2025-07-24",
    jenisBerita: "Prestasi",
  },
  {
    id: 8,
    judul: "Pelatihan Soft Skill untuk Kelas XII",
    deskripsi: "Pelatihan mengenai komunikasi efektif dan manajemen waktu diberikan kepada siswa kelas XII.",
    image: image2,
    tanggal: "2025-07-15",
    jenisBerita: "Berita Sekolah",
  },
  {
    id: 9,
    judul: "Jadwal Penerimaan Rapor Semester Genap",
    deskripsi: "Pengambilan rapor semester genap dilaksanakan tanggal 28 Juni 2025 pukul 08.00 – 11.00 WIB.",
    image: image3,
    tanggal: "2025-06-25",
    jenisBerita: "Pengumuman",
  },
  {
    id: 10,
    judul: "Ekstrakurikuler Pramuka Latihan Gabungan di Cibubur",
    deskripsi: "Anggota Pramuka SMKN 1 Depok mengikuti latihan gabungan dengan sekolah lain di Bumi Perkemahan Cibubur.",
    image: image1,
    tanggal: "2025-07-10",
    jenisBerita: "Berita Sekolah",
  },
];
