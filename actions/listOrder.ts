"use server";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { FilterOrderParams } from "@/types/filter_type";
import { getServerSession } from "next-auth";


export async function fetchAllOrder(){

  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return { success: false, error: "Not authenticated" };
  }

  const isManager = session.user.role === "MANAGER";

  // Prisma query
  const orders = await prisma.workOrder.findMany({
    where: isManager
      ? {} // manager gets all orders
      : { createdById: session.user.id }, // user gets only their own orders
    include: {
      createdBy: true,   // fetch creator info
      assignedTo: true,  // fetch assignee info
    },
    orderBy: {
      createdAt: "desc", // newest first
    },
  });

  console.log(" i got all orderssss",orders)

  return { success: true, data:orders };



}



export async function filterOrder(params:FilterOrderParams) {

    const { search , status , priority , page =1} = params;

  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return { success: false, error: "Not authenticated" };
  }

  console.log("got searchParams:");

  const pageSize = 10;



  console.log("got all the search values")
  console.log(search)

  const where: any = {
    AND: [
      session.user.role === "USER" ? { createdById: session.user.id } : {},
      search
        ? {
            OR: [
              { title: { contains: search, } },
              { description: { contains: search } },
            ],
          }
        : {},
      status ? { status: status } : {},
      priority ? { priority: priority } : {},
    ],
  };

  const orders = await prisma.workOrder.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { createdBy: true, assignedTo: true },
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  const totalOrders = await prisma.workOrder.count({ where });
  const totalPages = Math.ceil(totalOrders / pageSize);

  console.log("i got list of full orderrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr")
  console.log(orders)

  return  {success:true,data:orders, totalPages, currentPage: page}
}
