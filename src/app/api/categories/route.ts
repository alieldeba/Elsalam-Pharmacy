import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { categorySchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

// GET all categories
export async function GET() {
  const categories = await prisma.category.findMany({
    include: { products: true },
  });
  return NextResponse.json(categories);
}

// CREATE a category
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = categorySchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const newCategory = await prisma.category.create({
      data: validation.data,
    });

    return NextResponse.json(newCategory, { status: 201 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
