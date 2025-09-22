import { API_URL } from "@/env";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function fetcher(
  input: RequestInfo,
  init?: RequestInit
): Promise<{ data?: any; error?: string }> {
  const res = await fetch(input, {
    ...init,
    credentials: "include",
  });

  if (res.ok) {
    const data = await res.json();
    return { data };
  } else if (res.status === 401) {
    const res2 = await fetch(`${API_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    const data = await res2.json();

    console.log(data);

    if (res2.ok) {
      document.cookie = `accessToken=${data.accessToken}; path=/; max-age=3600`; // 1 hour
      return fetcher(input, {
        ...init,
        headers: {
          ...init?.headers,
          Authorization: `Bearer ${data.accessToken}`,
        },
      });
    } else {
      return { error: "Unauthorized" };
    }
  } else {
    console.log(await res.text());
    const errorData = await res.json();
    return { error: errorData.error || "An error occurred" };
  }
}
