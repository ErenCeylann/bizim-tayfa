import NigdeMapClient from "@/components/NigdeMapClient";

export default function HaritaPage() {
  return (
    <main className="min-h-screen bg-black pt-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-6">
          Harita
        </h1>

        <NigdeMapClient />
      </div>
    </main>
  );
}
