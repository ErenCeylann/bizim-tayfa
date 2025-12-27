"use client";

import { loginUser } from "@/lib/userActions";
import { useState } from "react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-xl border border-white/10 space-y-6">
        <h1 className="text-3xl font-bold text-white text-center">Giriş Yap</h1>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <form
          action={async (formData: FormData) => {
            setLoading(true);
            setError(null);
            try {
              await loginUser(formData);
            } catch (e: any) {
              setError(e.message || "Kullanıcı adı veya şifre hatalı.");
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-lg font-bold transition-colors"
          >
            {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
          </button>
        </form>
      </div>
    </main>
  );
}
