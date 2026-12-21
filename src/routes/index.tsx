import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import posterUrl from "@/assets/el-gallo-poster.webp";
import roosterUrl from "@/assets/el-gallo-rooster.webp";
import { CornerHeart, Divider, Flourish } from "@/components/el-gallo-ornaments";
import { HoneypotField, useFormGuard } from "@/components/form-guard";
import { Lightbox } from "@/components/lightbox";
import { HOURS_DISPLAY, MobileActionBar, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { flashDesigns } from "@/content/flash";
import { pieces } from "@/content/portfolio";
import { faqs, flashTiers, shopPoints, slogans, steps } from "@/content/shop";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  absoluteUrl,
} from "@/lib/site";
import { MAX_PHOTOS, uploadPhoto } from "@/lib/photos";
import { SEND_FAILED, sendForm } from "@/lib/web3forms";

const TITLE = "Tattoos By El Gallo — Traditional American Tattooing";
const DESCRIPTION =
  "Bold, bright, and built to last. Traditional American tattoos by El Gallo. Walk-ins, flash, and custom appointments.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl("/") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/") },
      { rel: "preload", as: "image", href: posterUrl, fetchPriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen text-ink">
      <SiteHeader home />
      <main id="main">
        <Hero />
        <MarqueeStrip />
        <About />
        <Portfolio />
        <Flash />
        <Process />
        <Faq />
        <Booking />
      </main>
      <SiteFooter home />
      <MobileActionBar home />
    </div>
  );
}

/** Sets the stagger delay for the hero's entrance animation. */
const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as React.CSSProperties;

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-20 pt-12 md:grid-cols-12 md:gap-8 md:pb-28 md:pt-20">
        <div className="relative md:col-span-7">
          <p className="kicker rise mb-6" style={delay(0)}>
            Traditional American Tattooing
          </p>

          <Flourish className="rise mb-4 h-8 w-64 text-blood" style={delay(0.08)} />

          <h1
            className="rise font-display text-[clamp(3.5rem,10.5vw,8.75rem)] font-normal leading-[0.88] tracking-tight"
            style={delay(0.12)}
          >
            Tattoos
            <span className="mx-3 italic text-blood">by</span>
            <br />
            <span className="text-blood">El Gallo</span>
          </h1>

          <Flourish className="rise mt-4 h-8 w-64 -scale-y-100 text-blood" style={delay(0.18)} />

          <p
            className="rise mt-8 max-w-lg font-sans text-lg leading-relaxed text-ink/80"
            style={delay(0.24)}
          >
            Bold lines. Solid black. Bright color. Old-school American tattooing done the way it was
            meant to be — one clean stab at a time. Walk-ins welcome, appointments preferred.
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-4" style={delay(0.3)}>
            <a href="#booking" className="btn btn-solid">
              Request a piece
            </a>
            <a href="#portfolio" className="btn btn-outline">
              See the work
            </a>
          </div>

          <dl
            className="rise mt-12 grid max-w-md grid-cols-3 divide-x divide-ink/15 border-y border-ink/15 py-5"
            style={delay(0.36)}
          >
            <Stat kicker="Since" value="2016" />
            <Stat kicker="Pieces" value="1,200+" />
            <Stat kicker="Style" value="Traditional" />
          </dl>
        </div>

        <div className="relative md:col-span-5">
          <div
            aria-hidden="true"
            className="sunburst pointer-events-none absolute left-1/2 top-1/2 -ml-[65%] -mt-[65%] aspect-square w-[130%] rounded-full"
          />
          <div className="poster-in relative mx-auto max-w-[22rem]">
            <div className="paper-frame rotate-2 bg-paper-deep p-3 shadow-[10px_12px_0_0_var(--ink)] transition-transform duration-500 hover:rotate-0">
              <CornerHeart className="absolute -left-[7px] -top-[7px] h-3 w-3 text-blood" />
              <CornerHeart className="absolute -right-[7px] -top-[7px] h-3 w-3 text-blood" />
              <CornerHeart className="absolute -bottom-[7px] -left-[7px] h-3 w-3 text-blood" />
              <CornerHeart className="absolute -bottom-[7px] -right-[7px] h-3 w-3 text-blood" />
              <img
                src={posterUrl}
                alt="Tattoos By El Gallo — traditional rooster flash poster"
                width={880}
                height={1342}
                fetchPriority="high"
                className="block h-auto w-full select-none"
                draggable={false}
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-9 hidden -rotate-6 font-display text-5xl italic text-blood/25 md:block"
            >
              ¡Kikirikí!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ kicker, value }: { kicker: string; value: string }) {
  return (
    <div className="px-4 first:pl-0">
      <dt className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-ink/60">
        {kicker}
      </dt>
      <dd className="mt-1 font-display text-2xl tracking-tight text-ink">{value}</dd>
    </div>
  );
}

