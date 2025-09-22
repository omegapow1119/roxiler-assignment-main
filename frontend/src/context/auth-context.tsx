"use client";

import { API_URL } from "@/env";
import { useCookies } from "@/hooks/use-cookies";
import { fetcher } from "@/lib/utils";
import { useRouter } from "next/navigation";
import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";

type AuthContextType = {
  user: {
    name: string;
    email: string;
    address: string;
    role: string;
    id: number;
  } | null;
  userLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (
    name: string,
    email: string,
    password: string,
    address: string
  ) => Promise<void>;
  updatePassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = use(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return ctx;
};

export default function AuthProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [user, setUser] = useState<AuthContextType["user"] | null>(null);
  const [userLoading, setUserLoading] = useState(true);
  const cookies = useCookies();
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setUserLoading(true);
        const token = cookies.get("accessToken");

        const { data, error } = await fetcher(`${API_URL}/user`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (data) {
          setUser(data);
        } else {
          throw new Error(error);
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
        toast.error("Session expired. Please log in again.");
        setUser(null);
        cookies.remove("accessToken");
        router.replace("/auth/sign-in");
      } finally {
        setUserLoading(false);
      }
    };
    if (!user) fetchUser();
  }, []);

  const signup = useCallback(
    async (name: string, email: string, password: string, address: string) => {
      try {
        const response = await fetch(`${API_URL}/auth/sign-up`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, password, address }),
        });
        if (!response.ok) {
          throw new Error("Signup failed");
        }
        const data = await response.json();
        cookies.set("accessToken", data.accessToken, 3600, "/"); // 1 hour
        setUser(data.user);
        toast.success("Signup successful");
        router.replace("/");
      } catch (error) {
        console.error(error);
        toast.error("Signup failed");
      }
    },
    []
  );

  const login = useCallback(async (email: string, password: string) => {
    try {
      const response = await fetch(`${API_URL}/auth/sign-in`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error ?? "Login failed");
      }
      cookies.set("accessToken", data.accessToken, 3600, "/"); // 1 hour
      setUser(data.user);
      toast.success("Login successful");
      router.replace("/");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      }
    }
  }, []);

  const updatePassword = useCallback(
    async (currentPassword: string, newPassword: string) => {
      try {
        const token = cookies.get("accessToken");
        const response = await fetch(`${API_URL}/auth/update-password`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ currentPassword, newPassword }),
        });
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Failed to update password");
        }
        toast.success("Password updated successfully");
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    },
    []
  );

  const value = useMemo(
    () => ({ user, login, signup, userLoading, updatePassword }),
    [user, userLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
