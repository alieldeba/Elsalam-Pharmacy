import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { drugSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const drugs = await prisma.drug.findMany({ include: { category: true } });
  return NextResponse.json(drugs);
}

export async function POST(req: NextRequest) {
  try {
    const { name, code, image, categoryId } = drugSchema.parse(
      await req.json(),
    );

    const newDrug = await prisma.drug.create({
      data: {
        name,
        code: code,
        image,
        category: { connect: { id: Number(categoryId) } },
      },
    });
    return NextResponse.json(newDrug, { status: 201 });
  } catch (error) {
    console.log(error);
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
