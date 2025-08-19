import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { productSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  const product = await prisma.product.findUnique({
    where: { id: Number(params.id) },
    include: { category: true, drug: true },
  });
  return NextResponse.json(product);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json();
    const validation = productSchema.partial().safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const updatedProduct = await prisma.product.update({
      where: { id: Number(params.id) },
      data: validation.data,
    });

    if (!updatedProduct) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(updatedProduct, { status: 200 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  await prisma.product.delete({
    where: { id: Number(params.id) },
  });
  return NextResponse.json({ message: "Product deleted" });
}
