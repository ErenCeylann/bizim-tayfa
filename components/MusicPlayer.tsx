"use client";
import { useState } from "react";
import { Disc, Volume2, X } from "lucide-react";

export function MusicPlayer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="bg-black/90 border border-white/10 p-2 rounded-xl shadow-2xl w-64 animate-in slide-in-from-bottom-5">
           {/* Spotify Embed (Kendi playlist linkini koyabilirsin) */}
           <iframe 
             style={{borderRadius: "12px"}} 
             src="https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M?utm_source=generator&theme=0" 
             width="100%" 
             height="152" 
             frameBorder="0" 
             allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
             loading="lazy"
           />
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-green-500 text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.5)] hover:scale-110 transition-transform"
      >
        {isOpen ? <X className="w-6 h-6"/> : <Disc className="w-6 h-6 animate-spin-slow"/>}
      </button>
    </div>
  );
}