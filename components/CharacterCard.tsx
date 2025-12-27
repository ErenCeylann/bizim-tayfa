// components/CharacterCard.tsx
"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Zap, Brain, MessageCircle, Shield } from "lucide-react";

interface CharacterProps {
  name: string;
  role: string;
  image: string;
  stats: {
    power: number;      // Güç
    iq: number;         // Zeka
    toxicity: number;   // Toksiklik / Sinir
    luck: number;       // Şans
  };
  ulti: string;         // Özel Yetenek
  quote: string;        // Efsane Sözü
}

export const CharacterCard = ({ data }: { data: CharacterProps }) => {
  const ref = useRef<HTMLDivElement>(null);

  // 3D Dönüş Ayarları
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="relative h-[500px] w-full max-w-sm rounded-xl bg-slate-900 group cursor-pointer"
    >
      <div
        style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }}
        className="absolute inset-4 grid grid-rows-[1fr_auto] gap-4 rounded-xl bg-slate-950 p-4 shadow-2xl border border-white/10"
      >
        {/* Karakter Resmi */}
        <div className="relative h-full w-full overflow-hidden rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20">
            <img 
                src={data.image} 
                alt={data.name} 
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500"
            />
            {/* Rol Rozeti */}
            <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-cyan-400 border border-cyan-500/30">
                {data.role}
            </div>
        </div>

        {/* İsim ve Stats */}
        <div className="space-y-3">
            <div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{data.name}</h3>
                <p className="text-xs text-slate-400 italic">"{data.quote}"</p>
            </div>

            {/* Stat Barları */}
            <div className="space-y-2 text-xs font-bold font-mono">
                <StatBar label="GÜÇ" value={data.stats.power} color="bg-red-500" icon={<Zap size={12}/>} />
                <StatBar label="ZEKA" value={data.stats.iq} color="bg-blue-500" icon={<Brain size={12}/>} />
                <StatBar label="TOXIC" value={data.stats.toxicity} color="bg-green-500" icon={<MessageCircle size={12}/>} />
                <StatBar label="ŞANS" value={data.stats.luck} color="bg-yellow-500" icon={<Shield size={12}/>} />
            </div>
            
            {/* Ulti */}
            <div className="pt-2 border-t border-white/10">
                <span className="text-[10px] text-purple-400 uppercase tracking-widest">Özel Yetenek (ULTI)</span>
                <p className="text-sm font-semibold text-white">{data.ulti}</p>
            </div>
        </div>
      </div>
      
      {/* Arka Plandaki Glow Efekti */}
      <div 
        className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-50" 
      />
    </motion.div>
  );
};

// Küçük bir yardımcı bileşen: Stat Barı
const StatBar = ({ label, value, color, icon }: any) => (
    <div className="flex items-center gap-2">
        <div className="w-16 flex items-center gap-1 text-slate-400">
            {icon} {label}
        </div>
        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${value}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className={`h-full ${color} shadow-[0_0_10px_currentColor]`} 
            />
        </div>
        <div className="w-6 text-right text-slate-300">{value}</div>
    </div>
);