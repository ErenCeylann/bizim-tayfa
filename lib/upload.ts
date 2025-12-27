// lib/upload.ts
import { v2 as cloudinary } from 'cloudinary';

// Cloudinary Ayarları (Bunları Adım 4'te Vercel'e gireceğiz)
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadFile(file: File | null): Promise<string> {
  if (!file || file.size === 0) return "";

  // Dosyayı Buffer'a çevir
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  // Cloudinary'ye yükle
  return new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      {
        folder: "bizim-tayfa", // Cloudinary'de klasör adı
        resource_type: "auto", // Hem video hem resim için otomatik
      },
      (error, result) => {
        if (error) {
          console.error("Yükleme hatası:", error);
          reject(error);
          return;
        }
        resolve(result?.secure_url || "");
      }
    ).end(buffer);
  });
}