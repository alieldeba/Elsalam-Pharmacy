import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { productSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const products = await prisma.product.findMany({
    include: { category: true, drug: true },
  });
  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();

    console.log(user);

    const body = await req.json();
    const validation = productSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const newProduct = await prisma.product.create({
      data: {
        description: validation.data.description,
        price: validation.data.price,
        stock: validation.data.stock,
        isAvailable: validation.data.isAvailable,
        category: {
          connect: {
            id: validation.data.categoryId,
          },
        },
        drug: {
          connect: {
            id: validation.data.drugId,
          },
        },
      },
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
