"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { X } from "lucide-react";

export function ZoomablePhoto({
  src,
  alt,
  sizes,
  priority = false,
  label,
  closeLabel,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  label: string;
  closeLabel: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef("");
  const [open, setOpen] = useState(false);
  function show() {
    if (!dialog.current || dialog.current.open) return;
    previousOverflow.current = document.body.style.overflow;
    dialog.current.showModal();
    document.body.style.overflow = "hidden";
    setOpen(true);
  }
  function hide() {
    document.body.style.overflow = previousOverflow.current;
    setOpen(false);
  }
  return (
    <>
      <button
        type="button"
        className="zoom-trigger"
        onClick={show}
        aria-label={`${label}: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      </button>
      <dialog
        ref={dialog}
        className="photo-dialog"
        onClose={hide}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        aria-label={alt}
      >
        <button
          type="button"
          className="dialog-close gallery-control"
          onClick={() => dialog.current?.close()}
          aria-label={closeLabel}
        >
          <X size={22} aria-hidden="true" />
        </button>
        {open && (
          <figure>
            <div className="dialog-image">
              <Image src={src} alt={alt} fill sizes="95vw" />
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
