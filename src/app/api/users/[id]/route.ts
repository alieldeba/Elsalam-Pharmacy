import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { userSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

// GET single user
export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  const user = await prisma.user.findUnique({
    where: { id: Number(params.id) },
  });
  return NextResponse.json(user);
}

// UPDATE user
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json();
    const validation = userSchema.partial().safeParse(body);

    if (!validation.success) {
      return NextResponse.json(validation.error, { status: 400 });
    }

    const updatedUser = await prisma.user.update({
      where: { id: Number(params.id) },
      data: validation.data,
    });

    if (!updatedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

// DELETE user
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  await prisma.user.delete({
    where: { id: Number(params.id) },
  });
  return NextResponse.json({ message: "User deleted" });
}
