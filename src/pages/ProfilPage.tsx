import Sejarah from "@/components/layouts/profil/sekolah/Sejarah";
import VisiMisi from "@/components/layouts/profil/sekolah/VisiMisi";
import { useParams } from "react-router-dom";

const ProfilPage = () => {
  const { kategori, subhalaman } = useParams();
  if (kategori === "sekolah" && subhalaman === "visi-misi") return <VisiMisi />;
  if (kategori === "sekolah" && subhalaman === "sejarah") return <Sejarah />;
  // if (kategori === "jurusan" && subhalaman === "rpl") return <RPL />;
  // if (kategori === "prestasi" && !subhalaman) return <Prestasi />;
};

export default ProfilPage;
