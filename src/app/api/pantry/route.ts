import { prisma } from "@/lib/prisma";
import { getDefaultFamilyId } from "@/lib/family";

export const runtime = "nodejs";

export async function GET(): Promise<Response> {
  const familyId = await getDefaultFamilyId();
  const items = await prisma.pantryItem.findMany({
    where: { familyId },
    orderBy: [{ location: "asc" }, { category: "asc" }, { name: "asc" }],
  });
  return Response.json(items);
}

export async function POST(request: Request): Promise<Response> {
  const familyId = await getDefaultFamilyId();
  const data = (await request.json()) as {
    name?: string;
    category?: string | null;
    quantity?: number | null;
    unit?: string | null;
    location?: string | null;
    notes?: string | null;
  };
  if (!data.name || data.name.trim().length === 0) {
    return new Response(JSON.stringify({ error: "Name is required" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
  const created = await prisma.pantryItem.create({
    data: {
      familyId,
      name: data.name.trim(),
      category: data.category ?? null,
      quantity: typeof data.quantity === "number" ? data.quantity : 1,
      unit: data.unit ?? null,
      location: data.location ?? "pantry",
      notes: data.notes ?? null,
    },
  });
  return Response.json(created, { status: 201 });
}


