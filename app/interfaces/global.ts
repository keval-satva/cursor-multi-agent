import { Request } from "express";

export interface RequestExtended extends Request {
  userId?: string;
  companyId?: string;
}

