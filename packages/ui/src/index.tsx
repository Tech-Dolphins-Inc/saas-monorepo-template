import type { ReactNode } from "react";

export function Button({ children }: { children: ReactNode }) {
  return (
    <button className="rounded-full bg-cyan-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200">
      {children}
    </button>
  );
}
