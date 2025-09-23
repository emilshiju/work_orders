"use server";
import { allUser } from "@/controllers/user_handler";
import { UserType } from "@/types/user_type";

export async function getAllUser(){



    try{

        console.log('12345')


        const allUsers:UserType[]|null=await allUser()

        console.log("got resss",allUsers)

        if(!allUsers){
            return { success: false, error: "Failed to update order" };
        }

        console.log("in here all usrssssssssssssssssssss")
        console.log(allUsers)

        return { success: true, data:allUsers };


    }catch(error){
        console.log("error")
        return { success: false, error: "Failed to update order" };
    }
}