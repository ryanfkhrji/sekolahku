import Berita from "./Fragments/Berita";
import Dokumentas from "./Fragments/Dokumentasi";
import Guru from "./Fragments/Guru";
import HeroBeranda from "./Fragments/HeroBeranda";
import Informasi from "./Fragments/Informasi";
import KepalaSekolah from "./Fragments/KepalaSekolah";
import TentangKami from "./Fragments/TentangKami";

const BerandaView = () => {
  return (
    <div>
      {/* Hero Beranda */}
      <HeroBeranda />
      {/* Tentang Sekolah */}
      <TentangKami />
      {/* Berita Sekolah */}
      <Berita />
      {/* Kepala Sekolah */}
      <KepalaSekolah />
      {/* informasi sarana prasarana sekolah */}
      <Informasi />
      {/* Guru */}
      <Guru />
      {/* Dokumentasi / Galeri */}
      <Dokumentas />
    </div>
  );
};

export default BerandaView;
