import Hero from "@/components/Hero";

import { SocialHub } from "@/components/SocialHub";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const socials = await prisma.socialLink.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <main className="min-h-screen bg-black">
      <Hero />
      
      <SocialHub socials={socials} />
    </main>
  );
}
