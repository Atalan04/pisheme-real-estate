import type { ReactNode } from "react";

type BadgeVariant = "featured" | "sale" | "new";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
}


const variantStyles: Record<BadgeVariant, string> = {
  featured: "bg-amber-100 text-amber-800",
  sale: "bg-emerald-100 text-emerald-800",
  new: "bg-blue-100 text-blue-800",
};

function Badge({ children, variant = "sale" }: BadgeProps) {
  return (

    <span
      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full uppercase ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}

export default Badge;
