"use client";

import { useState } from "react";
import { updateProfile } from "@/lib/userActions";
import { Settings, X, Save, Camera } from "lucide-react";

export function EditProfileModal({ user }: { user: any }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="px-4 py-1.5 bg-slate-800 text-white rounded-lg text-sm font-bold border border-white/10 hover:bg-slate-700 flex items-center gap-2"
      >
        <Settings size={14} /> Profili Düzenle
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-white/10 w-full max-w-md rounded-2xl p-6 shadow-2xl relative">
        
        <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X size={24} />
        </button>

        <h2 className="text-xl font-bold text-white mb-6">Profili Düzenle</h2>

        <form action={async (formData) => {
            await updateProfile(formData);
            setIsOpen(false);
        }} className="space-y-4">
            
            {/* Avatar Yükleme */}
            <div className="flex flex-col items-center gap-4 mb-6">
                <div className="w-24 h-24 rounded-full bg-black border border-white/20 overflow-hidden relative group">
                    {user.avatar ? (
                        <img src={user.avatar} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-white bg-gradient-to-tr from-cyan-600 to-blue-600">
                             {user.username[0].toUpperCase()}
                        </div>
                    )}
                    {/* Hover ile ikon çıksın */}
                    <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center">
                        <Camera className="text-white" />
                    </div>
                </div>
                
                <label className="cursor-pointer bg-slate-800 px-4 py-2 rounded-full text-xs text-white hover:bg-slate-700 border border-white/10">
                    Fotoğrafı Değiştir
                    <input type="file" name="avatar" className="hidden" accept="image/*" />
                </label>
            </div>

            {/* Bio Input */}
            <div>
                <label className="text-xs text-slate-400 mb-1 block">Biyografi</label>
                <textarea 
                    name="bio" 
                    defaultValue={user.bio || ""}
                    className="w-full bg-black/50 border border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-500 text-sm"
                    rows={4}
                    placeholder="Kendinden bahset..."
                />
            </div>

            <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2">
                <Save size={18} /> Değişiklikleri Kaydet
            </button>
        </form>
      </div>
    </div>
  );
}