// components/Memories.tsx
import React from "react";
import { BentoGrid, BentoGridItem } from "./BentoGrid";
import { 
  Camera, 
  Gamepad2, 
  Plane, 
  Beer, 
  Dumbbell,
  Music2,
  AlertTriangle
} from "lucide-react";

export function Memories() {
  return (
    <section className="bg-black py-20 px-4">
      <div className="max-w-7xl mx-auto mb-12">
        <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-500">
          Unutulmaz Anlar.
        </h2>
        <p className="text-neutral-400 mt-4 text-lg">
          Bizim ekibin en saçma, en komik ve en efsane anları.
          <br/>Mouse ile üzerinde gezinince detaylar ortaya çıkar.
        </p>
      </div>

      <BentoGrid className="max-w-7xl mx-auto">
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            icon={item.icon}
            image={item.image}
            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
          />
        ))}
      </BentoGrid>
    </section>
  );
}

const items = [
  {
    title: "Kaş Tatili Faciası",
    description: "Arabayı kuma saplayıp 3 saat çekici beklediğimiz o efsane gün. (2023)",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800" />,
    icon: <Plane className="h-4 w-4" />,
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Halı Saha Finali",
    description: "Eren'in o rövaşatayı denerken neredeyse belini kırdığı maç.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800" />,
    icon: <Dumbbell className="h-4 w-4" />,
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1936&auto=format&fit=crop"
  },
  {
    title: "Gece 4 Kodlaması",
    description: "SQL Server hatası yüzünden çıldırdığımız o gece.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800" />,
    icon: <AlertTriangle className="h-4 w-4" />,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Ahmet'in Mezuniyeti",
    description: "Kep atma töreninden sonraki o çılgın parti. Bütün sınıf oradaydı.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800" />,
    icon: <Beer className="h-4 w-4" />,
    image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Valorant Turnuvası",
    description: "Arka arkaya 8 maç kaybedip sinirden klavye kırdığımız an.",
    header: <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800" />,
    icon: <Gamepad2 className="h-4 w-4" />,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop"
  },
];