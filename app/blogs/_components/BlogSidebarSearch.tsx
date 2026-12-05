"use client";

import { Search } from "lucide-react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";

export type BlogSidebarSearchProps = {
  className?: string;
  id?: string;
};

export function BlogSidebarSearch({ className, id = "blog-sidebar-search" }: BlogSidebarSearchProps) {
  const router = useRouter();

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const raw = String(formData.get("q") ?? "").trim();

    const params = new URLSearchParams();
    if (raw) params.set("q", raw);
    const qs = params.toString();
    router.push(qs ? `/blogs?${qs}` : "/blogs");
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className={cn(
        "rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-white to-zinc-50 p-4 shadow-[0_10px_40px_rgba(15,23,42,0.06)]",
        className,
      )}
    >
      <label htmlFor={id} className="sr-only">
        Search blog posts
      </label>
      <div className="relative flex items-center gap-2">
        <span className="pointer-events-none absolute left-3.5 flex text-zinc-400" aria-hidden="true">
          <Search className="size-[18px] shrink-0" strokeWidth={2} />
        </span>
        <input
          id={id}
          name="q"
          type="search"
          placeholder="Search articles..."
          enterKeyHint="search"
          autoComplete="off"
          className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-3 text-[15px] text-zinc-900 shadow-inner shadow-zinc-900/5 outline-none ring-[var(--secondary-color)] transition placeholder:text-zinc-400 focus:border-transparent focus:ring-2"
          style={{ fontFamily: "var(--secondary-font), sans-serif" }}
        />
      </div>
      <button
        type="submit"
        className="mt-3 w-full rounded-xl bg-gradient-to-r from-[var(--primary)] to-[var(--tertiary-color)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(232,79,120,0.25)] transition hover:-translate-y-0.5 hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--secondary-color)]"
      >
        Search blogs
      </button>
    </form>
  );
}
