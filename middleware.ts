// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Gidilmek istenen yol "/admin" ile başlıyorsa...
  if (request.nextUrl.pathname.startsWith("/admin")) {
    
    // Çerezlerde "admin_token" var mı diye bak
    const hasToken = request.cookies.get("admin_token");

    // Token yoksa LOGIN sayfasına postala
    if (!hasToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

// Hangi sayfalarda çalışacağını belirtiyoruz
export const config = {
  matcher: "/admin/:path*",
};