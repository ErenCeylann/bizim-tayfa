// app/karar/page.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Shuffle, CheckCircle2 } from "lucide-react";

const MEMBERS = ["Eren", "Enes", "Emirhan", "Ateşharman", "Yusuf"];

export default function DecisionMaker() {
  const [selected, setSelected] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const spinTheWheel = () => {
    setIsSpinning(true);
    setSelected(null);
    
    // Hızlıca isim değiştirme animasyonu (Shuffle etkisi)
    let count = 0;
    const interval = setInterval(() => {
      setSelected(MEMBERS[Math.floor(Math.random() * MEMBERS.length)]);
      count++;
      if (count > 20) { // 20 kere dönünce dur
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 100);
  };

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl md:text-6xl font-black text-white mb-12 text-center">
        KADER ANI <br/> <span className="text-purple-500 text-2xl">Hesap Kime Girecek?</span>
      </h1>

      {/* Ana Kart */}
      <div className="relative w-full max-w-md aspect-square bg-slate-900 rounded-3xl border border-white/10 flex flex-col items-center justify-center p-8 shadow-2xl">
        
        {/* Seçilen İsim */}
        <div className="text-center mb-8 h-32 flex items-center justify-center">
          {selected ? (
            <motion.div
              key={selected}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: isSpinning ? 1 : 1.5, opacity: 1 }}
              className={`font-black ${isSpinning ? "text-slate-500 text-4xl" : "text-cyan-400 text-6xl drop-shadow-[0_0_30px_rgba(34,211,238,0.8)]"}`}
            >
              {selected}
            </motion.div>
          ) : (
            <div className="text-slate-600 text-2xl font-bold">???</div>
          )}
        </div>

        {/* Buton */}
        <button 
          onClick={spinTheWheel}
          disabled={isSpinning}
          className="w-full py-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-white text-xl hover:scale-105 active:scale-95 transition-transform disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(192,38,233,0.4)]"
        >
          {isSpinning ? (
            "Kader Belirleniyor..."
          ) : (
            <>
              <Shuffle className="w-6 h-6" /> Kurban Seç
            </>
          )}
        </button>

        {/* Süslemeler */}
        <div className="absolute top-4 right-4 text-xs text-slate-500 font-mono">V1.0 BETA</div>
      </div>

      <p className="mt-8 text-slate-500 text-sm max-w-md text-center">
        *Bu sonuçlar yapay zeka destekli, kriptolu ve tamamen tarafsızdır. İtiraz edilemez.
      </p>
    </main>
  );
}