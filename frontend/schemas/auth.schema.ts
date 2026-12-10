import { z } from "zod";
import { GENDER_OPTIONS } from "@/lib/constants";

export const signupSchema = z.object({
  name: z.string().min(3, "Name is required"),
  email: z.string().email("Invalid email"),
  contactNo: z.string().regex(/^\d{10}$/, "Phone must be 10 digits"),
  password: z
    .string()
    .min(8)
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/, "Weak password"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export const updateProfileSchema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z
    .number()
    .min(12, "Age must be grater than 12")
    .max(120, "Age should be less than 120"),

  gender: z.enum(GENDER_OPTIONS, "Please select a valid gender"),
});
