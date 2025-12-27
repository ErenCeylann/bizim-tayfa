// app/register/page.tsx
"use client";

import { registerUser } from "@/lib/userActions";
import { useState } from "react";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-xl border border-white/10 space-y-6">
        <h1 className="text-3xl font-bold text-white text-center">Kayıt Ol</h1>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <form
          action={async (formData: FormData) => {
            setLoading(true);
            setError(null);
            try {
              await registerUser(formData);
            } catch (e: any) {
              setError(e.message || "Bir hata oluştu");
            } finally {
              setLoading(false);
            }
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-slate-400 mb-1">Kullanıcı Adı</label>
            <input
              name="username"
              type="text"
              required
              className="w-full bg-black/50 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Şifre</label>
            <input
              name="password"
              type="password"
              required
              className="w-full bg-black/50 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Avatar</label>
            <input
              type="file"
              name="avatar"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setAvatarPreview(URL.createObjectURL(file));
              }}
              className="w-full text-white"
            />
            {avatarPreview && (
              <img
                src={avatarPreview}
                alt="Avatar önizleme"
                className="w-24 h-24 rounded-full mt-2 object-cover border border-white/20"
              />
            )}
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Bio</label>
            <textarea
              name="bio"
              placeholder="Kendinizi tanıtın..."
              className="w-full bg-black/50 border border-slate-700 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              rows={3}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg font-bold transition-colors"
          >
            {loading ? "Kaydediliyor..." : "Kayıt Ol"}
          </button>
        </form>
      </div>
    </main>
  );
}
