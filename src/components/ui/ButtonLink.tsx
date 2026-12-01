import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
  className?: string;
};

const styles = {
  solid: "bg-fg text-bg hover:bg-accent hover:text-white",
  outline: "border border-line-strong text-fg hover:border-fg",
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
  external = false,
  className = "",
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium transition-colors duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
