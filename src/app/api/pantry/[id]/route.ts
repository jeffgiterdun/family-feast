import { prisma } from "@/lib/prisma";
import type { Prisma } from "@/generated/prisma";

export const runtime = "nodejs";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  const { id } = await params;
  const data = (await request.json()) as {
    name?: string;
    category?: string | null;
    quantity?: number | null;
    unit?: string | null;
    location?: string | null;
    notes?: string | null;
  };
  const updateData: Prisma.PantryItemUpdateInput = {};
  if (data.name !== undefined) updateData.name = data.name;
  if (data.category !== undefined) updateData.category = data.category;
  if (data.quantity !== undefined) updateData.quantity = data.quantity ?? 0;
  if (data.unit !== undefined) updateData.unit = data.unit;
  if (data.location !== undefined && data.location !== null) {
    updateData.location = data.location;
  }
  if (data.notes !== undefined) updateData.notes = data.notes;

  const updated = await prisma.pantryItem.update({
    where: { id },
    data: updateData,
  });
  return Response.json(updated);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
): Promise<Response> {
  const { id } = await params;
  await prisma.pantryItem.delete({ where: { id } });
  return new Response(null, { status: 204 });
}


