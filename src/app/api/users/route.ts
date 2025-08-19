import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { userSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

// GET all users
export async function GET() {
  const users = await prisma.user.findMany();
  return NextResponse.json(users);
}

// CREATE a user
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { password, ...rest } = userSchema.parse(body);

    const hashedPassword = await hash(password, 10);
    const newUser = await prisma.user.create({
      data: {
        ...rest,
        password: hashedPassword,
      },
    });
    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
