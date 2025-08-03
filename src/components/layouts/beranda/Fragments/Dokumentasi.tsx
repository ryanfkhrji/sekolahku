import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card";
import { Container } from "../../container";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Beritas } from "@/lib/berita-dummy";
import { motion } from "framer-motion";

type Berita = {
  id: number;
  judul: string;
  deskripsi: string;
  image: string;
  tanggal: string;
  jenisBerita: string;
};

const Dokumentas = () => {
  return (
    <>
      <section className="bg-secondary">
        <Container>
          <div className="md:py-20 py-10">
            <div className="flex justify-between items-center gap-4 flex-col-reverse lg:flex-row">
              <motion.div className="lg:w-1/4 w-full" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}>
                <p className="text-base text-muted-foreground lg:mb-4 mb-2 underline">Dokumentasi</p>
                <h1 className="text-lg lg:text-xl font-bold mb-2">
                  <span className="text-primary underline">Dokumentasi</span> SMK Negeri 8 Jakarta
                </h1>
                <p className="text-sm tracking-wider font-light text-muted-foreground">Sekolah kami mempunyai dokumentasi yang keren.</p>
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
                    {Beritas.map((berita: Berita) => (
                      <CarouselItem key={berita.id} className="pl-1 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                        <div className="p-1">
                          <Card>
                            <div className="aspect-[16/9] overflow-hidden">
                              <video src={berita.image} controls className="w-full h-full object-cover">
                                Maaf, browser Anda tidak mendukung video.
                              </video>
                            </div>
                            <CardContent>
                              <div className="mb-3 flex justify-between items-center">
                                <span className="text-xs font-light text-muted-foreground">{berita.tanggal}</span>
                                <Badge asChild>
                                  <span className="text-xs">{berita.jenisBerita}</span>
                                </Badge>
                              </div>
                              <CardTitle>{berita.judul}</CardTitle>
                              <CardDescription className="line-clamp-2">{berita.deskripsi}</CardDescription>
                            </CardContent>
                            <CardFooter>
                              <Link to={`/berita/${berita.judul}`}>
                                <span className="text-xs font-normal text-primary underline">Lihat Selengkapnya</span>
                              </Link>
                            </CardFooter>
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
      </section>
    </>
  );
};

export default Dokumentas;
