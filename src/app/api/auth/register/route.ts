import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { registerSchema } from "@/src/schemas";
import { handleError } from "@/lib/errorHandler";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, phone, password } = registerSchema.parse(body);

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { phone, password: hashedPassword, name },
    });

    return NextResponse.json({ message: "User registered", user });
  } catch (error) {
    const message = handleError(error);
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
