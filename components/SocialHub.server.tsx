import { prisma } from "@/lib/prisma";
import { SocialHub } from "./SocialHub";

export default async function SocialHubServer() {
  const socials = await prisma.socialLink.findMany({
    orderBy: { id: "asc" },
  });

  return <SocialHub socials={socials} />;
}
