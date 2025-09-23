"use server";
import { allUser } from "@/controllers/user_handler";
import { HttpStatus } from "@/types/statusCode";
import { UserType } from "@/types/user_type";

export async function getAllUser() {
  try {
    const allUsers: UserType[] | null = await allUser();

    if (!allUsers) {
      return { success: false, error: "Failed to update order",status:HttpStatus.INTERNAL_SERVER_ERROR };
    }

    return { success: true, data: allUsers };
  } catch (error) {
    console.log("error");
    return { success: false, error: "Failed to update order" ,status:HttpStatus.INTERNAL_SERVER_ERROR};
  }
}
