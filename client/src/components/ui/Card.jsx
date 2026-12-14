import React from "react";

const PADDINGS = {
  md: "p-6",
  lg: "p-8"
};

export function Card({ padding = "lg", className = "", children }) {
  return (
    <div
      className={`bg-surface rounded-2xl border border-gray-100 shadow-sm ${PADDINGS[padding] ?? PADDINGS.lg} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
