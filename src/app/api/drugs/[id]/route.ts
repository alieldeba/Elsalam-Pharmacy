import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { drugSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  const drug = await prisma.drug.findUnique({
    where: { id: Number(params.id) },
    include: { category: true },
  });
  return NextResponse.json(drug);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json();
    const validation = drugSchema.partial().safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const updatedDrug = await prisma.drug.update({
      where: { id: Number(params.id) },
      data: validation.data,
    });

    if (!updatedDrug) {
      return NextResponse.json({ message: "Drug not found" }, { status: 404 });
    }

    return NextResponse.json(updatedDrug, { status: 200 });
  } catch (error) {
    console.log(error);
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  await prisma.drug.delete({
    where: { id: Number(params.id) },
  });
  return NextResponse.json({ message: "Drug deleted" });
}
