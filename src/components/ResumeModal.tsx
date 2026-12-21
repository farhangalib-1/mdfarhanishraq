"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Download, FileText, X, ZoomIn, ZoomOut } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
      setZoomed(false);
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setZoomed(false);
      onClose();
    };
    dialog.addEventListener("close", handleClose);

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-modal-title"
      closedby="any"
      className="w-[min(94vw,900px)] rounded-3xl"
    >
      <div className="flex max-h-[90dvh] flex-col overflow-hidden rounded-3xl border border-slate-700/80 bg-[#080f20] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0a1326] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300">
              <FileText className="h-4 w-4" />
            </span>
            <div>
              <h1
                id="resume-modal-title"
                className="font-display text-sm font-bold text-white sm:text-base"
              >
                {PROFILE.fullName} — Resume
              </h1>
              <p className="text-[11px] text-slate-400">
                Modern Navy &amp; White Layout
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="h-3.5 w-3.5" />
                  Fit
                </>
              ) : (
                <>
                  <ZoomIn className="h-3.5 w-3.5" />
                  Zoom
                </>
              )}
            </button>

            <a
              href={PROFILE.resumeImage}
              download="Md-Farhan-Ishraq-Resume.png"
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </a>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close resume viewer"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-200 transition-colors hover:border-sky-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Image Body */}
        <div className="flex-1 overflow-auto bg-[#040812] p-4 sm:p-6">
          <div
            className={`mx-auto transition-all duration-300 ${
              zoomed ? "w-[1100px] max-w-none" : "w-full max-w-[740px]"
            }`}
          >
            <Image
              src={PROFILE.resumeImage}
              alt="Full resume of Md. Farhan Ishraq"
              width={1131}
              height={1600}
              className="h-auto w-full rounded-xl border border-slate-800 shadow-2xl"
              sizes="(max-width: 900px) 92vw, 760px"
            />
          </div>
        </div>
      </div>
    </dialog>
  );
}
