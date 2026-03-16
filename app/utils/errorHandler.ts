import { NextFunction, Request, Response } from "express";
import { ApiException } from "./response";

export function notFound(_req: Request, res: Response, _next: NextFunction): void {
  res.status(404).json({
    status: 404,
    code: "NOT_FOUND",
    message: "Route not found",
  });
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function customError(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof ApiException) {
    res.status(err.status).json({
      status: err.status,
      code: err.code,
      message: err.message,
      errorDescription: err.errorDescription,
    });
    return;
  }

  res.status(500).json({
    status: 500,
    code: "INTERNAL_SERVER_ERROR",
    message: "Unexpected error",
  });
}

