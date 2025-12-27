// components/ShameWallClient.tsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Unlock, AlertTriangle, EyeOff } from "lucide-react";
import { Modal } from "@/components/Modal"; // Önceki yaptığımız Modal'ı çağırıyoruz

export default function ShameWallClient({ data }: { data: any[] }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  
  // Modal için state (Tıklanan öğeyi tutar)
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Burası backenddeki şifreyle senkronize değilse "1234" kalabilir 
    // veya backendden şifre kontrolü yaptırabiliriz. 
    // Şimdilik basitlik için 1234 bırakıyorum veya senin belirlediğin şifre.
    if (password === "1234") { 
      setIsAuthenticated(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  return (
    <main className="min-h-screen bg-black text-red-500 font-mono overflow-hidden relative">
      
      {/* --- GİRİŞ EKRANI (DEĞİŞMEDİ) --- */}
      {!isAuthenticated && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-50 bg-black">
           <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://media.giphy.com/media/26tn33aiTi1jkl6H6/giphy.gif')] bg-cover" />
           
           <motion.div 
             animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
             className="z-10 bg-red-950/20 border border-red-600/50 p-8 rounded-xl backdrop-blur-md max-w-md w-full text-center shadow-[0_0_50px_rgba(220,38,38,0.3)]"
           >
             <AlertTriangle className="w-16 h-16 mx-auto mb-4 animate-pulse" />
             <h1 className="text-3xl font-black tracking-widest mb-2">ÇOK GİZLİ</h1>
             <p className="text-xs mb-8 text-red-400">YETKİSİZ GİRİŞ TESPİT EDİLDİ.</p>

             <form onSubmit={handleLogin} className="space-y-4">
               <input 
                 type="password" 
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 placeholder="ERİŞİM KODU"
                 className="w-full bg-black/50 border-2 border-red-800 text-center text-xl py-3 rounded text-red-500 focus:outline-none focus:border-red-500 focus:shadow-[0_0_20px_rgba(220,38,38,0.5)] transition-all placeholder:text-red-900"
                 autoFocus
               />
               <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-black font-bold py-3 rounded transition-colors flex items-center justify-center gap-2">
                 <Unlock className="w-4 h-4" /> KİLİDİ AÇ
               </button>
             </form>
           </motion.div>
        </div>
      )}

      {/* --- İÇERİK --- */}
      {isAuthenticated && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="pt-32 px-4 max-w-7xl mx-auto pb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black text-white mb-4">UTANÇ DUVARI <span className="text-red-600">v1.0</span></h2>
            <p className="text-slate-400">Burada gördüklerin burada kalır.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.length > 0 ? (
                data.map((item) => (
                <div 
                    key={item.id} 
                    // TIKLAYINCA MODAL AÇILSIN
                    onClick={() => setSelectedItem({
                        src: item.imageUrl,  // Veritabanındaki ismi Modal'ın anladığı isme çeviriyoruz
                        type: item.type,
                        title: item.title,
                        date: item.date
                    })}
                    className="relative group overflow-hidden rounded-xl border border-white/10 aspect-[3/4] bg-slate-900 cursor-pointer shadow-lg hover:shadow-red-900/40 transition-shadow"
                >
                    {/* Video veya Resim Gösterimi */}
                    {item.type === "video" ? (
                        <video 
                            src={item.imageUrl} 
                            className="w-full h-full object-cover blur-md group-hover:blur-0 transition-all duration-500 grayscale group-hover:grayscale-0"
                            muted
                            loop
                            // Mouse gelince önizleme oynasın
                            onMouseOver={e => e.currentTarget.play()} 
                            onMouseOut={e => e.currentTarget.pause()}
                        />
                    ) : (
                        <img 
                            src={item.imageUrl} 
                            className="w-full h-full object-cover blur-md group-hover:blur-0 transition-all duration-500 grayscale group-hover:grayscale-0" 
                        />
                    )}
                    
                    {/* Sansür İkonu */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-300">
                        <EyeOff className="w-16 h-16 text-red-500/50" />
                    </div>

                    {/* Alt Bilgi */}
                    <div className="absolute bottom-0 inset-x-0 bg-black/90 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 border-t border-red-900/50">
                        <div className="flex justify-between items-start mb-1">
                            <p className="text-white font-bold">{item.title}</p>
                            <span className="text-xs bg-red-600 text-black font-bold px-1.5 rounded">{item.severity}/10</span>
                        </div>
                        <p className="text-xs text-slate-400">{item.date}</p>
                    </div>
                </div>
                ))
            ) : (
                <div className="col-span-3 text-center text-slate-500 mt-10">
                    <p>Henüz ifşa yüklenmedi. Admin panelinden ekleyin.</p>
                </div>
            )}
          </div>

          {/* --- MODAL BİLEŞENİ --- */}
          {/* Tıklanan öğeyi büyük ekranda açar */}
          <Modal 
            isOpen={!!selectedItem} 
            item={selectedItem} 
            onClose={() => setSelectedItem(null)} 
          />

        </motion.div>
      )}
    </main>
  );
}