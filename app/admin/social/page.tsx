// app/admin/socials/page.tsx
import { prisma } from "@/lib/prisma";
import { addSocialLink, deleteSocialLink } from "@/lib/actions";
import { Trash2 } from "lucide-react";

export default async function AdminSocialsPage() {
  const socials = await prisma.socialLink.findMany();

  return (
    <div className="space-y-8">
        <h1 className="text-3xl font-bold text-white">Sosyal Medya Linkleri</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="bg-slate-800 p-6 rounded-xl border border-white/10 h-fit">
                <form action={addSocialLink} className="space-y-4">
                    <input name="platform" placeholder="Platform (Örn: Instagram)" className="w-full bg-black/50 p-2 rounded text-white border border-slate-700" required />
                    <input name="username" placeholder="Kullanıcı Adı (Örn: @eren)" className="w-full bg-black/50 p-2 rounded text-white border border-slate-700" required />
                    <input name="url" placeholder="Profil Linki" className="w-full bg-black/50 p-2 rounded text-white border border-slate-700" required />
                    
                    <div className="border border-dashed border-slate-600 p-4 text-center">
                        <label className="text-sm text-slate-400">Arkaplan Resmi Seç</label>
                        <input type="file" name="image" className="" />
                    </div>
                    <button className="w-full bg-pink-600 p-3 rounded font-bold text-white">Ekle</button>
                </form>
            </div>
            
            {/* Liste */}
            <div className="space-y-4">
                {socials.map(s => (
                    <div key={s.id} className="bg-slate-900 p-4 rounded flex justify-between items-center border border-white/5">
                        <div className="flex items-center gap-3">
                            <img src={s.image || ""} className="w-10 h-10 rounded object-cover" />
                            <div>
                                <p className="font-bold text-white">{s.username}</p>
                                <p className="text-xs text-slate-500">{s.platform}</p>
                            </div>
                        </div>
                        <form action={deleteSocialLink.bind(null, s.id)}>
                            <button className="text-red-500"><Trash2 size={18} /></button>
                        </form>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
}