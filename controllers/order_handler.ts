import { orderCreate } from "@/types/order_type";

import { createOrderSchema } from "@/lib/validation/order";
import { prisma } from "@/lib/prisma";



export async function createOrder(formData:FormData){


      const rawData = {
    title: formData.get("title"),
    description: formData.get("description"),
  };


  // Validate with Zod
    const validatedFields = createOrderSchema.safeParse(rawData);






}


export async function findOrderById(id:string){

    try{


         const order = await prisma.workOrder.findUnique({
              where: { id },
              include: {
                createdBy: {
                  select: { id: true, name: true, email: true }, // adjust fields as needed
                },
                assignedTo: {
                  select: { id: true, name: true, email: true }, // adjust fields as needed
                },
              },
            });
     
            return order



    }catch(error){

        return null

    }


}