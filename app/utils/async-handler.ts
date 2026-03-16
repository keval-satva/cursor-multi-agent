import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { BaseResponse } from "./response";

export type AsyncRouteHandler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

export function asyncHandler(handler: AsyncRouteHandler) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json(errors.array());
        return;
      }

      const result = await handler(req, res, next);
      const response: BaseResponse<unknown> = {
        data: result,
        responseStatus: 200,
      };
      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };
}

