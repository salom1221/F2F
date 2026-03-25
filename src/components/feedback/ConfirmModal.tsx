import type { PropsWithChildren } from "react";
import { Button } from "@/components/forms/Button";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
}: PropsWithChildren<ConfirmModalProps>) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4" role="dialog" aria-modal="true">
      <div className="w-full max-w-md rounded-[28px] border border-emerald-100 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-bold text-brand-ink">{title}</h2>
        <p className="mt-3 text-sm text-brand-muted">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button onClick={onCancel} variant="secondary">
            Cancel
          </Button>
          <Button onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
