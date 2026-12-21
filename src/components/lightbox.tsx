import { useEffect, useRef } from "react";
import type { Piece } from "@/content/portfolio";

/**
 * Enlarged photo viewer. Arrow keys, on-screen arrows and swiping move between
 * photos; Escape, the close button or a click outside the photo closes it.
 */
export function Lightbox({
  pieces,
  index,
  onChange,
  onClose,
}: {
  pieces: Piece[];
  /** Which photo is open, or null when closed. */
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const step = (by: number) => {
    if (index === null) return;
    onChange((index + by + pieces.length) % pieces.length);
  };

  const current = index === null ? null : pieces[index];

  return (
    <dialog
      ref={ref}
      aria-label="Portfolio photo"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="lightbox on-ink m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-paper"
    >
      {current && index !== null && (
        <div
          className="flex h-full flex-col items-center justify-center gap-4 px-3 py-4 sm:px-16"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <img
            key={current.src}
            src={current.src}
            alt={`${current.title} — ${current.tag}`}
            width={current.width}
            height={current.height}
            className="max-h-[calc(100dvh-8.5rem)] w-auto max-w-full border-2 border-paper/80 object-contain shadow-2xl"
          />
          <div className="flex w-full max-w-3xl items-baseline justify-between gap-4 font-sans">
            <p className="font-display text-2xl">
              {current.title}
              <span className="ml-3 font-sans text-[11px] uppercase tracking-[0.25em] text-paper/60">
                {current.tag}
              </span>
            </p>
            <p className="text-[11px] uppercase tracking-[0.25em] text-paper/60">
              {String(index + 1).padStart(2, "0")} / {String(pieces.length).padStart(2, "0")}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo"
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center border-2 border-paper/70 bg-ink/60 text-2xl leading-none transition hover:bg-blood sm:right-5 sm:top-5"
          >
            ×
          </button>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border-2 border-paper/70 bg-ink/60 text-xl transition hover:bg-blood sm:left-5"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border-2 border-paper/70 bg-ink/60 text-xl transition hover:bg-blood sm:right-5"
          >
            →
          </button>
        </div>
      )}
    </dialog>
  );
}
