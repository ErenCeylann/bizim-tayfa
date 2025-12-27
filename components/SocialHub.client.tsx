// components/SocialHub.tsx
"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import Link from "next/link";

type Social = {
  id: number;
  username: string;
  image?: string | null;
};

export function SocialHub({ socials }: { socials: Social[] }) {
  if (!socials || socials.length === 0) return null;

  return (
    <section className="py-20 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Bizi Takip Et
          </h2>
          <Instagram className="w-8 h-8 md:w-12 md:h-12 text-pink-500" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {socials.map((social, idx) => (
            <motion.div
              key={social.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, rotate: -2 }}
            >
              {/* 🔥 ÖNEMLİ KISIM */}
              <Link
                href={`/profil/${social.username}`}
                className="group relative block aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900 border border-white/10"
              >
                <img
                  src={social.image || "/avatar.png"}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-0 inset-x-0 p-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center mb-2">
                    <Instagram className="w-4 h-4 text-white" />
                  </div>

                  <p className="text-white font-bold text-sm">
                    @{social.username}
                  </p>

                  <div className="flex items-center gap-1 text-xs text-slate-300 mt-1 opacity-0 group-hover:opacity-100">
                    Profile Git <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
