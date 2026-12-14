import React from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "./Button.jsx";

const VARIANTS = {
  error: "bg-red-50 border-red-100 text-danger",
  success: "bg-emerald-50 border-emerald-100 text-emerald-800"
};

export function Alert({
  variant = "error",
  onDismiss,
  className = "",
  children
}) {
  return (
    <div
      className={`p-4 rounded-xl border text-sm flex items-center justify-between gap-2 ${VARIANTS[variant] ?? VARIANTS.error} ${className}`.trim()}
    >
      <div className="flex items-center gap-2">
        {variant === "error" && <AlertCircle className="w-4 h-4 shrink-0" />}
        <span>{children}</span>
      </div>
      {onDismiss && (
        <Button
          variant="ghost"
          onClick={onDismiss}
          className="text-xs font-semibold shrink-0 hover:opacity-80"
        >
          Dismiss
        </Button>
      )}
    </div>
  );
}
