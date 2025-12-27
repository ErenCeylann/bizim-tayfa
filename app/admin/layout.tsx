// app/admin/layout.tsx
import Link from "next/link";
import { LayoutDashboard, Users, Image, Lock, BarChart3, Home,Settings } from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-slate-950 text-white">
      {/* SOL MENÜ (SIDEBAR) */}
      <aside className="w-64 border-r border-white/10 bg-black/50 p-6 flex flex-col">
        <div className="mb-8 flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold">A</div>
          <span className="font-bold tracking-wider">KOMUTA MERKEZİ</span>
        </div>

        <nav className="space-y-2 flex-1">
          <AdminLink href="/admin" icon={<LayoutDashboard/>} label="Genel Bakış" />
          <AdminLink href="/admin/members" icon={<Users/>} label="Ekip Üyeleri" />
          <AdminLink href="/admin/memories" icon={<Image/>} label="Anılar & Galeri" />
          <AdminLink href="/admin/social" icon={<Image/>} label="Sosyaş Medya" />
          <AdminLink href="/admin/shame" icon={<Lock/>} label="Utanç Duvarı" />
          <AdminLink href="/admin/settings" icon={<Settings/>} label="Ayarlar" />
          <AdminLink href="/admin/users" icon={<Users/>} label="Kullanıcılar" />
        </nav>

        <div className="mt-auto pt-6 border-t border-white/10">
            <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <Home className="w-4 h-4"/> Siteye Dön
            </Link>
        </div>
      </aside>

      {/* İÇERİK ALANI */}
      <main className="flex-1 overflow-auto p-8 bg-slate-900/50">
        {children}
      </main>
    </div>
  );
}

function AdminLink({ href, icon, label }: any) {
  return (
    <Link href={href} className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-white/5 hover:text-cyan-400 transition-all">
      {icon}
      <span>{label}</span>
    </Link>
  );
}