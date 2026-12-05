"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useLoginQuery } from "@/app/login/_queries/useLoginQuery";
import type { LoginFormValues } from "@/app/login/_types/login.types";

const initialValues: LoginFormValues = { email: "", password: "" };

export function useLogin() {
  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const { login, isPending, error } = useLoginQuery();

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await login(values);
  }

  return { values, handleChange, handleSubmit, isPending, error };
}
