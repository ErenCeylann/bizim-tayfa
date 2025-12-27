// app/api/auth/route.ts
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  // ŞİFREYİ BURADAN BELİRLE
  if (body.password === "bizimtayfa2025") {
    const cookieStore = await cookies(); // 👈 KRİTİK SATIR

    cookieStore.set("admin_token", "true", {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 hafta
      sameSite: "lax",
    });

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ success: false }, { status: 401 });
}
