import image2 from "@/assets/image-2.png";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Container } from "../../container";
import { motion } from "framer-motion";

const TentangKami = () => {
  return (
    <>
      <section className="bg-secondary">
        <Container>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:py-20 py-10">
            <motion.div
              className="w-full max-w-full overflow-hidden relative lg:rounded-br-[100px] rounded-tr-[10px] lg:rounded-tl-[100px] rounded-bl-[10px] rounded-br-[50px] rounded-tl-[50px]"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}
            >
              <img src={image2} alt="Gambar Sekolah" className="w-full h-auto object-cover" />
            </motion.div>
            <motion.div className="md:text-left w-full" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.5, type: "spring", stiffness: 120 }}>
              <p className="text-base text-muted-foreground lg:mb-4 mb-2 underline">Siapa Kami?</p>
              <h1 className="text-2xl lg:text-4xl font-bold mb-6">
                <span className="text-primary underline">Tentang</span> SMK Negeri 8 Jakarta
              </h1>
              <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed line-clamp-6">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus obcaecati libero exercitationem voluptatem, fugiat alias, molestias expedita illum molestiae officia rerum aliquam laudantium sequi, quidem ducimus eos
                laboriosam voluptatum repellendus impedit culpa dolorem et odio! Beatae dolores quasi saepe nulla veniam voluptas tempore odit cum corporis inventore. Perferendis dolorem reiciendis temporibus magnam possimus mollitia nisi
                alias, inventore sit et atque dignissimos facere odit eligendi excepturi consectetur qui animi officiis quisquam ducimus perspiciatis ullam sapiente velit! Magni officiis neque asperiores totam recusandae rerum animi illum,
                doloremque quae molestiae a optio at omnis earum illo sunt nostrum accusantium, provident ullam repudiandae doloribus! Laudantium ipsa mollitia laboriosam accusantium quidem et, iste alias omnis consequuntur similique, est
                eaque, vel officia modi? Laboriosam officia perspiciatis voluptates tempora, itaque maiores harum voluptatibus quasi ipsa quos veritatis saepe deleniti, dolor eos ex. Magni voluptatum harum reiciendis consectetur nesciunt
                enim maxime saepe rerum. Sit provident magnam nisi vitae fuga perspiciatis repudiandae debitis id ipsa, tempore in perferendis accusantium, vel aliquam maiores non modi vero quo. Odit tenetur sint excepturi aut officia iure
                laborum ipsam quo optio at? Dicta, deleniti eveniet aliquid in distinctio impedit eligendi. Accusamus eveniet eligendi sunt ab veritatis rerum libero, temporibus, suscipit velit labore placeat?
              </p>

              <div className="md:mt-4 mt-3">
                <Dialog>
                  <DialogTrigger className="cursor-pointer underline md:text-base text-sm text-primary">Baca Selengkapnya</DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle className="mb-2">Tentang Sekolahku Paling Keren</DialogTitle>
                      <hr />
                      <DialogDescription>
                        <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus obcaecati libero exercitationem voluptatem, fugiat alias, molestias expedita illum molestiae officia rerum aliquam laudantium sequi, quidem ducimus
                          eos laboriosam voluptatum repellendus impedit culpa dolorem et odio! Beatae dolores quasi saepe nulla veniam voluptas tempore odit cum corporis inventore. Perferendis dolorem reiciendis temporibus magnam possimus
                          mollitia nisi alias, inventore sit et atque dignissimos facere odit eligendi excepturi consectetur qui animi officiis quisquam ducimus perspiciatis ullam sapiente velit! Magni officiis neque asperiores totam
                        </p>
                        <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                          recusandae rerum animi illum, doloremque quae molestiae a optio at omnis earum illo sunt nostrum accusantium, provident ullam repudiandae doloribus! Laudantium ipsa mollitia laboriosam accusantium quidem et, iste
                          alias omnis consequuntur similique, est eaque, vel officia modi? Laboriosam officia perspiciatis voluptates tempora, itaque maiores harum voluptatibus quasi ipsa quos veritatis saepe deleniti, dolor eos ex. Magni
                        </p>
                        <p className="text-sm tracking-wider font-light text-muted-foreground text-justify leading-relaxed">
                          voluptatum harum reiciendis consectetur nesciunt enim maxime saepe rerum. Sit provident magnam nisi vitae fuga perspiciatis repudiandae debitis id ipsa, tempore in perferendis accusantium, vel aliquam maiores non
                          modi vero quo. Odit tenetur sint excepturi aut officia iure laborum ipsam quo optio at? Dicta, deleniti eveniet aliquid in distinctio impedit eligendi. Accusamus eveniet eligendi sunt ab veritatis rerum libero,
                          temporibus, suscipit velit labore placeat?
                        </p>
                      </DialogDescription>
                    </DialogHeader>
                  </DialogContent>
                </Dialog>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>
    </>
  );
}

export default TentangKami