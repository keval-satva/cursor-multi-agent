export interface AppConfig {
  apiBaseUrl: string;
}

const DEFAULT_API_BASE_URL = "http://localhost:3000/api";

export const appConfig: AppConfig = {
  apiBaseUrl:
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim().length ?? 0
      ? (process.env.NEXT_PUBLIC_API_BASE_URL as string)
      : DEFAULT_API_BASE_URL,
};

