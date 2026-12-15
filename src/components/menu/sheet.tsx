"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A native modal <dialog> (focus trap, Escape, inert page) that slides in,
 * and out again before it closes: a bottom sheet on phones, a side panel or
 * a centred card from 768px (`variant`). The page keeps its place: the
 * scrollbar's width becomes padding while it is locked.
 */
export function Sheet({
  open,
  onClose,
  labelledBy,
  variant,
  className,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  variant: "panel" | "chooser";
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // The closing state is a DOM attribute ([data-closing]): the sheet slides
  // out, then the dialog closes.
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const root = document.documentElement;
    if (open) {
      delete dialog.dataset.closing;
      if (!dialog.open) {
        const sbw = window.innerWidth - root.clientWidth;
        root.style.paddingRight = sbw ? `${sbw}px` : "";
        root.style.overflow = "hidden";
        dialog.showModal();
      }
      return;
    }
    if (!dialog.open) return;
    const finish = () => {
      delete dialog.dataset.closing;
      dialog.close();
      if (!document.querySelector("dialog[open]")) {
        root.style.overflow = "";
        root.style.paddingRight = "";
      }
    };
    if (root.dataset.motion !== "on") {
      finish();
      return;
    }
    dialog.dataset.closing = "";
    const t = window.setTimeout(finish, 220);
    return () => window.clearTimeout(t);
  }, [open]);

  // Unmounting with the dialog open (route change): unlock the page.
  useEffect(
    () => () => {
      const root = document.documentElement;
      root.style.overflow = "";
      root.style.paddingRight = "";
    },
    [],
  );

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn("msheet", `msheet--${variant}`, className)}
    >
      {children}
    </dialog>
  );
}
