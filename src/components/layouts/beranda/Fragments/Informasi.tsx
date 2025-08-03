import { Container } from "@/components/layouts/container";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useMotionValue, animate } from "framer-motion";

type Sarana = {
  id: number;
  angka: number;
  deskripsi: string;
};

const DataSarana: Sarana[] = [
  {
    id: 1,
    angka: 3000,
    deskripsi: "Siswa",
  },
  {
    id: 2,
    angka: 30,
    deskripsi: "Kelas",
  },
  {
    id: 3,
    angka: 20,
    deskripsi: "Ruangan",
  },
  {
    id: 4,
    angka: 16,
    deskripsi: "Guru",
  },
  {
    id: 5,
    angka: 5,
    deskripsi: "Jurusan",
  },
];

// Komponen animasi angka
const AnimatedNumber = ({ value }: { value: number }) => {
  const motionValue = useMotionValue(0);
  const [currentValue, setCurrentValue] = useState(0);

  useEffect(() => {
    const controls = animate(motionValue, value, {
      duration: 2,
      onUpdate: (latest) => {
        setCurrentValue(Math.floor(latest));
      },
    });

    return controls.stop;
  }, [value, motionValue]);

  return <span>{currentValue}</span>;
};

const Informasi = () => {
  return (
    <>
      <section className="bg-secondary">
        <Container>
          <div className="md:py-20 py-10">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {DataSarana.map((item) => (
                <Card key={item.id} className="rounded-bl-[20px] rounded-tr-[20px] rounded-br-[5px] rounded-tl-[5px]">
                  <CardContent className="flex flex-col justify-center items-center py-4">
                    <CardTitle className="text-xl md:text-4xl font-semibold text-primary">
                      <AnimatedNumber value={item.angka} />
                    </CardTitle>
                    <CardDescription className="line-clamp-2">{item.deskripsi}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Informasi;
