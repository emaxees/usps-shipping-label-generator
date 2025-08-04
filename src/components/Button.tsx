import { ButtonHTMLAttributes, forwardRef } from "react";

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(function Button(
  { className = "", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={`primary-btn ${className}`}
      {...props}
    />
  );
});
