// app/profil/[username]/page.tsx
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { Heart, MessageCircle, UserX, Grid } from "lucide-react";
import { EditProfileModal } from "@/components/EditProfileModal"; // YENİ EKLENDİ

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params; // await params (Next.js 15 uyumu için)

  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      posts: {
        orderBy: { createdAt: "desc" },
        include: {
          _count: {
            select: { likes: true, comments: true },
          },
        },
      },
      _count: {
        select: {
          posts: true,
          followedBy: true,
          following: true,
        },
      },
    },
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-slate-500">
        Kullanıcı bulunamadı.
      </div>
    );
  }

  const currentUserId = (await cookies()).get("user_id")?.value;
  const isOwnProfile = currentUserId && parseInt(currentUserId) === user.id;

  return (
    <main className="min-h-screen bg-black pt-24 pb-10 px-4">
      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-12 border-b border-white/10 pb-12">

          {/* Avatar */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 p-1">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
              {user.avatar ? (
                <img src={user.avatar} className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl font-bold text-white">
                  {user.username[0].toUpperCase()}
                </span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left space-y-4">
            <div className="flex flex-col md:flex-row items-center gap-4 justify-center md:justify-start">
              <h1 className="text-3xl text-white font-light">{user.username}</h1>
              
              {/* DÜZENLEME BUTONU VEYA TAKİP ET */}
              {isOwnProfile ? (
                <EditProfileModal user={user} />
              ) : (
                <button className="px-6 py-1.5 bg-cyan-600 text-white rounded-lg text-sm font-bold hover:bg-cyan-500 transition-colors">
                  Takip Et
                </button>
              )}
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center md:justify-start text-white">
              <Stat value={user._count.posts} label="Gönderi" />
              <Stat value={user._count.followedBy} label="Takipçi" />
              <Stat value={user._count.following} label="Takip" />
            </div>

            <p className="text-slate-300 text-sm max-w-md mx-auto md:mx-0 leading-relaxed">
              {user.bio || "Henüz biyografi eklenmemiş."}
            </p>
          </div>
        </div>

        {/* POSTS GRID */}
        <div>
            <div className="flex items-center gap-2 text-white font-bold text-xs tracking-widest uppercase mb-4 opacity-70">
                <Grid size={16} /> GÖNDERİLER
            </div>
            
            {user.posts.length > 0 ? (
            <div className="grid grid-cols-3 gap-1 md:gap-4">
                {user.posts.map((post) => (
                <div
                    key={post.id}
                    className="relative group aspect-square bg-slate-900 overflow-hidden cursor-pointer"
                >
                    {post.mediaUrl ? (
                    post.type === "video" ? (
                        <video src={post.mediaUrl} className="w-full h-full object-cover" />
                    ) : (
                        <img src={post.mediaUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    )
                    ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs p-2 text-center bg-slate-800">
                        "{post.content}"
                    </div>
                    )}

                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-bold">
                    <div className="flex items-center gap-1">
                        <Heart size={20} fill="white" /> {post._count.likes}
                    </div>
                    <div className="flex items-center gap-1">
                        <MessageCircle size={20} fill="white" /> {post._count.comments}
                    </div>
                    </div>
                </div>
                ))}
            </div>
            ) : (
            <div className="py-20 text-slate-500 flex flex-col items-center gap-4 bg-slate-900/50 rounded-xl border border-white/5">
                <UserX size={32} />
                <p>Henüz gönderi yok.</p>
            </div>
            )}
        </div>
      </div>
    </main>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center md:text-left">
      <div className="font-bold text-lg">{value}</div>
      <div className="text-slate-400 text-sm">{label}</div>
    </div>
  );
}