// app/ekip/page.tsx
import { CharacterCard } from "@/components/CharacterCard";
import { prisma } from "@/lib/prisma"; // Veritabanı bağlantısı

// Sayfanın her girişte yenilenmesini sağlar (Cache tutmaz)
export const dynamic = "force-dynamic";

export default async function TeamPage() {
  // 1. Veritabanından üyeleri çek
  const members = await prisma.member.findMany({
    orderBy: { createdAt: 'asc' }
  });

  // 2. Veritabanı formatını Kart formatına çevir
  // (m: any) diyerek TypeScript hatasını engelliyoruz
  const formattedMembers = members.map((m: any) => ({
    name: m.name,
    role: m.role,
    image: m.image,
    quote: m.quote,
    ulti: m.ulti,
    stats: {
      power: m.power,
      iq: m.iq,
      toxicity: m.toxicity,
      luck: m.luck
    }
  }));

  return (
    <main className="min-h-screen bg-slate-950 pt-32 pb-20 px-4">
      
      {/* Başlık Alanı */}
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
          GÖREV TİMİ
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto">
          Karakterinizi seçin. Her birinin yetenekleri ve kusurları (özellikle kusurları) benzersizdir.
        </p>
      </div>

      {/* Kart Izgarası */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {formattedMembers.length > 0 ? (
          formattedMembers.map((member: any, index: number) => (
            <CharacterCard key={index} data={member} />
          ))
        ) : (
          /* Veri Yoksa Gösterilecek Mesaj */
          <div className="col-span-3 flex flex-col items-center justify-center text-slate-500 py-20 bg-slate-900/50 rounded-xl border border-white/5 w-full p-10">
            <p className="text-xl mb-2">Henüz ekip üyesi eklenmedi.</p>
            <p className="text-sm">Admin paneline gidip "Ekip Üyeleri" kısmından ekleme yapın.</p>
          </div>
        )}
      </div>
    </main>
  );
}