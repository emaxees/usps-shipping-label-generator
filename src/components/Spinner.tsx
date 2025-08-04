import { HTMLAttributes } from "react";

export function Spinner({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`animate-spin rounded-full h-10 w-10 border-4 border-magenta border-t-transparent ${className}`}
      {...props}
    />
  );
}
