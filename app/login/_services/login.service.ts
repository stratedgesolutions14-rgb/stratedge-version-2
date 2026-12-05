import type { LoginFormValues, LoginResponse } from "@/app/login/_types/login.types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function loginRequest(values: LoginFormValues): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    throw new Error("Invalid email or password");
  }

  return res.json();
}
