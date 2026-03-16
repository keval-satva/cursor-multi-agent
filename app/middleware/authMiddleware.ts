import { NextFunction, Response } from "express";
import { RequestExtended } from "../interfaces/global";

export function isAuthenticated(req: RequestExtended, res: Response, next: NextFunction): void {
  if (!req.userId) {
    res.status(401).end();
    return;
  }

  next();
}

