import { z } from "zod";

export const roleSchema = z.enum(["CLIENT", "ADMIN"]);

export type Role = z.infer<typeof roleSchema>;