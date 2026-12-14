import React from "react";

export function Input({
  label,
  icon: Icon,
  variant = "default",
  className = "",
  ...props
}) {
  const variantClass =
    variant === "surface"
      ? "bg-surface rounded-lg py-2"
      : "bg-background rounded-xl py-2.5";

  const paddingClass = Icon
    ? "pl-10 pr-3.5"
    : variant === "surface"
      ? "px-3"
      : "px-3.5";

  const inputClass =
    `w-full border border-gray-200 text-sm text-heading placeholder:text-gray-400 focus:outline-none focus:border-primary transition ${variantClass} ${paddingClass} ${className}`.trim();

  const inputElement = (
    <div className={Icon ? "relative" : undefined}>
      {Icon && <Icon className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />}
      <input className={inputClass} {...props} />
    </div>
  );

  if (!label) {
    return inputElement;
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-heading mb-1.5">
        {label}
      </label>
      {inputElement}
    </div>
  );
}
