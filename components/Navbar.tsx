"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { Lock, User, Users, Home, MapPin, Radio } from "lucide-react";
import { Shuffle } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [username, setUsername] = useState<string | null>(null);

  // Scroll efekti
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 150);
    setScrolled(latest > 50);
  });

  // Kullanıcıyı öğren
  useEffect(() => {
    fetch("/api/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUsername(data.user.username);
        }
      });
  }, []);

  if (pathname.startsWith("/admin") || pathname === "/giris") return null;

  return (
    <motion.nav
      variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35 }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all border-b",
        scrolled
          ? "bg-black/80 backdrop-blur-md border-white/10 py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="text-white font-black text-xl">
          BİZİM TAYFA
        </Link>

        {/* Menü */}
        <div className="hidden md:flex gap-6 text-slate-300">
          <NavLink href="/" icon={<Home size={16} />} text="Ana Üs" />
          <NavLink href="/ekip" icon={<Users size={16} />} text="Ekip" />
          <NavLink href="/karar" icon={<Shuffle size={16} />} text="Hesap Kime Girecek" />
          <NavLink href="/harita" icon={<MapPin size={16} />} text="Harita" />
          {username && (
            <NavLink href="/sosyal-ag" icon={<User size={16} />} text="Sosyal Ağ" />
          )}
        </div>

        {/* Sağ */}
        
        {username ? (
          <Link href={`/profil/${username}`} className="px-4 py-2 rounded-full bg-white text-black font-bold">Hoşgeldin: {username}</Link>
          
        ) : (
          <Link
            href="/giris"
            className="px-4 py-2 rounded-full bg-white text-black font-bold"
          >
            Giriş
          </Link>
        )}
      </div>
    </motion.nav>
  );
}

function NavLink({ href, icon, text }: any) {
  return (
    <Link href={href} className="flex items-center gap-2 hover:text-white">
      {icon}
      {text}
    </Link>
  );
}
