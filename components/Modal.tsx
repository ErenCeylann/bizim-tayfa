// components/Modal.tsx
"use client";
import { X, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Modal({ isOpen, onClose, item }: any) {
  if (!isOpen || !item) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <button className="absolute top-4 right-4 text-white hover:text-red-500 z-50">
            <X size={40} />
        </button>

        <motion.div 
            initial={{ scale: 0.8 }} 
            animate={{ scale: 1 }}
            className="relative max-w-7xl w-full max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()} // İçeriğe tıklayınca kapanmasın
        >
            {item.type === "video" ? (
                <video 
                    src={item.src} 
                    controls 
                    autoPlay 
                    className="max-w-full max-h-[85vh] rounded-lg shadow-[0_0_50px_rgba(255,255,255,0.2)]"
                />
            ) : (
                <img 
                    src={item.src} 
                    className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                />
            )}
            
            <div className="absolute bottom-[-50px] text-white text-center w-full">
                <h2 className="text-2xl font-bold">{item.title}</h2>
                <p className="text-slate-400">{item.date}</p>
            </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}