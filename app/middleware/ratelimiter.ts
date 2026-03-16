import { NextFunction, Request, Response } from "express";

export function rateLimiter(_req: Request, _res: Response, next: NextFunction): void {
  // Placeholder rate limiter, replace with real implementation
  next();
}

