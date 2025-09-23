"use server";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { FilterOrderParams } from "@/types/filter_type";
import { HttpStatus } from "@/types/statusCode";
import { getServerSession } from "next-auth";

export async function fetchAllOrder() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return { success: false, error: "Not authenticated" };
  }

  const isManager = session.user.role === "MANAGER";

  // Prisma query
  const orders = await prisma.workOrder.findMany({
    where: isManager ? {} : { createdById: session.user.id },
    include: {
      createdBy: true,
      assignedTo: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return { success: true, data: orders };
}

export async function filterOrder(params: FilterOrderParams) {


  try{


  const { search, status, priority, page = 1 } = params;


  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return { success: false, error: "Not authenticated" };
  }

  const pageSize = 10;

  const where = {
    AND: [
      session.user.role === "USER" ? { createdById: session.user.id } : {},
      search
        ? {
            OR: [
              { title: { contains: search } },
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

  return { success: true, data: orders, totalPages, currentPage: page };


}catch(error){

  return { success: false, error: "internal server error",status:HttpStatus.INTERNAL_SERVER_ERROR };

}
}
