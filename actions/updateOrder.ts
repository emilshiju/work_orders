// actions/updateOrder.ts
"use server";

import { updateOrderSchema } from "@/lib/validation/order";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { HttpStatus } from "@/types/statusCode";

export async function updateOrder(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return {
      success: false,
      error: "Not authenticated",
      status: HttpStatus.UNAUTHORIZED,
    };
  }

  const rawData = {
    id: formData.get("id"),
    title: formData.get("title"),
    description: formData.get("description"),
    priority: formData.get("priority"),
    status: formData.get("status"),
    assignedTo: formData.get("assignedTo") ||null
  };

  // Validate with Zod
  

  const validatedFields = updateOrderSchema.safeParse(rawData);

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Validation failed",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
      status: HttpStatus.OK,
    };
  }

  console.log("data11111")
  console.log(validatedFields.data)

  try {
    await prisma.workOrder.update({
      where: { id: validatedFields.data.id },
      data: {
        title: validatedFields.data.title,
        description: validatedFields.data.description,
        priority: validatedFields.data.priority,
        status: validatedFields.data.status,
        assignedToId: validatedFields.data.assignedTo || null,
        updatedAt: new Date(),
      },
    });

    return { success: true, status: HttpStatus.OK };
  } catch (error) {
    console.error("Error updating order:", error);
    return {
      success: false,
      error: "Failed to update order",
      status: HttpStatus.INTERNAL_SERVER_ERROR,
    };
  }
}
