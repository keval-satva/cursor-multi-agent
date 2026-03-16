// Simple placeholder logger; replace with a structured logger if needed.

export interface LogContext {
  readonly [key: string]: unknown;
}

export function info(message: string, _context?: LogContext): void {
  // eslint-disable-next-line no-console
  console.log(message);
}

export function error(message: string, _context?: LogContext): void {
  // eslint-disable-next-line no-console
  console.error(message);
}

