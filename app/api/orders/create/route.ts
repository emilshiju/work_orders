import { createOrder } from "@/controllers/order_handler";
import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { orderCreate } from "@/types/order_type";

export async function POST(request:NextRequest){


    try{

        const data:FormData=await request.json()

        const session = await getServerSession(authOptions);
          if (!session?.user) {
            return {success: false, error: "Not authenticated" };
          }


        createOrder(data)




    }catch(error){
        console.log("error occured "),error
    }
}