// components/Stats.tsx
"use client";

import { motion } from "framer-motion";

const STATS = [
  { label: "Toplam Buluşma", value: "142" },
  { label: "İçilen Kahve", value: "850+" },
  { label: "Kavga Sayısı", value: "0" }, // Yalan :)
  { label: "Çekilen Foto", value: "3TB" },
];

export function Stats() {
  return (
    <section className="py-10 border-y border-white/5 bg-black/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="text-center"
          >
            <div className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-600">
              {stat.value}
            </div>
            <div className="text-sm text-cyan-500 font-mono tracking-widest uppercase mt-1">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}