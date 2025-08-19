import { ZodError } from "zod";

export function handleError(error: any): { message: string } {
  // ✅ Zod validation error
  if (error?.name === "ZodError" || error instanceof ZodError) {
    const zodError = error as ZodError;
    const msg = zodError.errors.map((err) => err.message).join(", ");
    return { message: msg };
  }

  // ✅ Prisma unique constraint error
  if (error?.code === "P2002") {
    const target = (error?.meta?.target as string[])?.join(", ") || "field";
    return { message: `${target} is duplicated` };
  }

  // ✅ Prisma foreign key constraint error
  if (error?.code === "P2003") {
    return { message: "Invalid reference: related record does not exist." };
  }

  // ✅ Prisma record not found
  if (error?.code === "P2025") {
    return { message: "The requested record was not found." };
  }

  // ✅ Prisma validation error (bad data types)
  if (error?.name === "PrismaClientValidationError") {
    return { message: "Invalid data provided for database operation." };
  }

  // ✅ fallback
  return { message: "Unexpected server error." };
}
