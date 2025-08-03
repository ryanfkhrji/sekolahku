import { Container } from "@/components/layouts/container";
import image1 from "@/assets/image-1.png";
import image2 from "@/assets/image-2.png";
import image3 from "@/assets/image-3.png";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

type DataIamgeProps = {
  id: number;
  image: string;
  deskripsi: string;
};

const DataImage: DataIamgeProps[] = [
  {
    id: 1,
    image: image1,
    deskripsi: "Gambar Sekolah",
  },
  {
    id: 2,
    image: image2,
    deskripsi: "Gambar Sekolah",
  },
  {
    id: 3,
    image: image3,
    deskripsi: "Gambar Sekolah",
  },
];

const HeroBeranda = () => {
  return (
    <>
      <Container>
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 md:py-20 py-10">
          <motion.div className="md:text-left w-full" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}>
            <p className="text-base text-muted-foreground lg:mb-4 mb-2">Wellcome to,</p>
            <h1 className="text-3xl lg:text-6xl font-bold mb-6">
              SMK Negeri 8 <span className="text-primary underline">Jakarta</span>
            </h1>
            <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum, dignissimos impedit? Dolorum exercitationem quia quidem soluta quos debitis temporibus iste fuga aperiam nulla tempore corrupti, praesentium aliquam numquam
              laboriosam minus, libero nisi fugit natus earum? Fugit architecto reiciendis tempore corporis dolore quam iusto commodi sequi inventore. Ducimus itaque consequuntur obcaecati pariatur! Laboriosam aspernatur expedita dolorem
              modi, laborum tempore eum, esse illo quidem repellat, saepe mollitia quia dolore minus animi voluptas.
            </p>
            <Button className="cursor-pointer mt-8" size={"lg"}>
              Lihat Prestasi <FontAwesomeIcon icon={faArrowRight} />
            </Button>
          </motion.div>
          <motion.div
            className="w-full max-w-full overflow-hidden relative lg:rounded-bl-[100px] rounded-br-[10px] lg:rounded-tr-[100px] rounded-tl-[10px] rounded-bl-[50px] rounded-tr-[50px]"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}
          >
            <Carousel>
              <CarouselContent>
                {DataImage.map((item) => (
                  <CarouselItem key={item.id}>
                    <img src={item.image} alt={item.deskripsi} className="w-full h-auto object-cover" />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10" />
              <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10" />
            </Carousel>
          </motion.div>
        </div>
      </Container>
    </>
  );
};

export default HeroBeranda;
