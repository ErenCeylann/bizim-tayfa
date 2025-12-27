// app/ekip/page.tsx
import { CharacterCard } from "@/components/CharacterCard";
import { prisma } from "@/lib/prisma"; // ARTIK PRISMA KULLANIYORUZ

// Sayfanın dinamik olduğunu belirtelim (Cache tutmasın, her girişte yeni veri baksın)
export const dynamic = "force-dynamic";

export default async function TeamPage() {
  // Veritabanından verileri çek
  const members = await prisma.member.findMany({
    orderBy: { createdAt: 'asc' }
  });

  // Prisma verisini bizim CharacterCard formatına çevirelim
  const formattedMembers = members.map(m => ({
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
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
          GÖREV TİMİ
        </h1>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto">
          Karakterinizi seçin. Her birinin yetenekleri ve kusurları benzersizdir.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {formattedMembers.length > 0 ? (
          formattedMembers.map((member, index) => (
            <CharacterCard key={index} data={member} />
          ))
        ) : (
          <div className="col-span-3 text-center text-slate-500 py-20">
            <p>Henüz veri girişi yapılmadı. Admin panelinden ekip ekleyin.</p>
          </div>
        )}
      </div>
    </main>
  );
}