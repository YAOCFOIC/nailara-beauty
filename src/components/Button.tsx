import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export type ButtonVariant = "primary" | "outline" | "light" | "gold";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  icon?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
};

export function buttonClass(variant: ButtonVariant = "primary", className?: string) {
  const variants: Record<ButtonVariant, string> = {
    primary: "btn-primary",
    outline: "btn-outline",
    light: "btn-light",
    gold: "btn-gold",
  };

  return cn("btn", variants[variant], className);
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external = false,
  icon = true,
  ariaLabel,
  onClick,
}: ButtonLinkProps) {
  const externalProps = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a
      href={href}
      className={buttonClass(variant, className)}
      aria-label={ariaLabel}
      onClick={onClick}
      {...externalProps}
    >
      <span>{children}</span>
      {icon ? <ArrowUpRight className="btn-icon h-3.5 w-3.5" strokeWidth={1.5} /> : null}
    </a>
  );
}
