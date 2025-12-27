// app/admin/members/page.tsx
import { prisma } from "@/lib/prisma";
import { addMember, deleteMember } from "@/lib/actions";
import { Trash2 } from "lucide-react";

export default async function AdminMembersPage() {
  // Veritabanındaki üyeleri çek
  const members = await prisma.member.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Ekip Üyeleri Yönetimi</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* SOL: EKLEME FORMU */}
        <div className="bg-slate-800 p-6 rounded-xl border border-white/10 h-fit">
          <h2 className="text-xl font-bold mb-4 text-cyan-400">Yeni Üye Ekle</h2>
          <form action={addMember} className="space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
              <Input name="name" placeholder="İsim (Örn: Eren)" required />
              <Input name="role" placeholder="Rol (Örn: Tank)" required />
            </div>
            
           <div className="border border-dashed border-slate-600 rounded-lg p-4 text-center cursor-pointer hover:bg-slate-700/50 transition">
        <label className="block w-full cursor-pointer">
            <span className="text-slate-400 text-sm">Profil Fotoğrafı Seç (Bilgisayardan)</span>
            <input type="file" name="image" required className="hidden" accept="image/*" />
        </label>
    </div>
            
            <div className="grid grid-cols-2 gap-4">
               <Input name="quote" placeholder="Efsane Sözü" required />
               <Input name="ulti" placeholder="Özel Yetenek (Ulti)" required />
            </div>

            {/* RPG Stats */}
            <div className="p-4 bg-black/30 rounded-lg space-y-3">
              <p className="text-sm text-slate-400 font-bold">RPG İstatistikleri (0-100)</p>
              <div className="grid grid-cols-2 gap-4">
                <Input name="power" type="number" placeholder="Güç" min="0" max="100" />
                <Input name="iq" type="number" placeholder="Zeka" min="0" max="100" />
                <Input name="toxicity" type="number" placeholder="Toksiklik" min="0" max="100" />
                <Input name="luck" type="number" placeholder="Şans" min="0" max="100" />
              </div>
            </div>

            <button type="submit" className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition-colors">
              + Veritabanına Kaydet
            </button>
          </form>
        </div>

        {/* SAĞ: LİSTE */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-slate-400">Mevcut Kadro ({members.length})</h2>
          {members.map((member) => (
            <div key={member.id} className="flex items-center gap-4 bg-slate-900 p-4 rounded-lg border border-white/5">
              <img src={member.image} className="w-12 h-12 rounded-full object-cover" />
              <div className="flex-1">
                <h3 className="font-bold text-white">{member.name}</h3>
                <p className="text-xs text-slate-400">{member.role}</p>
              </div>
              
              {/* Silme Butonu (Form içinde olmalı) */}
              <form action={deleteMember.bind(null, member.id)}>
                <button className="p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </form>
            </div>
          ))}
          
          {members.length === 0 && (
            <p className="text-slate-500 italic">Henüz kimse eklenmedi.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// Küçük Input Bileşeni
function Input({ ...props }: any) {
  return (
    <input 
      {...props} 
      className="w-full bg-black/50 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500 text-sm"
    />
  );
}