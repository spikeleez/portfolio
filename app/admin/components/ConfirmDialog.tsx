import { useEffect, useRef } from "react";
import ActionButton from "./ActionButton";

interface ConfirmDialogProps {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog ref={dialogRef} className="admin-dialog" aria-labelledby="confirm-title" onClose={onCancel}>
      <h2 id="confirm-title" className="heading-sm">
        {title}
      </h2>
      <p className="mt-3 text-ink-muted">{message}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <ActionButton onClick={onCancel}>Cancelar</ActionButton>
        <ActionButton variant="primary" onClick={onConfirm}>
          {confirmLabel}
        </ActionButton>
      </div>
    </dialog>
  );
}
