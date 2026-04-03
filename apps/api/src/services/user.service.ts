import bcrypt from "bcrypt";
import { prisma } from "../config/prisma.js";
import { CreateUserInput, SafeUser } from "../types/user.types.js";
import { AppError } from "../utils/app-error.js";

const toSafeUser = (user: {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}): SafeUser => {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export const createUserService = async (
  payload: CreateUserInput
): Promise<SafeUser> => {
  const normalizedEmail = payload.email.toLowerCase().trim();

  const existingUser = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (existingUser) {
    throw new AppError("User with this email already exists", 409);
  }

  const passwordHash = await bcrypt.hash(payload.password, 10);

  const user = await prisma.user.create({
    data: {
      name: payload.name.trim(),
      email: normalizedEmail,
      passwordHash,
    },
  });

  return toSafeUser(user);
};

export const getAllUsersService = async (): Promise<SafeUser[]> => {
  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return users.map(toSafeUser);
};