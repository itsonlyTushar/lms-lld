import React from "react";

const VARIANTS = {
  primary: "bg-primary text-white font-semibold hover:opacity-90 shadow-sm",
  outline: "border border-gray-200 text-body hover:bg-background font-medium",
  ghost: ""
};

const SIZES = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  none: ""
};

export function Button({
  variant = "primary",
  size,
  type = "button",
  className = "",
  children,
  ...props
}) {
  const resolvedSize = size ?? (variant === "ghost" ? "none" : "md");

  const classes = [
    "inline-flex items-center justify-center transition disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed",
    VARIANTS[variant] ?? VARIANTS.primary,
    SIZES[resolvedSize] ?? SIZES.md,
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
