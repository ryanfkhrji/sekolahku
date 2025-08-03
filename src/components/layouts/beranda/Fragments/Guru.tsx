import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Gurus } from "@/lib/guru-dammy";
import { Container } from "../../container";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { motion } from "framer-motion";

type Guru = {
  id: number;
  nama: string;
  image: string;
};

const Guru = () => {
  return (
    <>
      <Container>
        <div className="md:py-20 py-10">
          <div className="flex justify-between items-center gap-4 flex-col-reverse lg:flex-row">
            <motion.div className="lg:w-1/4 w-full" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}>
              <p className="text-base text-muted-foreground lg:mb-4 mb-2 underline">GTK</p>
              <h1 className="text-lg lg:text-xl font-bold mb-2">
                <span className="text-primary underline">Guru</span> dan Tenaga Pendidik
              </h1>
              <p className="text-sm tracking-wider font-light text-muted-foreground">Sekolah kami mempunyai guru dan tenaga pendidik yang berpengalaman dan kompeten.</p>
              <Button className="cursor-pointer mt-8">
                Lihat Selengkapnya <FontAwesomeIcon icon={faArrowRight} />
              </Button>
            </motion.div>
            <motion.div className="w-full overflow-hidden" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}>
              <Carousel
                opts={{
                  align: "start",
                }}
                className="w-full"
              >
                <CarouselContent className="-ml-1">
                  {Gurus.map((guru: Guru) => (
                    <CarouselItem key={guru.id} className="pl-1 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                      <div className="p-1 h-full">
                        <Card className="h-full flex flex-col">
                          <div className="aspect-[3/4] overflow-hidden">
                            <img src={guru.image} alt={guru.nama} className="w-full h-full object-cover" />
                          </div>
                          <CardContent className="mt-auto">
                            <CardTitle className="text-center">{guru.nama}</CardTitle>
                          </CardContent>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {/* Tombol geser */}
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-10" />
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-10" />
              </Carousel>
            </motion.div>
          </div>
        </div>
      </Container>
    </>
  );
}

export default Guru