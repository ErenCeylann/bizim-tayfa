import { prisma } from "@/lib/prisma";

export async function getMemories() {
  const memories = await prisma.memory.findMany({ orderBy: { id: 'desc' } });
  return memories.map((m: any) => ({
    id: m.id,
    title: m.title,
    date: m.date,
    type: m.type,
    src: m.mediaUrl,
    thumb: m.thumbUrl || m.mediaUrl
  }));
}