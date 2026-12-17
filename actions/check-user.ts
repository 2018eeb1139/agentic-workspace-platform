"use server";

import prisma from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";

export const checkUser = async () => {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  const existing = await prisma.user.findUnique({
    where: {
      clerkId: clerkUser.id,
    },
  });

  if (existing) return existing;

  const email = clerkUser.emailAddresses[0]?.emailAddress;
  if (!email) return null;

  const newUser = await prisma.user.create({
    data: {
      clerkId: clerkUser.id,
      email: email,
      name:
        `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() ||
        null,
      imageUrl: clerkUser.imageUrl,
    },
  });

  return newUser;
};
