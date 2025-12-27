"use client";

import dynamic from "next/dynamic";

const NigdeMap = dynamic(() => import("./NigdeMap"), {
  ssr: false,
});

export default function NigdeMapClient() {
  return (
    <div className="w-full h-[600px]">
      <NigdeMap />
    </div>
  );
}