function MarqueeStrip() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {slogans.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6">{t}</span>
          <span aria-hidden="true" className="text-blood">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap overflow-hidden border-y-2 border-blood bg-ink py-4 font-display text-xl italic text-paper">
      <div className="marquee">
        {row(false)}
        {row(true)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader kicker="The Shop" title="One rooster. One machine." />
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-display text-3xl leading-tight md:text-[2.5rem] md:leading-[1.12]">
              Tattoos <span className="italic text-blood">meant to age well</span> — heavy black,
              saturated color, and lines you can still read across the room in thirty years.
            </p>
            <p className="mt-7 max-w-xl font-sans text-base leading-relaxed text-ink/80">
              El Gallo works out of a small private studio, one client at a time. Everything is
              single-use, sterilized, and drawn by hand. No trends, no filler — just the classic
              vocabulary of American traditional: eagles, daggers, roses, panthers, hearts on fire.
            </p>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-ink/80">
              If you have an idea, bring it. If you don&apos;t, the flash wall has plenty.
            </p>
          </div>
          <ul className="grid grid-cols-1 content-start gap-3 md:col-span-5">
            {shopPoints.map((t, i) => (
              <li
                key={t}
                className="flex items-center gap-5 border-2 border-ink/80 bg-paper-deep px-5 py-4 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[4px_5px_0_0_var(--blood)]"
              >
                <span className="font-display text-3xl leading-none text-blood">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-sans text-sm font-medium uppercase tracking-[0.15em]">
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section
      id="portfolio"
      className="relative border-y-2 border-blood/50 bg-paper-deep py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader kicker="Portfolio" title="Recent work" />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-blood underline underline-offset-4 hover:text-blood-deep"
          >
            More on Instagram →
          </a>
        </div>
        <ul className="mt-12 grid grid-flow-dense grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {pieces.map((it, i) => (
            <li
              key={it.src}
              className={`${it.featured ? "col-span-2 row-span-2" : ""} ${
                it.featured && i > 0 ? "md:col-start-3" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View ${it.title} larger`}
                className="paper-frame group relative block h-full w-full cursor-zoom-in overflow-hidden bg-ink"
              >
                <img
                  src={it.thumb}
                  srcSet={`${it.thumb} 760w, ${it.src} ${it.width}w`}
                  sizes={
                    it.featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"
                  }
                  alt={`${it.title} — ${it.tag}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-2 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent px-3 pb-3 pt-10 text-left text-paper">
                  <span
                    className={`font-display leading-tight ${it.featured ? "text-2xl md:text-3xl" : "text-lg"}`}
                  >
                    {it.title}
                  </span>
                  <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.25em] text-paper/70">
                    № {String(i + 1).padStart(2, "0")} · {it.tag}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox pieces={pieces} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}

/** Put the chosen flash design into the request form's Idea box. */
function pickFlash(name: string) {
  const idea = document.querySelector<HTMLTextAreaElement>("#booking textarea[name=idea]");
  if (!idea) return;
  const line = `Flash: ${name}`;
  if (!idea.value.includes(line)) idea.value = idea.value ? `${line}\n${idea.value}` : line;
}

function Flash() {
  return (
    <section id="flash" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader kicker="Flash" title="Grab one off the wall." />
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75">
          Small, bold, and quick: classic designs in black and red that suit a walk-in. Pick one and
          it goes straight onto your request.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {flashDesigns.map((f, i) => (
            <li key={f.name}>
              <a
                href="#booking"
                onClick={() => pickFlash(f.name)}
                aria-label={`Request the ${f.name} flash design`}
                className="group relative flex h-full flex-col border-2 border-ink bg-paper transition duration-200 hover:-translate-y-1 hover:shadow-[6px_8px_0_0_var(--blood)]"
              >
                <span className="absolute left-3 top-2 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-ink/45">
                  № {String(i + 1).padStart(2, "0")}
                </span>
                <img
                  src={f.src}
                  alt={`${f.name} flash design`}
                  width={200}
                  height={200}
                  loading="lazy"
                  className="mx-auto aspect-square w-full max-w-[13rem] p-6 transition-transform duration-300 group-hover:scale-105"
                />
                <span className="mt-auto flex flex-col gap-0.5 border-t-2 border-ink px-3 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                  <span className="font-display text-lg leading-tight">{f.name}</span>
                  <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.2em] text-ink/60 group-hover:hidden">
                    {f.note}
                  </span>
                  <span className="hidden shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-blood group-hover:inline">
                    Pick this →
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="mt-20 font-display text-3xl md:text-4xl">Flash pricing</h3>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {flashTiers.map((tier) => (
            <div
              key={tier.title}
              className="group relative flex flex-col border-2 border-ink bg-paper-deep p-8 shadow-[6px_8px_0_0_var(--blood)] transition duration-200 hover:-translate-y-1 hover:shadow-[10px_12px_0_0_var(--blood)]"
            >
              <CornerHeart className="absolute right-4 top-4 h-3 w-3 text-blood/50" />
              <div className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-ink/60">
                {tier.size}
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-4">
                <h4 className="font-display text-4xl">{tier.title}</h4>
                <span className="font-display text-4xl text-blood">{tier.price}</span>
              </div>
              <Divider className="my-6 text-blood/60" />
              <p className="font-sans text-sm leading-relaxed text-ink/80">{tier.blurb}</p>
              <a
                href="#booking"
                className="mt-auto inline-block pt-7 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-blood underline underline-offset-4 hover:text-blood-deep"
              >
                Claim this →
              </a>
            </div>
          ))}
        </div>
        <p className="mt-10 font-sans text-sm text-ink/60">
          Got your own idea instead? Custom pieces are drawn by hand —{" "}
          <a href="#booking" className="text-blood underline underline-offset-4">
            send a request
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section
      id="process"
      className="relative border-y-2 border-blood/50 bg-paper-deep py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader kicker="How it works" title="From idea to ink." />
        <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-ink pt-6">
              <span className="absolute -top-[1.15rem] left-0 bg-paper-deep pr-3 font-display text-3xl leading-none text-blood">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-ink/75">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="/consent" className="btn btn-outline btn-sm">
            Open the consent form
          </a>
          <span className="font-sans text-sm text-ink/60">
            Fill it in before your appointment so you're ready to go.
          </span>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeader kicker="Questions" title="Before you sit down." />
          <img
            src={roosterUrl}
            alt=""
            width={480}
            height={480}
            loading="lazy"
            className="mt-10 hidden w-44 rounded-full border-2 border-blood md:block"
          />
        </div>
        <div className="border-t-2 border-ink md:col-span-8">
          {faqs.map((f) => (
            <details key={f.question} className="group border-b-2 border-ink/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-2xl leading-snug transition-colors hover:text-blood [&::-webkit-details-marker]:hidden">
                {f.question}
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-blood font-sans text-lg leading-none text-blood transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-6 font-sans text-base leading-relaxed text-ink/80">
                {f.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

type BookingStatus = "idle" | "submitting" | "success" | "error";

function Booking() {
  const [status, setStatus] = useState<BookingStatus>("idle");
  const [error, setError] = useState("");
  const guard = useFormGuard();
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoNote, setPhotoNote] = useState("");

  function addPhotos(files: FileList | null) {
    const picked = Array.from(files ?? []).filter((f) => f.type.startsWith("image/"));
    const room = MAX_PHOTOS - photos.length;
    setPhotoNote(
      picked.length > room
        ? `Only ${MAX_PHOTOS} photos can be attached, so the rest were left out.`
        : "",
    );
    setPhotos([...photos, ...picked.slice(0, room)]);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");
    setError("");
    const fd = new FormData(form);
    const get = (key: string) => String(fd.get(key) ?? "").trim();
    const name = get("name");
    const email = get("email");

    try {
      if (!guard.looksAutomated(form)) {
        let links: string[];
        try {
          links = await Promise.all(photos.map(uploadPhoto));
        } catch {
          setError(
            "One of your photos couldn't be attached. Remove it and send again, or send the request without photos.",
          );
          setStatus("error");
          return;
        }
        await sendForm({
          subject: `Tattoo Booking Request — ${name}`,
          fromName: "El Gallo Booking",
          replyTo: email.includes("@") ? email : undefined,
          fields: {
            Name: name,
            Phone: get("phone"),
            Email: email || "—",
            Placement: get("placement") || "—",
            "Approx. size": get("size") || "—",
            "Idea / description": get("idea") || "—",
            ...Object.fromEntries(links.map((url, i) => [`Reference photo ${i + 1}`, url])),
          },
        });
      }
      form.reset();
      setPhotos([]);
      setPhotoNote("");
      guard.restart();
      setStatus("success");
    } catch {
      setError(SEND_FAILED);
      setStatus("error");
    }
  }

  return (
    <section
      id="booking"
      className="on-ink relative overflow-hidden border-t-2 border-blood/50 bg-ink py-24 text-paper md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="kicker mb-4">Booking</p>
          <h2 className="font-display text-5xl leading-[0.95] text-paper md:text-7xl">
            Say the word.
            <br />
            <span className="italic text-blood">Let&apos;s make it permanent.</span>
          </h2>
          <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-paper/70">
            Fastest way to get on the books is a call or DM. Send a reference or a rough idea, body
            placement, and your rough size — El Gallo takes it from there.
          </p>

          <div className="mt-10 space-y-4 font-sans">
            <ContactRow label="Phone" value={PHONE_DISPLAY} href={`tel:${PHONE_E164}`} />
            <ContactRow
              label="Instagram"
              value={`@${INSTAGRAM_HANDLE}`}
              href={INSTAGRAM_URL}
              external
            />
            <ContactRow label="Hours" value={HOURS_DISPLAY} />
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="relative self-start border-2 border-blood bg-paper p-6 text-ink shadow-[10px_12px_0_0_var(--blood)] md:col-span-6 md:p-9"
        >
          <div className="mb-7 flex items-center justify-between border-b-2 border-ink/15 pb-4">
            <span className="font-display text-3xl">Request Form</span>
            <img
              src={roosterUrl}
              alt=""
              width={48}
              height={48}
              loading="lazy"
              className="h-12 w-12 rounded-full border-2 border-blood"
            />
          </div>

          {status === "success" ? (
            <div role="status" className="py-10 text-center">
              <div className="font-display text-4xl text-blood">Request sent.</div>
              <Divider className="mx-auto my-5 w-40 text-blood/60" />
              <p className="font-sans text-base text-ink/75">
                El Gallo will get back to you within 48 hours.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-7 inline-block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-blood underline underline-offset-4 hover:text-blood-deep"
              >
                Send another →
              </button>
            </div>
          ) : (
            <>
              <HoneypotField />
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field
                  name="name"
                  label="Name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                />
                <Field
                  name="phone"
                  label="Phone"
                  type="tel"
                  placeholder="(000) 000-0000"
                  autoComplete="tel"
                  required
                />
                <Field
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="you@email.com"
                  autoComplete="email"
                />
                <Field name="placement" label="Placement" placeholder="Arm, thigh, ribs…" />
                <Field name="size" label="Approx. size" placeholder="e.g. 4 in." />
              </div>
              <label className="mt-5 block">
                <FieldLabel>Idea</FieldLabel>
                <textarea
                  name="idea"
                  rows={4}
                  placeholder="Rose with a dagger, black and red, forearm…"
                  className="input resize-y"
                />
              </label>

              <PhotoPicker
                photos={photos}
                note={photoNote}
                onAdd={addPhotos}
                onRemove={(i) => {
                  setPhotos(photos.filter((_, n) => n !== i));
                  setPhotoNote("");
                }}
              />

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-5 border-2 border-blood bg-blood/5 p-3 text-sm text-blood"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn btn-solid mt-7 w-full"
              >
                {status === "submitting"
                  ? photos.length > 0
                    ? "Uploading photos…"
                    : "Sending…"
                  : "Send request"}
              </button>
              <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.2em] text-ink/55">
                Deposit required to confirm — you&apos;ll hear back within 48 hours.
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

/** Up to three reference photos, with thumbnails and a remove button on each. */
function PhotoPicker({
  photos,
  note,
  onAdd,
  onRemove,
}: {
  photos: File[];
  note: string;
  onAdd: (files: FileList | null) => void;
  onRemove: (index: number) => void;
}) {
  const [previews, setPreviews] = useState<string[]>([]);
  useEffect(() => {
    const urls = photos.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [photos]);

  const full = photos.length >= MAX_PHOTOS;
  return (
    <div className="mt-5">
      <FieldLabel>Reference photos</FieldLabel>
      <p className="mb-3 font-sans text-sm text-ink/65">
        Show El Gallo what you have in mind. Up to {MAX_PHOTOS} photos.
      </p>
      <ul className="grid grid-cols-3 gap-3">
        {photos.map((file, i) => (
          <li key={`${file.name}-${file.lastModified}-${i}`} className="relative">
            <img
              src={previews[i]}
              alt={`Reference photo ${i + 1}: ${file.name}`}
              className="aspect-square w-full border-2 border-ink/80 bg-paper-deep object-cover"
            />
            <button
              type="button"
              onClick={() => onRemove(i)}
              aria-label={`Remove reference photo ${i + 1}`}
              className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-paper bg-blood text-base leading-none text-paper hover:bg-blood-deep"
            >
              ×
            </button>
          </li>
        ))}
        {!full && (
          <li>
            <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 border-2 border-dashed border-ink/50 bg-paper-deep text-center font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/70 transition hover:border-blood hover:text-blood has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blood">
              <span aria-hidden="true" className="font-display text-3xl leading-none text-blood">
                +
              </span>
              Add photo
              <input
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  onAdd(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>
          </li>
        )}
      </ul>
      <p aria-live="polite" className="mt-2 min-h-5 font-sans text-sm text-blood">
        {note}
      </p>
    </div>
  );
}

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <span className="mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/70">
      {children}
      {required && (
        <span className="text-blood">
          {" "}
          *<span className="sr-only"> required</span>
        </span>
      )}
    </span>
  );
}

function Field({
  name,
  label,
  placeholder,
  required,
  type = "text",
  autoComplete,
}: {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <FieldLabel required={required}>{label}</FieldLabel>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="input"
      />
    </label>
  );
}

function ContactRow({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <div className="flex items-baseline justify-between gap-4 border-b border-paper/20 pb-3">
      <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-paper/50">
        {label}
      </span>
      <span className="font-display text-2xl text-paper decoration-blood decoration-2 underline-offset-8 group-hover:underline md:text-3xl">
        {value}
      </span>
    </div>
  );
  return href ? (
    <a
      href={href}
      className="group block"
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {inner}
    </a>
  ) : (
    inner
  );
}

function SectionHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="max-w-4xl">
      <p className="kicker mb-4">{kicker}</p>
      <h2 className="font-display text-5xl leading-[0.95] md:text-7xl">{title}</h2>
    </div>
  );
}
