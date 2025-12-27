import { prisma } from "@/lib/prisma";
import { deleteUserByAdmin } from "@/lib/userActions";
import { Trash2, Shield, Eye, FileText } from "lucide-react";

export default async function AdminUsersPage() {
  // Tüm kullanıcıları ve postlarını çek
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
        _count: { select: { posts: true, comments: true } },
        posts: { take: 5, orderBy: { createdAt: 'desc' } } // Son 5 postunu da çekelim (Önizleme için)
    }
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Shield className="text-cyan-500" size={32} />
        <h1 className="text-3xl font-bold text-white">Kullanıcı Yönetimi</h1>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {users.map((user) => (
            <div key={user.id} className="bg-slate-800 border border-white/5 rounded-xl overflow-hidden">
                
                {/* Kullanıcı Üst Bilgi Çubuğu */}
                <div className="p-4 flex items-center justify-between bg-slate-900/50">
                    <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div className="w-12 h-12 rounded-full bg-slate-700 overflow-hidden">
                            {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : 
                            <div className="w-full h-full flex items-center justify-center font-bold text-white">{user.username[0]}</div>}
                        </div>
                        
                        <div>
                            <h3 className="text-white font-bold text-lg">{user.username}</h3>
                            <div className="flex gap-3 text-xs text-slate-400">
                                <span>ID: {user.id}</span>
                                <span>Kayıt: {user.createdAt.toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <div className="text-white font-bold">{user._count.posts} Post</div>
                            <div className="text-slate-500 text-xs">{user._count.comments} Yorum</div>
                        </div>
                        
                        {/* Silme Butonu */}
                        <form action={deleteUserByAdmin.bind(null, user.id)}>
                            <button className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white p-3 rounded-lg transition-colors flex items-center gap-2">
                                <Trash2 size={18} /> <span className="hidden md:inline">Kullanıcıyı Sil</span>
                            </button>
                        </form>
                    </div>
                </div>

                {/* Son Postları (Önizleme) */}
                {user.posts.length > 0 && (
                    <div className="p-4 border-t border-white/5 bg-black/20">
                        <p className="text-xs text-slate-500 mb-2 flex items-center gap-2">
                            <FileText size={12}/> SON PAYLAŞIMLARI
                        </p>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {user.posts.map(post => (
                                <div key={post.id} className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-slate-900 border border-white/10 relative group">
                                    {post.mediaUrl ? (
                                        post.type === 'video' ? <video src={post.mediaUrl} className="w-full h-full object-cover"/> :
                                        <img src={post.mediaUrl} className="w-full h-full object-cover"/>
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-[10px] p-1 text-center text-slate-400">
                                            {post.content?.slice(0, 30)}...
                                        </div>
                                    )}
                                    <a href={`/profil/${user.username}`} target="_blank" className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center text-white">
                                        <Eye size={16}/>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        ))}

        {users.length === 0 && (
            <div className="text-center py-20 text-slate-500">Kayıtlı kullanıcı yok.</div>
        )}
      </div>
    </div>
  );
}