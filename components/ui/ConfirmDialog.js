"use client";

import { TriangleAlert } from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "Are you sure?",
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "danger",
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant={tone} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex gap-4 py-1">
        <span
          className={
            tone === "danger"
              ? "grid size-11 shrink-0 place-items-center rounded-full bg-danger-soft"
              : "grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft"
          }
        >
          <TriangleAlert
            className={tone === "danger" ? "size-5 text-danger" : "size-5 text-ink"}
            aria-hidden="true"
          />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-bold text-ink">{title}</h2>
          {description ? (
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
