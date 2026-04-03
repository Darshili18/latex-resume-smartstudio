import { Request, Response } from "express";
import { apiResponse } from "../utils/api-response.js";
import {
  createUserService,
  getAllUsersService,
} from "../services/user.service.js";
import { createUserSchema } from "../utils/user.validation.js";
import { asyncHandler } from "../utils/async-handler.js";

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const validatedData = createUserSchema.parse(req.body);

  const user = await createUserService(validatedData);

  return res.status(201).json(apiResponse("User created successfully", user));
});

export const getAllUsers = asyncHandler(
  async (_req: Request, res: Response) => {
    const users = await getAllUsersService();

    return res
      .status(200)
      .json(apiResponse("Users fetched successfully", users));
  }
);