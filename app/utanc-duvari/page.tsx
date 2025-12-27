// app/utanc-duvari/page.tsx
import { prisma } from "@/lib/prisma";
import ShameWallClient from "@/components/ShameWallClient"; // Import ettik

export const dynamic = "force-dynamic";

export default async function ShameWallPage() {
  // Veritabanından verileri çek
  const shames = await prisma.shame.findMany({
    orderBy: { id: 'desc' }
  });

  // Client bileşenine gönder
  return <ShameWallClient data={shames} />;
}