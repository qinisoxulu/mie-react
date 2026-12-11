import type { ReactNode } from "react";

export function Card({ children, className = "bg-white" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl p-4 ${className}`}>{children}</div>;
}