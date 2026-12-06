"use client";

import { useEffect, useRef } from "react";

/**
 * Controls a native <dialog> element in modal mode and keeps the React state
 * in sync when the browser closes it (Escape, backdrop, form submission).
 */
export function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    const handlePointerDown = (event: MouseEvent) => {
      if (event.target === dialog) onClose();
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handlePointerDown);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handlePointerDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return ref;
}
