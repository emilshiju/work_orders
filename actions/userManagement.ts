"use server";
import { allUser } from "@/controllers/user_handler";
import { UserType } from "@/types/user_type";

export async function getAllUser() {
  try {
    const allUsers: UserType[] | null = await allUser();

    if (!allUsers) {
      return { success: false, error: "Failed to update order" };
    }

    return { success: true, data: allUsers };
  } catch (error) {
    console.log("error");
    return { success: false, error: "Failed to update order" };
  }
}
