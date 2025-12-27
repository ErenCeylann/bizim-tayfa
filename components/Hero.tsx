// components/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
export default function Hero() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-950 flex flex-col items-center justify-center text-center px-4">
      
      {/* Arka Plan Efekti (Cyber Grid) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      {/* Ana İçerik */}
      <div className="relative z-10 max-w-4xl space-y-8">
        
        {/* Animasyonlu Başlık */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white"
        >
          Bizim <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">Tayfa</span>
          <br />
          Dijital Evren
        </motion.h1>

        {/* Alt Açıklama */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-slate-400 text-xl md:text-2xl max-w-2xl mx-auto"
        >
          5 kafadarın saçma anıları, efsane tatilleri ve utanç verici fotoğraflarının tek adresi.
        </motion.p>

        {/* Butonlar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
        >
          <Link href="/anilar">
          <button className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full transition-all shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] flex items-center gap-2">
            Anılara Dal <ArrowRight className="w-5 h-5" />
          </button>
          </Link>
          <Link href="/utanc-duvari">
          <button className="px-8 py-4 bg-transparent border border-purple-500 text-purple-400 hover:bg-purple-500/10 font-bold rounded-full transition-all">
            Utanç Duvarı 🔒
          </button>
          </Link>
        </motion.div>
      </div>

      {/* Alt Kısım Dekoru (Gradient Glow) */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </div>
  );
}