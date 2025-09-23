import { prisma } from "@/lib/prisma";

export async function allUser() {
  try {
    const users = await prisma.user.findMany({});
    return users;
  } catch (error) {
    console.error("Error fetching users:", error);
    return null
  }
}
