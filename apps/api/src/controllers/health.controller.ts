import { Request, Response } from "express";
import { apiResponse } from "../utils/api-response.js";
import { prisma } from "../config/prisma.js";

export const getHealth = async (_req: Request, res: Response) => {
  await prisma.$queryRaw`SELECT 1`;

  return res.status(200).json(
    apiResponse("API and database are connected successfully", {
      service: "latex-resume-studio-api",
      version: "v1",
      database: "connected",
    })
  );
};