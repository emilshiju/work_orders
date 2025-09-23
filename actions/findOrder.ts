"use server";

import { findOrderById } from "@/controllers/order_handler";
import { OrderType } from "@/types/order_type";

export async function getOrderById(id: string) {
  try {
    const order:OrderType | null = await findOrderById(id);

    if (!order) {
      return { success: false, error: "Internal server error" };
    }
    console.log(order)

    return { success: true, data: order };
  } catch (error) {
    console.error("Error fetching order:", error);
    return { success: false, error: "Internal server error" };
  }
}


