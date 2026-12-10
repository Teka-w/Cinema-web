import { z } from "zod";

export const bookingSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .regex(/^[\p{L}\s'-]+$/u, "Use letters only."),
  phoneNumber: z.string().regex(/^\d{8}$/, "Enter exactly 8 digits, e.g. 99112233."),
});

export type BookingValues = z.infer<typeof bookingSchema>;