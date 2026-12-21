/**
 * Shop facts used by the pages, the search-engine data and the sitemap.
 * Change them here and every page picks them up.
 */

export const SITE_URL = "https://www.elgallotattoo.com";
export const SHOP_NAME = "Tattoos By El Gallo";

export const PHONE_DISPLAY = "(442) 677-3344";
export const PHONE_E164 = "+14426773344";
export const INSTAGRAM_HANDLE = "el_gallo_tattoo";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;

/** Opening hours, for search engines. Shown on the page as "Tue – Sat · 12–8pm". */
export const OPENING_HOURS = {
  days: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "12:00",
  closes: "20:00",
};

/**
 * Town and state the shop works in, e.g. { town: "Rock Springs", state: "WY" }.
 * Left empty until confirmed; search-engine data only includes a location when set.
 */
export const SHOP_LOCATION: { town: string; state: string } | null = null;

/**
 * Web3Forms access key for the booking and consent forms. Web3Forms emails each
 * submission to the inbox the key was created for. The key is meant to be public.
 * While it is empty the forms show the call-or-text message instead of sending.
 * Get a key at https://web3forms.com (enter the inbox address; the key is emailed).
 */
// Currently the WY Tactical Tech key, which delivers to info@wytacticaltech.com.
// Swap in a key created for tattoo@wytacticaltech.com to route forms there.
export const WEB3FORMS_KEY = "7a6d4eb2-f6f0-4d65-9f60-4e74812744e5";

/** Turn a site path or bundled asset path into a full URL. */
export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;
