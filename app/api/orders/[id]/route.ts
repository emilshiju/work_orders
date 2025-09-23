import { findOrderById } from "@/controllers/order_handler";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  // Await the params before using them
  const { id } = await context.params;

  try {
   
    const order=await findOrderById(id)

    console.log("i got orderrrrrrrrrrrrrr")
    console.log(order)

    if (!order) {
      return NextResponse.json({ success:false,error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({success:true,data:order});
  } catch (error) {
    console.error("Error fetching order:", error);
    return NextResponse.json({success:false, error: "Internal server error" }, { status: 500 });
  }
}
