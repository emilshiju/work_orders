"use server";

import { createOrderSchema } from "@/lib/validation/order";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { HttpStatus } from "@/types/statusCode";


export async function createOrder(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return {success: false, error: "Not authenticated",status:HttpStatus.UNAUTHORIZED };
  }

  const rawData = {
    title: formData.get("title"),
    description: formData.get("description"),
  };

  // Validate with Zod
  const validatedFields = createOrderSchema.safeParse(rawData);
 console.log("i got errorrrrrrrrrrr")
 console.log(validatedFields)
  if (!validatedFields.success) {
    return {
      success: true,
      error: "Validation failed",
      fieldErrors: validatedFields.error.flatten().fieldErrors,
      status:HttpStatus.OK
    };
  }

  try {
    await prisma.workOrder.create({
      data: {
        ...validatedFields.data,
        createdById: session.user.id,
      },
    });

    
    return { success: true };
  } catch (error) {
    console.error("Error creating order:", error);
    return { success: false,error: "Failed to create order",status:HttpStatus.INTERNAL_SERVER_ERROR };
  }
}