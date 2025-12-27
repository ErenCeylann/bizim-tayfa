// app/admin/memories/page.tsx
import { prisma } from "@/lib/prisma";
import { addMemory, deleteMemory } from "@/lib/actions";
import { Trash2, Video, Image as ImageIcon } from "lucide-react";

export default async function AdminMemoriesPage() {
  const memories = await prisma.memory.findMany({ orderBy: { id: 'desc' } });

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Anı & Galeri Yönetimi</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* SOL: EKLEME FORMU */}
        <div className="bg-slate-800 p-6 rounded-xl border border-white/10 h-fit">
          <h2 className="text-xl font-bold mb-4 text-purple-400">Yeni Anı Ekle</h2>
          <form action={addMemory} className="space-y-4">
            
            <Input name="title" placeholder="Başlık (Örn: Kaş Tatili)" required />
            <Input name="date" placeholder="Tarih (Örn: 12 Ağu 2024)" required />
            
            <div className="bg-black/30 p-3 rounded border border-slate-700">
                <label className="text-sm text-slate-400 block mb-2">Medya Türü</label>
                <select name="type" className="w-full bg-slate-900 text-white p-2 rounded border border-slate-600">
                    <option value="image">Fotoğraf</option>
                    <option value="video">Video</option>
                </select>
            </div>

            <div className="space-y-2">
        <label className="text-xs text-slate-400">Ana Medya (Fotoğraf veya Video)</label>
        <input type="file" name="mediaFile" required className="w-full text-slate-400 text-sm" />
    </div>

    <div className="space-y-2">
        <label className="text-xs text-slate-400">Kapak Fotoğrafı (Sadece Videoysa)</label>
        <input type="file" name="thumbFile" className="w-full text-slate-400 text-sm" />
    </div>

            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg transition-colors">
              + Galeriye Ekle
            </button>
          </form>
        </div>

        {/* SAĞ: LİSTE */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-400">Yüklü Anılar ({memories.length})</h2>
          {memories.map((mem) => (
            <div key={mem.id} className="flex items-center gap-4 bg-slate-900 p-4 rounded-lg border border-white/5">
              {/* Küçük önizleme */}
              <div className="w-16 h-12 rounded overflow-hidden bg-black">
                <img 
                    src={mem.type === 'video' ? (mem.thumbUrl || "") : mem.mediaUrl} 
                    className="w-full h-full object-cover opacity-70"
                />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                    {mem.type === 'video' ? <Video size={14} className="text-blue-400"/> : <ImageIcon size={14} className="text-green-400"/>}
                    <h3 className="font-bold text-white text-sm">{mem.title}</h3>
                </div>
                <p className="text-xs text-slate-500">{mem.date}</p>
              </div>
              
              <form action={deleteMemory.bind(null, mem.id)}>
                <button className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-colors">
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
      className="w-full bg-black/50 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-purple-500 text-sm"
    />
  );
}