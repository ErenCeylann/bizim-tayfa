// app/admin/page.tsx
import { prisma } from "@/lib/prisma";

// Sayfanın her seferinde yenilenmesi için
export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  // Veritabanından sayıları çek
  const memberCount = await prisma.member.count();
  const memoryCount = await prisma.memory.count();
  const shameCount = await prisma.shame.count();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Hoşgeldin, Admin.</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard label="Toplam Anı" value={memoryCount} />
        <StatsCard label="Ekip Üyesi" value={memberCount} />
        <StatsCard label="Utanç Dosyası" value={shameCount} color="text-red-500" />
      </div>

      <div className="mt-12 p-6 bg-blue-900/20 border border-blue-500/20 rounded-xl">
        <h3 className="text-blue-400 font-bold mb-2">Sistem Durumu</h3>
        <p className="text-sm text-blue-200">
            Tüm sistemler aktif. Veritabanı bağlantısı başarılı. 
            Dosya yükleme sistemi: <span className="text-green-400 font-bold">Yerel Depolama (Active)</span>
        </p>
      </div>
    </div>
  );
}

function StatsCard({ label, value, color = "text-white" }: any) {
    return (
        <div className="bg-slate-800 p-6 rounded-xl border border-white/5 shadow-lg">
            <h3 className="text-slate-400 text-sm font-medium">{label}</h3>
            <p className={`text-4xl font-bold mt-2 ${color}`}>{value}</p>
        </div>
    );
}