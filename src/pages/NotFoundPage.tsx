import notFoundImage from "@/assets/not-found.svg";
import { motion } from "framer-motion";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <motion.div className="text-center" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}>
        <img src={notFoundImage} alt="Not Found" className="w-3/5 md:w-1/2 mx-auto mb-6" />
        <h1 className="text-2xl md:text-4xl font-bold text-primary">404 Not Found</h1>
        <p className="text-base text-muted-foreground tracking-wider">Halaman yang anda cari tidak ditemukan.</p>
      </motion.div>
    </div>
  );
};

export default NotFoundPage;
