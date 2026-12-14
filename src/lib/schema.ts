import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().trim().min(3, "Enter your full name").max(80),
  phone: z.string().trim().regex(/^\+?\d{8,15}$/, "Enter digits only, 8 to 15"),
  city: z.string().trim().min(2, "Enter your city").max(60),
  address: z.string().trim().min(8, "Enter street, building and floor").max(200),
});

export const orderRequestSchema = z.object({
  currency: z.enum(["EGP", "USD"]),
  customer: customerSchema,
  lines: z
    .array(
      z.object({
        productId: z.string(),
        color: z.string(),
        size: z.enum(["S", "M", "L", "XL"]),
        quantity: z.number().int().min(1).max(20),
      }),
    )
    .min(1)
    .max(30),
});
