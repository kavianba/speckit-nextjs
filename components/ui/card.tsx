import type { ElementType, HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  as?: ElementType;
}

export function Card({ className = "", as: Component = "div", ...props }: CardProps) {
  return <Component className={`rounded-3xl p-5 shadow-sm ${className}`} {...props} />;
}
