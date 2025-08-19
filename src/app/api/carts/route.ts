import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { cartSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

export async function GET() {
  const carts = await prisma.cart.findMany({
    include: { items: true, user: true },
  });
  return NextResponse.json(carts);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = cartSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const newCart = await prisma.cart.create({
      data: {
        userId: validation.data.userId,
        items: validation.data.items,
      },
    });

    return NextResponse.json(newCart, { status: 201 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
