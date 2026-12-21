import { useRef } from "react";

/** Real people take longer than this to fill in a form; most bots don't. */
const MIN_FILL_MS = 3000;

/**
 * Spam guard shared by the booking and consent forms. Times how long the form
 * has been open; together with <HoneypotField />, `looksAutomated` spots
 * submissions that fill the hidden field or arrive too fast to be typed.
 * Those get the normal "sent" screen but nothing is sent.
 */
export function useFormGuard() {
  const openedAt = useRef(Date.now());
  return {
    looksAutomated: (form: HTMLFormElement) => {
      const website = new FormData(form).get("website");
      return (
        (typeof website === "string" && website.trim() !== "") ||
        Date.now() - openedAt.current < MIN_FILL_MS
      );
    },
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
