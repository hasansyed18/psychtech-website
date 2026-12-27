
import type { HTMLAttributes, ReactNode } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  size?: "default" | "wide" | "narrow";
};

const containerSizes = {
  default: "max-w-[1440px]",
  wide: "max-w-[1600px]",
  narrow: "max-w-4xl",
};

export function Container({
  children,
  size = "default",
  className = "",
  ...props
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full min-w-0 px-5 sm:px-8 lg:px-12 ${containerSizes[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
