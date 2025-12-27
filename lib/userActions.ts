// lib/userActions.ts
"use server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { uploadFile } from "@/lib/upload";
import { revalidatePath } from "next/cache";

// Basit kayıt ol (Güvenlik notu: Gerçek projede bcrypt ile şifreyi hashle!)
export async function registerUser(formData: FormData) {
    const username = formData.get("username") as string;
    const password = formData.get("password") as string; // Hashlenmeli
    
    try {
        await prisma.user.create({
            data: { username, password }
        });
    } catch (e) {
        return { error: "Bu kullanıcı adı zaten alınmış." };
    }
    redirect("/giris");
}

export async function loginUser(formData: FormData) {
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;

    const user = await prisma.user.findUnique({ where: { username } });
    
    if (user && user.password === password) {
        // Kullanıcı ID'sini cookie'ye atıyoruz
        const cookieStore = await cookies();  // <- await ekledik
cookieStore.set("user_id", user.id.toString(), { httpOnly: true, path: "/" });

        redirect("/sosyal-ag"); // Yönlendirme
    }
    return { error: "Hatalı giriş." };
}

export async function createPost(formData: FormData) {
    const cookieStore = await cookies();       // 👈 await ekledik
const userId = cookieStore.get("user_id")?.value;

    if (!userId) return;

    const content = formData.get("content") as string;
    const file = formData.get("file") as File;
    const mediaUrl = await uploadFile(file);
    const type = file.size > 0 && file.type.startsWith("video") ? "video" : "image";

    await prisma.post.create({
        data: {
            content,
            mediaUrl: mediaUrl || null,
            type,
            userId: parseInt(userId)
        }
    });
    revalidatePath("/sosyal-ag");
}

export async function toggleLike(postId: number) {
    const cookieStore = await cookies();       // 👈 await ekledik
const userId = cookieStore.get("user_id")?.value;

    if (!userId) return;
    const uid = parseInt(userId);

    const existing = await prisma.like.findUnique({
        where: { postId_userId: { postId, userId: uid } }
    });

    if (existing) {
        await prisma.like.delete({ where: { postId_userId: { postId, userId: uid } } });
    } else {
        await prisma.like.create({ data: { postId, userId: uid } });
    }
    revalidatePath("/sosyal-ag");
}


// lib/userActions.ts dosyasının en altı

export async function addComment(formData: FormData) {
  const userId = (await cookies()).get("user_id")?.value;
  if (!userId) return;

  const content = formData.get("content") as string;
  const postId = parseInt(formData.get("postId") as string);

  if (!content) return;

  await prisma.comment.create({
    data: {
      content,
      postId,
      userId: parseInt(userId)
    }
  });

  revalidatePath("/sosyal-ag"); // Sayfayı yenile
}
// lib/userActions.ts dosyasının altına ekle:

// --- KULLANICI PROFİL GÜNCELLEME ---
export async function updateProfile(formData: FormData) {
  const userId = (await cookies()).get("user_id")?.value;
  if (!userId) return;

  const bio = formData.get("bio") as string;
  const file = formData.get("avatar") as File;
  
  let dataToUpdate: any = { bio };

  // Eğer yeni foto seçildiyse yükle
  if (file && file.size > 0) {
     const avatarPath = await uploadFile(file);
     dataToUpdate.avatar = avatarPath;
  }

  await prisma.user.update({
    where: { id: parseInt(userId) },
    data: dataToUpdate
  });

  revalidatePath("/profil/[username]"); // Cache temizle
}

// --- ADMIN: KULLANICI SİLME ---
export async function deleteUserByAdmin(userId: number) {
  // Admin yetkisi kontrolü (Middleware zaten koruyor ama double check)
  const isAdmin = (await cookies()).get("admin_token");
  if (!isAdmin) return;

  // İlişkisel verileri silmek gerekebilir (Cascade delete ayarlı değilse)
  // Prisma şemanda "onDelete: Cascade" yoksa önce postları silmelisin.
  // Basitlik olsun diye direkt kullanıcıyı siliyoruz (Prisma genelde ilişkileri yönetir)
  
  try {
      // Önce postlarını, yorumlarını ve likelarını silmek en temizidir
      await prisma.comment.deleteMany({ where: { userId } });
      await prisma.like.deleteMany({ where: { userId } });
      await prisma.post.deleteMany({ where: { userId } });
      
      // Sonra kullanıcıyı sil
      await prisma.user.delete({ where: { id: userId } });
      
      revalidatePath("/admin/users");
  } catch (error) {
      console.error("Silme hatası:", error);
  }
}