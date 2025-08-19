import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { categorySchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

// GET one category
export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  const category = await prisma.category.findUnique({
    where: { id: Number(params.id) },
    include: { products: true },
  });
  return NextResponse.json(category);
}

// UPDATE category
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json();
    const validation = categorySchema.partial().safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const updatedCategory = await prisma.category.update({
      where: { id: Number(params.id) },
      data: validation.data,
    });

    if (!updatedCategory) {
      return NextResponse.json(
        { message: "Category not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(updatedCategory, { status: 200 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

// DELETE category
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  await prisma.category.delete({
    where: { id: Number(params.id) },
  });
  return NextResponse.json({ message: "Category deleted" });
}
