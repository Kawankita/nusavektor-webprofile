import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "dark"
  | "ghost"
  | "outline-light";
export type ButtonSize = "sm" | "md" | "lg" | "square" | "icon";
export type ButtonIcon = "right" | "up-right" | "plus" | "none";

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-semibold uppercase transition-[background-color,border-color,color,box-shadow] duration-300 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white hover:bg-brand-hover shadow-[0_10px_30px_-18px_rgba(225,37,27,0.9)]",
  secondary:
    "border border-line bg-surface text-ink hover:border-line-strong hover:bg-elevated",
  dark: "bg-ink text-canvas hover:bg-ink/90",
  ghost: "text-ink hover:text-brand-ink",
  "outline-light":
    "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 rounded-full px-4 text-[10px] tracking-[0.13em]",
  md: "h-11 rounded-full px-5 text-[11px] tracking-[0.13em]",
  lg: "h-12 rounded-full px-6 text-[11px] tracking-[0.13em]",
  square: "h-12 rounded-xl px-6 text-[11px] tracking-[0.13em]",
  icon: "size-11 rounded-full",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(base, variants[variant], sizes[size], className);
}

function ButtonIcon({ icon }: { icon: ButtonIcon }) {
  if (icon === "none") return null;

  if (icon === "plus") {
    return (
      <Plus
        className="size-4 shrink-0 transition-transform duration-300 group-hover:rotate-90"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }

  if (icon === "up-right") {
    return (
      <ArrowUpRight
        className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    );
  }

  return (
    <ArrowRight
      className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
      strokeWidth={1.75}
      aria-hidden="true"
    />
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ButtonIcon;
  children: ReactNode;
};

export function Button({
  variant,
  size,
  icon = "none",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    >
      {children}
      <ButtonIcon icon={icon} />
    </button>
  );
}

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ButtonIcon;
  children: ReactNode;
  external?: boolean;
};

export function ButtonLink({
  href,
  variant,
  size,
  icon = "none",
  className,
  children,
  external = false,
  ...props
}: ButtonLinkProps) {
  const classes = buttonStyles({ variant, size, className });

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
        <ButtonIcon icon={icon} />
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
      <ButtonIcon icon={icon} />
    </Link>
  );
}
