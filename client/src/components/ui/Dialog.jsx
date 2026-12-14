import React, { useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "./Button.jsx";

export function Dialog({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-surface rounded-2xl border border-gray-100 p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {(title || onClose) && (
          <div className="flex items-center justify-between mb-4">
            {title ? (
              <h3 className="text-lg font-heading font-semibold text-heading mb-0">
                {title}
              </h3>
            ) : (
              <div />
            )}
            {onClose && (
              <Button
                variant="ghost"
                onClick={onClose}
                className="p-1 rounded-lg text-gray-400 hover:text-heading hover:bg-gray-100"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
