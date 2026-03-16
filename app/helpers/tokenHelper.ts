export interface TokenPayload {
  readonly sub: string;
}

export function createToken(_payload: TokenPayload): string {
  // Placeholder implementation, replace with real JWT logic
  return "token";
}

export function verifyToken(_token: string): TokenPayload {
  // Placeholder implementation, replace with real JWT logic
  return { sub: "subject" };
}

