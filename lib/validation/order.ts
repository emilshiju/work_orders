import { z } from "zod";

export const createOrderSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title too long"),
  description: z.string().min(1, "Description is required").max(1000, "Description too long"),
});



export const updateOrderSchema = z.object({
  id: z.string().min(1, "ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  priority: z.enum(["low", "med", "urgent"]),
  status: z.enum(["pending", "in-progress","completed", "cancelled"]),
  assignedTo: z.string().optional(),
});