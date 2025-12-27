// app/admin/shame/page.tsx
import { prisma } from "@/lib/prisma";
import { addShame, deleteShame } from "@/lib/actions";
import { Trash2, AlertTriangle, Skull } from "lucide-react";

export default async function AdminShamePage() {
  const shames = await prisma.shame.findMany({ orderBy: { id: 'desc' } });

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 text-red-500">
        <Skull size={32} />
        <h1 className="text-3xl font-bold text-white">Utanç Duvarı Yönetimi</h1>
      </div>

      <div className="bg-red-900/20 border border-red-500/20 p-4 rounded-lg flex items-center gap-3 text-red-200 text-sm">
        <AlertTriangle size={20} />
        <p>Buraya yüklenenler şifreli alanda görünür. Ekip içi krize sebep olmayacak şeyler yükleyin (opsiyonel).</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* SOL: EKLEME FORMU */}
        <div className="bg-slate-800 p-6 rounded-xl border border-white/10 h-fit relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Skull size={100} />
          </div>

          <h2 className="text-xl font-bold mb-4 text-red-400">Yeni İfşa Ekle</h2>
          <form action={addShame} className="space-y-4 relative z-10">
            
            <Input name="title" placeholder="Başlık (Örn: Ahmet'in Düşüşü)" required />
            <Input name="date" placeholder="Tarih (Örn: Yaz 2023)" required />
            <div className="border border-dashed border-red-900 rounded-lg p-6 text-center hover:bg-red-900/10 transition">
        <label className="block w-full cursor-pointer">
            <span className="text-red-400 text-sm font-bold block mb-1">İfşa Dosyasını Yükle</span>
            <span className="text-xs text-slate-500">Video veya Fotoğraf</span>
            <input type="file" name="file" required className="hidden" accept="image/*,video/*" />
        </label>
    </div>

            <div className="bg-black/30 p-3 rounded border border-red-900/50">
                <label className="text-sm text-red-400 block mb-2 font-bold">Utanç Seviyesi (1-10)</label>
                <input 
                  name="severity" 
                  type="range" 
                  min="1" 
                  max="10" 
                  defaultValue="5" 
                  className="w-full accent-red-500 cursor-pointer" 
                />
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>Komik</span>
                    <span>Rezalet</span>
                    <span>İnsan İçine Çıkamaz</span>
                </div>
            </div>

            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
              <AlertTriangle size={18} /> İfşayı Yayınla
            </button>
          </form>
        </div>

        {/* SAĞ: LİSTE */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-400">Gizli Arşiv ({shames.length})</h2>
          {shames.map((item) => (
            <div key={item.id} className="flex items-center gap-4 bg-slate-900 p-4 rounded-lg border border-red-900/30 group hover:border-red-500/50 transition-colors">
              <img src={item.imageUrl} className="w-16 h-16 rounded object-cover grayscale group-hover:grayscale-0 transition-all" />
              
              <div className="flex-1">
                <h3 className="font-bold text-white text-sm">{item.title}</h3>
                <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-red-900 text-red-200 px-2 py-0.5 rounded">Seviye: {item.severity}/10</span>
                    <span className="text-xs text-slate-500">{item.date}</span>
                </div>
              </div>
              
              <form action={deleteShame.bind(null, item.id)}>
                <button className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </form>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Input({ ...props }: any) {
  return (
    <input 
      {...props} 
      className="w-full bg-black/50 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-red-500 text-sm placeholder:text-slate-600"
    />
  );
}