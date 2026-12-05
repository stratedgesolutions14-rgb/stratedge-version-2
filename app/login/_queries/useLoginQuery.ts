"use client";

import { useState } from "react";
import { loginRequest } from "@/app/login/_services/login.service";
import type { LoginFormValues, LoginResponse } from "@/app/login/_types/login.types";

// Replace with TanStack Query's useMutation once a data-fetching library is chosen.
export function useLoginQuery() {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function login(values: LoginFormValues): Promise<LoginResponse | null> {
    setIsPending(true);
    setError(null);
    try {
      return await loginRequest(values);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
      return null;
    } finally {
      setIsPending(false);
    }
  }

  return { login, isPending, error };
}
