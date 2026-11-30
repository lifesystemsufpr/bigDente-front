import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils";

export type TypographyColor =
  | "default"
  | "primary"
  | "secondary"
  | "muted"
  | "accent";

const typographyVariants = cva("antialiased", {
  variants: {
    variant: {
      display:
        "text-5xl font-extrabold leading-[1.05] tracking-tighter text-balance sm:text-6xl lg:text-7xl",
      h1: "text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl",
      h2: "text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl",
      h3: "text-2xl font-semibold leading-snug tracking-tight text-balance sm:text-3xl",
      h4: "text-xl font-semibold leading-snug tracking-tight sm:text-2xl",
      lead: "text-lg leading-relaxed text-pretty sm:text-xl",
      body: "text-base leading-7 text-pretty",
      small: "text-sm leading-6",
      caption: "text-xs leading-5 tracking-wide",
      overline: "text-xs font-semibold uppercase leading-4 tracking-widest",
    },
    color: {
      default: "text-foreground",
      primary: "text-primary",
      secondary: "text-secondary-foreground",
      muted: "text-muted-foreground",
      accent: "text-accent-foreground",
    },
  },
  compoundVariants: [
    // Variantes de apoio ficam suaves por padrão, mas respeitam a prop `color`
    { variant: ["lead", "small", "caption"], color: "default", className: "text-muted-foreground" },
    { variant: "overline", color: "default", className: "text-primary" },
  ],
  defaultVariants: {
    variant: "body",
    color: "default",
  },
});

const defaultElements: Record<
  NonNullable<VariantProps<typeof typographyVariants>["variant"]>,
  React.ElementType
> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  lead: "p",
  body: "p",
  small: "p",
  caption: "span",
  overline: "span",
};

interface TypographyProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "color">,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType;
  color?: TypographyColor;
}

export function Typography({
  as,
  variant = "body",
  color,
  className,
  ...props
}: TypographyProps) {
  const Component = as ?? defaultElements[variant ?? "body"];

  return (
    <Component
      className={cn(typographyVariants({ variant, color }), className)}
      {...props}
    />
  );
}