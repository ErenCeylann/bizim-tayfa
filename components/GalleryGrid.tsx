"use client";
import { useState } from "react";
import { Modal } from "./Modal";
import { GalleryItem } from "./GalleryItem"; // Eski bileşenin

export function GalleryGrid({ initialMemories }: any) {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {initialMemories.map((item: any, index: number) => (
          <div key={index} onClick={() => setSelectedItem(item)}>
             <GalleryItem item={item} index={index} />
          </div>
        ))}
      </div>
      
      <Modal 
        isOpen={!!selectedItem} 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </>
  );
}