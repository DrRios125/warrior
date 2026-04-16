import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "subtle";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
};

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-sm",
};

const variantClasses = {
  primary:
    "border-accent bg-accent text-background hover:border-[#c6a960] hover:bg-[#c6a960]",
  secondary:
    "border-white/14 bg-white/4 text-foreground hover:border-accent hover:bg-panel-strong hover:text-foreground",
  ghost: "border-transparent bg-transparent text-foreground hover:bg-white/5 hover:text-accent",
  subtle: "border-white/10 bg-panel text-foreground hover:border-accent hover:text-accent",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-md border font-semibold",
    sizeClasses[size],
    variantClasses[variant],
    className,
  );

  if (
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    href.startsWith("http://") ||
    href.startsWith("https://")
  ) {
    return (
      <a className={classes} href={href} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
