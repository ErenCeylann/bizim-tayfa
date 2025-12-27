// app/admin/settings/page.tsx
import { updatePasswords, logout } from "@/lib/actions";
import { prisma } from "@/lib/prisma";
import { LogOut, Save, Key } from "lucide-react";

export default async function SettingsPage() {
  // Mevcut şifreleri çek (inputlarda göstermek için, gerçek hayatta gösterilmez ama kolaylık olsun)
  const adminPass = await prisma.settings.findUnique({ where: { key: "admin_password" } });
  const shamePass = await prisma.settings.findUnique({ where: { key: "shame_password" } });

  return (
    <div className="max-w-2xl space-y-12">
      <h1 className="text-3xl font-bold text-white">Ayarlar</h1>

      {/* ŞİFRE GÜNCELLEME */}
      <div className="bg-slate-800 p-6 rounded-xl border border-white/10">
        <div className="flex items-center gap-2 mb-6">
            <Key className="text-cyan-400" />
            <h2 className="text-xl font-bold text-white">Güvenlik Anahtarları</h2>
        </div>
        
        <form action={updatePasswords} className="space-y-6">
            <div>
                <label className="block text-sm text-slate-400 mb-2">Admin Giriş Şifresi</label>
                <input 
                    name="admin_password" 
                    defaultValue={adminPass?.value || "bizimtayfa2025"}
                    type="text" // Görünür olsun diye text yaptım, istersen password yap
                    className="w-full bg-black/50 border border-slate-700 rounded px-4 py-3 text-white focus:border-cyan-500 outline-none"
                />
            </div>

            <div>
                <label className="block text-sm text-slate-400 mb-2">Utanç Duvarı Giriş Şifresi</label>
                <input 
                    name="shame_password" 
                    defaultValue={shamePass?.value || "1234"}
                    type="text"
                    className="w-full bg-black/50 border border-slate-700 rounded px-4 py-3 text-white focus:border-red-500 outline-none"
                />
            </div>

            <button className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-3 rounded-lg font-bold transition-colors">
                <Save size={18} /> Kaydet / Güncelle
            </button>
        </form>
      </div>

      {/* ÇIKIŞ YAP ALANI */}
      <div className="bg-red-900/10 p-6 rounded-xl border border-red-900/30 flex items-center justify-between">
        <div>
            <h3 className="font-bold text-red-500">Oturumu Kapat</h3>
            <p className="text-xs text-red-400/70">Admin panelinden güvenli çıkış yap.</p>
        </div>
        <form action={logout}>
            <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-black px-6 py-3 rounded-lg font-bold transition-colors">
                <LogOut size={18} /> Çıkış Yap
            </button>
        </form>
      </div>
    </div>
  );
}