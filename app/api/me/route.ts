// app/api/me/route.ts
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = cookies();
  const userId = (await cookieStore).get("user_id")?.value;

  if (!userId) {
    return NextResponse.json({ user: null });
  }

  const user = await prisma.user.findUnique({
    where: { id: Number(userId) },
    select: { username: true },
  });

  return NextResponse.json({ user });
}
