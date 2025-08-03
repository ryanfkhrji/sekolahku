import { Container } from "../../container";
import { motion } from "framer-motion";

const Sejarah = () => {
  return (
    <div>
      <div className="bg-secondary  min-h-96 w-full">
        <Container>
          <motion.div className="text-center md:py-14 py-10" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}>
            <h4 className="text-base text-muted-foreground lg:mb-4 mb-2 underline">Sejarah Sekolah</h4>
            <h1 className="text-2xl md:text-4xl font-semibold pt-1.5">
              SMK Negeri 8 <span className="text-primary underline">Jakarta</span>
            </h1>
          </motion.div>
        </Container>
      </div>
      <Container>
        <motion.div
          className="bg-background rounded-md p-4 md:p-10 w-full md:max-w-3/4 mx-auto shadow-sm -mt-56 md:-mt-40"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}
        >
          <div className="mb-6">
            <h3 className="text-xl lg:text-2xl font-bold pb-3">
              <span className="text-primary underline">Sejarah Sekolah</span>
            </h3>
            <div className="space-y-3">
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                SMK Negeri 8 Jakarta merupakan salah satu Sekolah Menengah Kejuruan unggulan di DKI Jakarta yang memiliki komitmen dalam mencetak lulusan yang kompeten dan siap kerja. SMK Negeri 8 Jakarta berdiri sejak tahun 1994 sebagai
                bagian dari upaya pemerintah untuk menyediakan pendidikan kejuruan berbasis kompetensi di bidang teknik dan layanan profesional.
              </p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                Pada awal berdirinya, SMKN 8 Jakarta memiliki dua program keahlian utama, yaitu Teknik Elektronika Industri dan Teknik Audio Video. Seiring dengan perkembangan zaman dan kebutuhan industri, pada tahun ajaran 2005/2006,
                sekolah ini membuka Program Keahlian Multimedia, yang menjadi salah satu program unggulan dengan banyak peminat. Kemudian, pada tahun ajaran 2009/2010, dibuka pula Program Keahlian Rekayasa Perangkat Lunak sebagai respon
                terhadap pesatnya perkembangan teknologi informasi dan komunikasi.
              </p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                Hingga kini, SMKN 8 Jakarta terus berkembang dan memperluas layanan pendidikan dengan membuka berbagai program keahlian lainnya yang relevan dengan kebutuhan dunia kerja dan dunia industri (DUDI). Sekolah ini juga aktif
                dalam berbagai kegiatan lomba keterampilan siswa (LKS), kemitraan industri, serta penguatan karakter siswa melalui kegiatan ekstrakurikuler dan pembinaan soft skills.
              </p>
            </div>
          </div>
          <div className="mb-6">
            <h3 className="text-xl lg:text-2xl font-bold pb-3">
              <span className="text-primary underline">Tujuan Sekolah</span>
            </h3>
            <div className="space-y-2">
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                1. Menjadikan peserta didik SMK Negeri 8 Jakarta sebagai individu yang bertaqwa, cerdas, dan berdaya saing tinggi di era global.
              </p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">2. Mewujudkan SMK Negeri 8 Jakarta sebagai sekolah berstandar nasional dan internasional.</p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">3. Menjadi juara dalam kompetisi keahlian (LKS) baik di tingkat kota, provinsi, maupun nasional..</p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">4. Menjadikan peserta didik produktif, mandiri, dan siap terjun ke dunia kerja maupun wirausaha.</p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">5. Menghasilkan lulusan yang kompeten dan profesional di bidang keahliannya masing-masing.</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
};

export default Sejarah;
