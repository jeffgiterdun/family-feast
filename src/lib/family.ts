import { prisma } from "./prisma";

export async function getDefaultFamilyId(): Promise<string> {
  const existing = await prisma.family.findFirst();
  if (existing) return existing.id;
  const created = await prisma.family.create({ data: { name: "Demo Family" } });
  return created.id;
}


