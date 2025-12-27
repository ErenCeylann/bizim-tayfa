// app/sosyal-ag/page.tsx
import { prisma } from "@/lib/prisma";
import { createPost, toggleLike } from "@/lib/userActions";
import { cookies } from "next/headers";
import { Heart, Send } from "lucide-react";
import Link from "next/link";
import { CommentSection } from "@/components/CommentSection";

// Sayfanın her girişte yenilenmesi için
export const dynamic = "force-dynamic";

export default async function SocialFeed() {
  // 1. Kullanıcı Giriş Kontrolü
  const userId = (await cookies()).get("user_id")?.value;

  if (!userId) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white gap-4">
        <h1 className="text-2xl font-bold">Önce Giriş Yapmalısın</h1>
        <Link href="/giris" className="bg-cyan-600 hover:bg-cyan-500 px-6 py-2 rounded-full font-bold transition-colors">
          Giriş Yap
        </Link>
      </div>
    );
  }

  // 2. Postları ve İlişkili Verileri Çek
  const posts = await prisma.post.findMany({
    include: {
      user: true,
      likes: true,
      comments: { 
        include: { user: true },
        orderBy: { createdAt: 'desc' }
      },
      _count: { select: { likes: true, comments: true } }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <main className="min-h-screen bg-black pt-24 pb-20 px-4">
      <div className="max-w-xl mx-auto space-y-8">

        {/* --- POST ATMA ALANI --- */}
        <div className="bg-slate-900 p-4 rounded-xl border border-white/10 shadow-lg">
          <form action={createPost} className="space-y-4">
            <textarea
              name="content"
              placeholder="Ne düşünüyorsun?"
              className="w-full bg-black/50 text-white p-3 rounded-lg border border-slate-700 outline-none focus:border-cyan-500 transition-colors"
              rows={3}
              required
            />
            <div className="flex justify-between items-center">
              {/* Dosya Seçme */}
              <input 
                type="file" 
                name="file" 
                className="text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700" 
              />
              <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-transform active:scale-95">
                <Send size={16} /> Paylaş
              </button>
            </div>
          </form>
        </div>

        {/* --- POST LİSTESİ (AKIŞ) --- */}
        {posts.map((post: any) => {
          // Bu kullanıcı bu postu beğenmiş mi?
          const isLiked = post.likes.some((l: any) => l.userId === parseInt(userId));

          return (
            <div key={post.id} className="bg-slate-900 rounded-xl border border-white/10 overflow-hidden mb-8 shadow-2xl">
              
              {/* Üst Kısım: Kullanıcı Bilgisi */}
              <div className="p-4 flex items-center gap-3 border-b border-white/5">
                <div className="w-10 h-10 bg-gradient-to-tr from-purple-500 to-orange-500 rounded-full flex items-center justify-center font-bold text-white shadow-lg">
                  {post.user.username[0].toUpperCase()}
                </div>
                <Link href={`/profil/${post.user.username}`} className="font-bold text-white hover:text-cyan-400 transition-colors">
                  {post.user.username}
                </Link>
              </div>

              {/* Medya (Video veya Resim) */}
              {post.mediaUrl && (
                <div className="w-full bg-black">
                  {post.type === 'video' ? (
                    <video 
                      src={post.mediaUrl} 
                      controls 
                      className="w-full max-h-[500px] object-contain mx-auto" 
                    />
                  ) : (
                    <img 
                      src={post.mediaUrl} 
                      className="w-full max-h-[500px] object-cover" 
                      alt="Post content" 
                    />
                  )}
                </div>
              )}

              {/* Alt Kısım: Butonlar ve Yorumlar */}
              <div className="p-4 space-y-3">
                
                {/* Like Butonu */}
                <div className="flex gap-4 items-center">
                  <form action={toggleLike.bind(null, post.id)}>
                    <button className={`flex items-center gap-1 transition-transform active:scale-125 ${isLiked ? 'text-red-500' : 'text-white hover:text-red-200'}`}>
                      <Heart size={28} fill={isLiked ? "currentColor" : "none"} />
                    </button>
                  </form>
                </div>

                {/* Beğeni Sayısı */}
                <p className="font-bold text-white text-sm">{post._count.likes} Beğeni</p>

                {/* Açıklama */}
                <div className="text-sm">
                  <Link href={`/profil/${post.user.username}`} className="font-bold text-white mr-2 hover:underline">
                    {post.user.username}
                  </Link>
                  <span className="text-slate-300">{post.content}</span>
                </div>

                {/* Yorumlar Bölümü (Ayrı Bileşen) */}
                <CommentSection 
                  postId={post.id} 
                  comments={post.comments} 
                  currentUser={userId}
                />
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}