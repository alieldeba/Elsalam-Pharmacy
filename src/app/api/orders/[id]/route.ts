import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { orderSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  const order = await prisma.order.findUnique({
    where: { id: Number(params.id) },
    include: { items: true, user: true },
  });
  return NextResponse.json(order);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json();
    const validation = orderSchema.partial().safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const updatedOrder = await prisma.order.update({
      where: { id: Number(params.id) },
      data: {
        items: validation.data.items,
        total: validation.data.total,
        status: validation.data.status,
      },
    });

    if (!updatedOrder) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(updatedOrder, { status: 200 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  await prisma.order.delete({
    where: { id: Number(params.id) },
  });
  return NextResponse.json({ message: "Order deleted" });
}
