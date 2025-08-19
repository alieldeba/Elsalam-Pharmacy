import { z } from "zod";

/* ======================
   ENUMS
====================== */
export const RolesEnum = z.enum(["admin", "seller", "driver", "user"]);
export type RolesEnum = z.infer<typeof RolesEnum>;

export const StatusEnum = z.enum([
  "pending",
  "delivering",
  "completed",
  "canceled",
]);
export type StatusEnum = z.infer<typeof StatusEnum>;

/* ======================
   USER
====================== */
export const userSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z
    .string()
    .regex(/^01[0-9]{9}$/, "Phone must be a valid Egyptian number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  image: z.string().url("Image must be a valid URL").optional(),
  address: z.string().optional(),
  role: RolesEnum.default("user"),
});
export type UserInput = z.infer<typeof userSchema>;

/* ======================
   PRODUCT
====================== */
export const productSchema = z.object({
  description: z.string().optional(),
  price: z.number().positive("Price must be greater than 0"),
  discount: z.number().min(0).max(100).optional(),
  drugId: z.number(),
  categoryId: z.number(),
  stock: z.number().int().min(0).default(0),
  isAvailable: z.boolean().default(true),
});
export type ProductInput = z.infer<typeof productSchema>;

/* ======================
   DRUG
====================== */
export const drugSchema = z.object({
  name: z.string().min(1, "Drug name is required"),
  code: z.string(),
  image: z.string().url("Invalid image URL").optional(),
  categoryId: z.number(),
});
export type DrugInput = z.infer<typeof drugSchema>;

/* ======================
   CATEGORY
====================== */
export const categorySchema = z.object({
  name: z.string().min(2, "Category name must be at least 2 characters"),
});
export type CategoryInput = z.infer<typeof categorySchema>;

/* ======================
   CART
====================== */
export const cartSchema = z.object({
  userId: z.number().int(),
  items: z
    .object({ connect: z.array(z.object({ id: z.number().int() })) })
    .optional(), // product IDs
});
export type CartInput = z.infer<typeof cartSchema>;

/* ======================
   ORDER
====================== */
export const orderSchema = z.object({
  userId: z.number().int(),
  items: z.object({
    connect: z
      .array(z.object({ id: z.number().int() }))
      .nonempty("Order must have at least one product"),
  }),
  total: z.number().positive("Total must be greater than 0"),
  status: StatusEnum.default("pending"),
});
export type OrderInput = z.infer<typeof orderSchema>;

/* ======================
   AUTH
====================== */

export const registerSchema = z.object({
  name: z.string().min(2),
  phone: z.string().regex(/^01[0-9]{9}$/, "Invalid phone number"),
  password: z.string().min(6),
});

export const loginSchema = z.object({
  phone: z.string().regex(/^01[0-9]{9}$/, "Invalid phone number"),
  password: z.string().min(6),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
