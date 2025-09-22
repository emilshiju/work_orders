"use server";

import { createOrderSchema } from "@/lib/validation/order";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createOrder(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return {success: false, error: "Not authenticated" };
  }

  const rawData = {
    title: formData.get("title"),
    description: formData.get("description"),
  };

  // Validate with Zod
  const validatedFields = createOrderSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: true,
      error: "Validation failed",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await prisma.workOrder.create({
      data: {
        ...validatedFields.data,
        createdById: session.user.id,
      },
    });

    revalidatePath("/orders");
    return { success: true };
  } catch (error) {
    console.error("Error creating order:", error);
    return { success: false,error: "Failed to create order" };
  }
}