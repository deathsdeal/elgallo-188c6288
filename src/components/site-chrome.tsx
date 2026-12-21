import { useState } from "react";
import roosterUrl from "@/assets/el-gallo-rooster.webp";
import { Flourish } from "@/components/el-gallo-ornaments";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/site";
import { SITE_VERSION } from "@/lib/version";

/** Header, footer and phone action bar shared by every page. */

const NAV = [
  { hash: "portfolio", label: "Portfolio" },
  { hash: "flash", label: "Flash" },
  { hash: "about", label: "The Shop" },
  { hash: "process", label: "How It Works" },
  { hash: "faq", label: "FAQ" },
];

export const HOURS_DISPLAY = "Tue – Sat · 12–8pm";

function Wordmark() {
  return (
    <span className="flex items-center gap-3">
      <img
        src={roosterUrl}
        alt=""
        width={44}
        height={44}
        className="h-11 w-11 rounded-full border-2 border-blood bg-paper"
      />
      <span className="font-display text-2xl leading-none tracking-tight">
        El <span className="italic text-blood">Gallo</span>
      </span>
    </span>
  );
}

/** `home` is true on the home page, where section links scroll instead of navigating. */
export function SiteHeader({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const to = (hash: string) => (home ? `#${hash}` : `/#${hash}`);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-blood/70 bg-paper/90 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-6">
        <a href={home ? "#top" : "/"} aria-label="Tattoos By El Gallo — home">
          <Wordmark />
        </a>
        <nav
          aria-label="Main"
          className="hidden items-center gap-7 font-sans text-[0.8125rem] font-medium uppercase tracking-[0.18em] lg:flex"
        >
          {NAV.map((l) => (
            <a
              key={l.hash}
              href={to(l.hash)}
              className="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-blood after:transition-transform hover:text-blood hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${PHONE_E164}`}
            className="font-display text-lg leading-none transition-colors hover:text-blood"
          >
            {PHONE_DISPLAY}
          </a>
          <a href={to("booking")} className="btn btn-solid btn-sm">
            Book a Session
          </a>
        </div>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border-2 border-ink lg:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span className={`h-0.5 w-5 bg-ink transition ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-0.5 w-5 bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t-2 border-blood/70 bg-paper lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col px-5 pb-5 pt-1 font-sans text-sm font-medium uppercase tracking-[0.2em] sm:px-6">
            {NAV.map((l) => (
              <a
                key={l.hash}
                href={to(l.hash)}
                onClick={close}
                className="border-b border-ink/10 py-3.5 hover:text-blood"
              >
                {l.label}
              </a>
            ))}
            <a href="/consent" onClick={close} className="border-b border-ink/10 py-3.5">
              Consent Form
            </a>
            <a href={to("booking")} onClick={close} className="btn btn-solid mt-5">
              Book a Session
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  const to = (hash: string) => (home ? `#${hash}` : `/#${hash}`);
  return (
    <footer className="border-t-2 border-blood bg-paper pb-24 pt-16 lg:pb-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-xs font-sans text-sm leading-relaxed text-ink/70">
              Traditional American tattooing. Bold lines, solid black, bright color — one client at
              a time.
            </p>
            <Flourish className="mt-6 h-6 w-40 text-blood" />
          </div>
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-blood">
              Get in touch
            </h2>
            <ul className="mt-5 space-y-3 font-sans text-sm">
              <li>
                <a href={`tel:${PHONE_E164}`} className="font-display text-xl hover:text-blood">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blood"
                >
                  @{INSTAGRAM_HANDLE} on Instagram
                </a>
              </li>
              <li className="text-ink/70">{HOURS_DISPLAY}</li>
              <li className="text-ink/70">Walk-ins welcome · Appointments preferred</li>
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-blood">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 font-sans text-sm">
              {NAV.map((l) => (
                <li key={l.hash}>
                  <a href={to(l.hash)} className="hover:text-blood">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={to("booking")} className="hover:text-blood">
                  Booking
                </a>
              </li>
              <li>
                <a href="/consent" className="hover:text-blood">
                  Consent Form
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-2 border-t border-ink/15 pt-6 font-sans text-[11px] uppercase tracking-[0.22em] text-ink/55 sm:flex-row">
          <span>© {new Date().getFullYear()} El Gallo Tattoo. Bold will hold.</span>
          <span className="tracking-[0.2em] text-ink/50">{SITE_VERSION}</span>
        </div>
      </div>
    </footer>
  );
}

/** Call and Book buttons pinned to the bottom of the screen on phones. */
export function MobileActionBar({ home = false }: { home?: boolean }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t-2 border-blood bg-paper font-sans text-xs font-semibold uppercase tracking-[0.2em] lg:hidden">
      <a
        href={`tel:${PHONE_E164}`}
        className="flex items-center justify-center gap-2 py-4 text-ink"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-blood">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
        Call or text
      </a>
      <a
        href={home ? "#booking" : "/#booking"}
        className="flex items-center justify-center bg-blood py-4 text-paper"
      >
        Book a session
      </a>
    </div>
  );
}
