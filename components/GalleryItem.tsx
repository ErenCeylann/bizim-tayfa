"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, Image as ImageIcon, Calendar } from "lucide-react";
export function GalleryItem({ item, index }: any) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const handleHover = () => {
    setIsPlaying(true);
    if (item.type === "video" && videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleLeave = () => {
    setIsPlaying(false);
    if (item.type === "video" && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
      className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-white/10 cursor-pointer shadow-2xl"
    >
      {/* Medya (Video veya Resim) */}
      {item.type === "video" ? (
        <>
          <video
            ref={videoRef}
            src={item.src}
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <img 
            src={item.thumb} 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-0' : 'opacity-100'}`} 
          />
          {/* Play İkonu (Sadece hover yokken gözükür) */}
          <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity">
            <div className="w-12 h-12 bg-black/50 backdrop-blur rounded-full flex items-center justify-center border border-white/20">
                <Play className="w-5 h-5 text-white fill-white" />
            </div>
          </div>
        </>
      ) : (
        <img 
          src={item.src} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
      )}

      {/* Üstteki Tarih Rozeti */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-mono text-cyan-400 border border-cyan-500/30 flex items-center gap-2">
        <Calendar className="w-3 h-3" />
        {item.date}
      </div>

      {/* Alttaki Bilgi Alanı (Hoverda çıkar) */}
      <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-white font-bold text-lg">{item.title}</h3>
        <div className="flex items-center gap-2 text-xs text-slate-300 mt-1">
            {item.type === 'video' ? <Play className="w-3 h-3"/> : <ImageIcon className="w-3 h-3"/>}
            {item.type === 'video' ? 'Video Oynatılıyor' : 'Fotoğraf'}
        </div>
      </div>
    </motion.div>
  );
}