
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
};

const variants = {
  primary:
    "bg-forest-900 text-white hover:bg-emerald-700 shadow-soft",

  secondary:
    "bg-mint-100 text-forest-900 hover:bg-mint-200",

  outline:
    "border border-emerald-700 text-emerald-700 hover:bg-mint-50",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-full font-semibold
        transition-all duration-300 ease-out
        hover:-translate-y-0.5
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-emerald-600
        disabled:pointer-events-none
        disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
