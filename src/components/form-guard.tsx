import { useRef } from "react";

/**
 * Spam guard shared by the booking and consent forms. Renders a hidden field
 * people never see or fill in, and times how long the form has been open.
 * The server ignores submissions that fill the field or arrive too fast.
 */
export function useFormGuard() {
  const openedAt = useRef(Date.now());
  return {
    /** Milliseconds since the form appeared; send it with the submission as `fillMs`. */
    fillMs: () => Date.now() - openedAt.current,
    /** Reset the timer, e.g. after a successful send. */
    restart: () => {
      openedAt.current = Date.now();
    },
  };
}

export function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}
