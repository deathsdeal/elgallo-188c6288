import { INSTAGRAM_HANDLE, PHONE_DISPLAY, WEB3FORMS_KEY } from "./site";

/** Shown to visitors whenever a form can't be delivered, whatever the cause. */
export const SEND_FAILED = `Your form couldn't be sent. Try again, or call or text ${PHONE_DISPLAY}, or message @${INSTAGRAM_HANDLE} on Instagram.`;

/**
 * Send a form from the browser through Web3Forms, which emails it to the inbox
 * the access key was created for. Each entry of `fields` becomes one line of
 * the email, in order, labelled by its key. Throws if delivery isn't confirmed.
 */
export async function sendForm(options: {
  subject: string;
  fromName: string;
  replyTo?: string;
  fields: Record<string, string>;
}) {
  if (!WEB3FORMS_KEY) throw new Error("Web3Forms access key is not set");

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: options.subject,
      from_name: options.fromName,
      ...(options.replyTo && { replyto: options.replyTo }),
      ...options.fields,
    }),
  });
  const result = (await response.json().catch(() => null)) as { success?: boolean } | null;
  if (!response.ok || !result?.success) {
    throw new Error(`Web3Forms returned ${response.status}`);
  }
}
