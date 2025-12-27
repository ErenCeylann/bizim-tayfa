// components/SocialHub.tsx
"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";

type Social = {
  id: number;
  platform: string;
  username: string;
  url: string;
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
          <Instagram className="w-10 h-10 text-pink-500" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {socials.map((social, idx) => (
            <motion.a
              key={social.id}
              href={social.url}
              target="_blank"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, rotate: -2 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-900 border border-white/10"
            >
              {social.image && (
                <img
                  src={social.image}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              <div className="absolute bottom-0 p-4">
                <p className="text-white font-bold text-sm">
                  @{social.username}
                </p>
                <span className="flex items-center gap-1 text-xs text-slate-300">
                  Profile Git <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
