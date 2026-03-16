export interface BaseResponse<T> {
  data: T;
  responseStatus: 200;
}

export enum ErrorCodes {
  UNAUTHORIZED = "UNAUTHORIZED",
  FORBIDDEN = "FORBIDDEN",
  NOT_FOUND = "NOT_FOUND",
  INTERNAL_SERVER_ERROR = "INTERNAL_SERVER_ERROR",
}

export interface ApiExceptionParams {
  status: number;
  code: ErrorCodes | string;
  message: string;
  errorDescription?: string;
}

export class ApiException extends Error {
  public readonly status: number;

  public readonly code: string;

  public readonly errorDescription?: string;

  constructor(params: ApiExceptionParams) {
    super(params.message);
    this.status = params.status;
    this.code = params.code;
    this.errorDescription = params.errorDescription;
  }
}

