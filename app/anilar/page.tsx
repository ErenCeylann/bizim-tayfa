// app/anilar/page.tsx
 // Modal state kullanacağı için Client Component olmalı


// Veriyi serverdan çekmek için bir Server Action'a veya useEffect'e ihtiyacımız var.
// Kolaylık olsun diye burada useEffect ile API'den çekebiliriz veya
// Sayfayı Server Component yapıp veriyi çekip, Client Component'e prop olarak atabiliriz.
// En doğrusu: Sayfa Server Component kalır, Grid kısmı Client Component olur.

import { GalleryGrid } from "@/components/GalleryGrid"; // Aşağıda yapacağız
import { prisma } from "@/lib/prisma"; // SİLİNCEK (Server code client'ta çalışmaz)

// BU DOSYA ARTIK BİR SERVER COMPONENT OLSUN
import { getMemories } from "@/lib/data"; // Veri çekme fonksiyonu (Aşağıda tanımlayacağız)

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const memories = await getMemories(); // Veriyi çek
  

  return (
    <main className="min-h-screen bg-slate-950 pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
          DİJİTAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">BELLEK</span>
        </h1>
      </div>
      {/* Grid ve Modal mantığı bu componentin içinde */}
      <GalleryGrid initialMemories={memories} />
    </main>
  );
}