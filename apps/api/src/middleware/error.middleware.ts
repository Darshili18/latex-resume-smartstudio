import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app-error.js";

type ErrorResponse = {
  success: boolean;
  message: string;
  stack?: string;
};

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const isAppError = err instanceof AppError;

  const statusCode = isAppError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";

  const response: ErrorResponse = {
    success: false,
    message,
  };

  if (process.env.NODE_ENV !== "production") {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
};