import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { orderSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

export async function GET() {
  const orders = await prisma.order.findMany({
    include: { items: true, user: true },
  });
  return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = orderSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const newOrder = await prisma.order.create({
      data: {
        userId: validation.data.userId,
        items: validation.data.items,
        total: validation.data.total,
        status: validation.data.status,
      },
    });

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
