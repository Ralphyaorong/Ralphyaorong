"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type MediaDialogProps = {
  label: string;
  closeLabel: string;
  onDismiss: () => void;
  children: ReactNode;
};

export function MediaDialog({ label, closeLabel, onDismiss, children }: MediaDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={label}
      onCancel={(event) => { event.preventDefault(); onDismiss(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onDismiss(); }}
    >
      <button type="button" className="lightbox-close" onClick={onDismiss} aria-label={closeLabel}>×</button>
      {children}
    </dialog>
  );
}
