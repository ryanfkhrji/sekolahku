import { Container } from "../../container";
import { motion } from "framer-motion";

const VisiMisi = () => {
  return (
    <div>
      <div className="bg-secondary  min-h-96 w-full">
        <Container>
          <motion.div className="text-center md:py-14 py-10" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}>
            <h4 className="text-base text-muted-foreground lg:mb-4 mb-2 underline">Visi dan Misi</h4>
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
              <span className="text-primary underline">Visi</span>
            </h3>
            <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">Menghasilkan lulusan yang unggul dalam IMTAQ dan IPTEK, serta mampu bersaing pada tingkat nasional dan global.</p>
          </div>
          <div className="mb-6">
            <h3 className="text-xl lg:text-2xl font-bold pb-3">
              <span className="text-primary underline">Misi</span>
            </h3>
            <div className="space-y-2">
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                1. Melaksanakan kurikulum melalui pembelajaran dan penilaian berbasis kompetensi, berbasis wirausaha, akhlakul kharimah dan berwawasan.
              </p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">2. Menumbuhkan semangat kreatifitas, unggul secara optimal dan kepada seluruh siswa dan warga sekolah.</p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">3. Mendorong dan membantu setiap siswa untuk mengenali potensi dirinya, sehingga dapat berkembang secara optimal.</p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                4. Menumbuhkan penghayatan terhadap agama yang dianut dan juga etika moral sehingga menjadi sumber kearifan dalam bertindak.
              </p>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                5. Menerapkan manajemen partisipasi dengan melibatkan seluruh warga sekolah dan meningkatkan kualitas sumber daya manusia melalui sertifikasi guru serta diklat untuk staf dan karyawan.
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
};

export default VisiMisi;
