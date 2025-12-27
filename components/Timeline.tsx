// components/Timeline.tsx
"use client";

import { motion } from "framer-motion";

// Şimdilik test amaçlı sahte veriler
const MEMORIES = [
  {
    id: 1,
    date: "Ağustos 2023",
    title: "Kaş Tatili Faciası",
    description: "Arabayı kuma sapladığımız ve 3 saat çekici beklediğimiz o efsane gün.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80", // Örnek plaj fotosu
    tag: "Tatil"
  },
  {
    id: 2,
    date: "Kasım 2023",
    title: "Ahmet'in Doğum Günü",
    description: "Pastayı üflerken saçını yaktığı anın videosu hala utanç duvarında duruyor.",
    image: "https://images.unsplash.com/photo-1530103862676-de3c9a59af38?w=800&q=80", // Örnek parti fotosu
    tag: "Kutlama"
  },
  {
    id: 3,
    date: "Ocak 2024",
    title: "Sabahlanan Vize Gecesi",
    description: "5 kişi tek odaya doluşup hiç ders çalışmadan sabahladığımız o gece.",
    image: "https://images.unsplash.com/photo-1515168816178-541700672f24?w=800&q=80", // Örnek çalışma ortamı
    tag: "Üniversite"
  },
  {
    id: 4,
    date: "Mart 2024",
    title: "Halı Saha Savaşı",
    description: "Eren'in rövaşata denerken belini incittiği maç.",
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80", // Örnek futbol
    tag: "Spor"
  }
];

export default function Timeline() {
  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      
      {/* Başlık */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Zaman Tüneli</h2>
        <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 mx-auto rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-4 relative">
        
        {/* Ortadaki Neon Çizgi */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent -translate-x-1/2 opacity-30" />

        <div className="space-y-12">
          {MEMORIES.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }} // Ekrana girince animasyon başlar
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Tarih Balonu (Ortadaki yuvarlak) */}
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-cyan-400 rounded-full border-4 border-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.8)] -translate-x-1/2 mt-6 z-10" />

              {/* İçerik Kartı */}
              <div className="flex-1 ml-8 md:ml-0">
                <div className="bg-slate-900/50 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:border-purple-500/50 transition-colors group">
                  
                  {/* Etiket & Tarih */}
                  <div className="flex justify-between items-center mb-4 text-sm">
                    <span className="text-cyan-400 font-mono">{memory.date}</span>
                    <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs border border-purple-500/30">
                      {memory.tag}
                    </span>
                  </div>

                  {/* Fotoğraf */}
                  <div className="aspect-video w-full overflow-hidden rounded-lg mb-4 border border-white/5">
                    <img 
                      src={memory.image} 
                      alt={memory.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Metinler */}
                  <h3 className="text-xl font-bold text-white mb-2">{memory.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {memory.description}
                  </p>

                </div>
              </div>

              {/* Boşluk (Düzenin bozulmaması için karşı taraf boş kalmalı) */}
              <div className="flex-1 hidden md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}