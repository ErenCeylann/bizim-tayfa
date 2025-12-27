// components/CommentSection.tsx
"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { addComment } from "@/lib/userActions";

export function CommentSection({ postId, comments, currentUser }: any) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-2">
      {/* Yorum Butonu */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-sm"
      >
        <MessageCircle size={20} />
        <span>{comments.length} Yorum</span>
      </button>

      {/* Yorum Alanı (Açılır/Kapanır) */}
      {isOpen && (
        <div className="mt-4 bg-black/40 p-4 rounded-lg border border-white/5 animate-in slide-in-from-top-2">
          
          {/* Yorum Listesi */}
          <div className="space-y-3 mb-4 max-h-60 overflow-y-auto custom-scrollbar">
            {comments.length > 0 ? (
                comments.map((comment: any) => (
                <div key={comment.id} className="flex gap-2 items-start">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                        {comment.user.username[0].toUpperCase()}
                    </div>
                    <div className="bg-slate-800 rounded-r-xl rounded-bl-xl p-2 text-sm text-slate-200">
                        <span className="font-bold text-cyan-400 mr-2">{comment.user.username}</span>
                        {comment.content}
                    </div>
                </div>
                ))
            ) : (
                <p className="text-xs text-slate-600 text-center">Henüz yorum yok. İlk yorumu sen yap!</p>
            )}
          </div>

          {/* Yorum Yazma Formu */}
          <form action={async (formData) => {
              await addComment(formData);
              // Formu manuel temizlemek zor olduğu için burada state kullanmıyoruz, 
              // revalidatePath sayfayı yenileyecek zaten.
          }} className="flex gap-2">
            <input type="hidden" name="postId" value={postId} />
            <input 
                name="content" 
                placeholder="Yorum yaz..." 
                className="flex-1 bg-slate-900 border border-slate-700 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
                required
                autoComplete="off"
            />
            <button className="bg-cyan-600 p-2 rounded-full text-white hover:bg-cyan-500 transition-colors">
                <Send size={16} />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}