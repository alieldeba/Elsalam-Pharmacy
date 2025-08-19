import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { cartSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  const cart = await prisma.cart.findUnique({
    where: { id: Number(params.id) },
    include: { items: true, user: true },
  });
  return NextResponse.json(cart);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json();
    const validation = cartSchema.partial().safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const updatedCart = await prisma.cart.update({
      where: { id: Number(params.id) },
      data: { items: validation.data.items },
    });

    if (!updatedCart) {
      return NextResponse.json({ message: "Cart not found" }, { status: 404 });
    }

    return NextResponse.json(updatedCart, { status: 200 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  await prisma.cart.delete({
    where: { id: Number(params.id) },
  });
  return NextResponse.json({ message: "Cart deleted" });
}
