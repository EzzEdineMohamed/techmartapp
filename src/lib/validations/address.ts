// validation schema of adding user address
import { z } from "zod"; 

export const addressSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name is too long"),

  details: z
    .string()
    .min(10, "Address details are too short")
    .max(200, "Address details are too long"),

  city: z
    .string()
    .min(2, "City is required")
    .max(50, "City is too long"),

  phone: z
    .string()
    .regex(
      /^01[0-2,5]{1}[0-9]{8}$/,
      "Invalid Egyptian phone number"
    ),
});

export type AddressFormData = z.infer<typeof addressSchema>;