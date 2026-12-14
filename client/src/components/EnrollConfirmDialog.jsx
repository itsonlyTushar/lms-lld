import React from "react";
import { Dialog } from "./ui/Dialog.jsx";
import { Button } from "./ui/Button.jsx";

export function EnrollConfirmDialog({ course, open, onClose, onConfirm, loading = false }) {
  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      title="Confirm Enrollment"
    >
      <p className="text-sm text-body mb-6">
        Are you sure you want to enroll in{" "}
        <span className="font-semibold text-heading">{course?.title}</span>?
      </p>
      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" size="sm" onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button size="sm" onClick={onConfirm} disabled={loading}>
          {loading ? "Enrolling..." : "Confirm Enroll"}
        </Button>
      </div>
    </Dialog>
  );
}
