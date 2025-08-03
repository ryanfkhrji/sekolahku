import imageGuru1 from "@/assets/teacher-1.png";
import imageGuru2 from "@/assets/teacher-2.png";
import imageGuru3 from "@/assets/teacher-3.png";
import imageGuru4 from "@/assets/teacher-4.png";

type Guru = {
  id: number;
  nama: string;
  image: string;
};

export const Gurus: Guru[] = [
  { id: 1, nama: "Ahmad Hidayat", image: imageGuru1 },
  { id: 2, nama: "Sri Lestari", image: imageGuru2 },
  { id: 3, nama: "Budi Santoso", image: imageGuru3 },
  { id: 4, nama: "Dewi Anggraini", image: imageGuru4 },
  { id: 5, nama: "Rudi Hartono", image: imageGuru1 },
  { id: 6, nama: "Fitriani Ningsih", image: imageGuru2 },
  { id: 7, nama: "Hendra Saputra", image: imageGuru3 },
  { id: 8, nama: "Nurul Aini", image: imageGuru4 },
  { id: 9, nama: "Andi Pratama", image: imageGuru1 },
  { id: 10, nama: "Melati Wulandari", image: imageGuru2 },
  { id: 11, nama: "Dedi Kurniawan", image: imageGuru3 },
  { id: 12, nama: "Sinta Puspita", image: imageGuru4 },
  { id: 13, nama: "Taufik Rahman", image: imageGuru1 },
  { id: 14, nama: "Intan Permatasari", image: imageGuru2 },
  { id: 15, nama: "Agus Salim", image: imageGuru3 },
];
