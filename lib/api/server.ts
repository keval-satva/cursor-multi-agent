import { appConfig } from "@/lib/config";
import type { ApiResponse } from "@/types/api";

export async function serverGet<T>(path: string): Promise<ApiResponse<T>> {
  const url = `${appConfig.apiBaseUrl}${path}`;

  const res = await fetch(url, {
    // Server-side fetch; Next can cache based on route needs
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`API request failed with status ${res.status}`);
  }

  const json = (await res.json()) as ApiResponse<T>;
  return json;
}

