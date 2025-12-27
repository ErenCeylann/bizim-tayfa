// lib/actions.ts
"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { uploadFile } from "@/lib/upload"; // Yeni yazdığımız fonksiyon
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// --- OTURUM YÖNETİMİ ---

export async function login(formData: FormData) {
  const password = formData.get("password") as string;
  
  // Veritabanından şifreyi çek, yoksa varsayılanı kullan
  let adminSetting = await prisma.settings.findUnique({ where: { key: "admin_password" } });
  
  // İlk kurulumda şifre yoksa oluştur
  if (!adminSetting) {
    adminSetting = await prisma.settings.create({ 
      data: { key: "admin_password", value: "bizimtayfa2025" } 
    });
  }

  if (password === adminSetting.value) {
    const cookieStore = await cookies();
    cookieStore.set("admin_token", "true", { httpOnly: true, path: "/", maxAge: 60 * 60 * 24 * 7 });
    return { success: true };
  }
  return { success: false };
}

export async function logout() {
  const cookiesd=await cookies();
  cookiesd.delete("admin_token");
  redirect("/login");
}

export async function updatePasswords(formData: FormData) {
  const adminPass = formData.get("admin_password") as string;
  const shamePass = formData.get("shame_password") as string;

  if(adminPass) {
    await prisma.settings.upsert({
      where: { key: "admin_password" },
      update: { value: adminPass },
      create: { key: "admin_password", value: adminPass }
    });
  }

  if(shamePass) {
    await prisma.settings.upsert({
      where: { key: "shame_password" },
      update: { value: shamePass },
      create: { key: "shame_password", value: shamePass }
    });
  }
  
  revalidatePath("/admin/settings");
}

// --- EKİP ÜYESİ (DOSYA YÜKLEMELİ) ---

export async function addMember(formData: FormData) {
  const imageFile = formData.get("image") as File;
  const imagePath = await uploadFile(imageFile); // Dosyayı kaydet

  await prisma.member.create({
    data: {
      name: formData.get("name") as string,
      role: formData.get("role") as string,
      image: imagePath, // URL yerine dosya yolu
      quote: formData.get("quote") as string,
      ulti: formData.get("ulti") as string,
      instagram: formData.get("instagram") as string,
      power: Number(formData.get("power")),
      iq: Number(formData.get("iq")),
      toxicity: Number(formData.get("toxicity")),
      luck: Number(formData.get("luck")),
    }
  });
  revalidatePath("/admin/members");
  revalidatePath("/ekip");
}

export async function deleteMember(id: number) {
  await prisma.member.delete({ where: { id } });
  revalidatePath("/admin/members");
  revalidatePath("/ekip");
}

// --- ANILAR (DOSYA YÜKLEMELİ) ---

export async function addMemory(formData: FormData) {
  const mediaFile = formData.get("mediaFile") as File;
  const thumbFile = formData.get("thumbFile") as File; // Opsiyonel

  const mediaPath = await uploadFile(mediaFile);
  const thumbPath = await uploadFile(thumbFile);

  await prisma.memory.create({
    data: {
      title: formData.get("title") as string,
      date: formData.get("date") as string,
      type: formData.get("type") as string,
      mediaUrl: mediaPath,
      thumbUrl: thumbPath || null,
    }
  });
  revalidatePath("/admin/memories");
  revalidatePath("/anilar");
}

export async function deleteMemory(id: number) {
  await prisma.memory.delete({ where: { id } });
  revalidatePath("/admin/memories");
  revalidatePath("/anilar");
}

// --- UTANÇ DUVARI (VIDEO + DOSYA) ---

export async function addShame(formData: FormData) {
  const file = formData.get("file") as File;
  const filePath = await uploadFile(file);
  const type = file.type.startsWith("video") ? "video" : "image"; // Dosya tipini otomatik algıla

  await prisma.shame.create({
    data: {
      title: formData.get("title") as string,
      date: formData.get("date") as string,
      imageUrl: filePath, // Hem video hem resim yolu buraya
      type: type, 
      severity: Number(formData.get("severity")),
    }
  });
  revalidatePath("/admin/shame");
  revalidatePath("/utanc-duvari");
}

export async function deleteShame(id: number) {
  await prisma.shame.delete({ where: { id } });
  revalidatePath("/admin/shame");
  revalidatePath("/utanc-duvari");
}

// lib/actions.ts içine ekle

// --- ADMIN SOSYAL MEDYA ---
export async function addSocialLink(formData: FormData) {
  const imageFile = formData.get("image") as File;
  const imagePath = await uploadFile(imageFile);
  
  await prisma.socialLink.create({
    data: {
        platform: formData.get("platform") as string,
        username: formData.get("username") as string,
        url: formData.get("url") as string,
        image: imagePath
    }
  });
  revalidatePath("/"); // Anasayfayı yenile
  revalidatePath("/admin/socials");
}

export async function deleteSocialLink(id: number) {
    await prisma.socialLink.delete({ where: { id } });
    revalidatePath("/admin/socials");
    revalidatePath("/");
}
export async function registerUser(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string; // İdeal: hashlenmeli
  const bio = formData.get("bio") as string;

  const avatarFile = formData.get("avatar") as File | null;
  let avatarUrl: string | null = null;

  if (avatarFile && avatarFile.size > 0) {
    avatarUrl = await uploadFile(avatarFile);
  }

  try {
    await prisma.user.create({
      data: { username, password, bio, avatar: avatarUrl },
    });
  } catch (e: any) {
    throw new Error("Kullanıcı adı zaten alınmış.");
  }

  redirect("/giris"); // Kayıt sonrası yönlendirme
}
export async function loginUser(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || user.password !== password) {
    throw new Error("Kullanıcı adı veya şifre hatalı.");
  }

  // Cookie set et
  const cookieStore = cookies();
  (await cookieStore).set("user_id", user.id.toString(), {
    httpOnly: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 1 hafta
  });

  redirect("/sosyal-ag"); // Başarılı giriş sonrası yönlendirme
}
// Update işlemleri için ayrı bir fonksiyon gerekir ama şimdilik "Sil/Yenisini Ekle" mantığıyla gidelim,
// çünkü form güncelleme state yönetimi gerektirir ve kod çok uzar.