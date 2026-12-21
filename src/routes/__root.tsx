import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import posterUrl from "../assets/el-gallo-poster.jpg";
import roosterUrl from "../assets/el-gallo-rooster.webp";
import {
  INSTAGRAM_URL,
  OPENING_HOURS,
  PHONE_E164,
  SHOP_LOCATION,
  SHOP_NAME,
  SITE_URL,
  absoluteUrl,
} from "../lib/site";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-ink">
      <div className="max-w-md text-center">
        <img
          src={roosterUrl}
          alt=""
          width={160}
          height={160}
          className="mx-auto h-40 w-40 rounded-full border-2 border-blood"
        />
        <p className="mt-8 font-sans text-xs font-semibold uppercase tracking-[0.35em] text-blood">
          Page not found
        </p>
        <h1 className="mt-3 font-display text-5xl leading-none">This one flew the coop.</h1>
        <p className="mt-4 font-sans text-base text-ink/70">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-8">
          <Link to="/" className="btn btn-solid">
            Back to the shop
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error instanceof Error ? error : new Error(String(error)), {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Tattoos By El Gallo — Traditional American Tattooing" },
      {
        name: "description",
        content:
          "Bold, bright, and built to last. Traditional American tattoos by El Gallo. Walk-ins, flash, and custom appointments.",
      },
      { name: "author", content: "El Gallo" },
      { name: "theme-color", content: "#f5efe2" },
      { property: "og:title", content: "Tattoos By El Gallo — Traditional American Tattooing" },
      {
        property: "og:description",
        content:
          "Bold, bright, and built to last. Traditional American tattoos by El Gallo. Walk-ins, flash, and custom appointments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Tattoos By El Gallo — Traditional American Tattooing" },
      {
        name: "twitter:description",
        content:
          "Bold, bright, and built to last. Traditional American tattoos by El Gallo. Walk-ins, flash, and custom appointments.",
      },
      { property: "og:image", content: absoluteUrl(posterUrl) },
      { name: "twitter:image", content: absoluteUrl(posterUrl) },
      { property: "og:site_name", content: SHOP_NAME },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TattooParlor",
          "@id": `${SITE_URL}/#shop`,
          name: SHOP_NAME,
          url: absoluteUrl("/"),
          image: absoluteUrl(posterUrl),
          telephone: PHONE_E164,
          sameAs: [INSTAGRAM_URL],
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: OPENING_HOURS.days,
            opens: OPENING_HOURS.opens,
            closes: OPENING_HOURS.closes,
          },
          ...(SHOP_LOCATION && {
            address: {
              "@type": "PostalAddress",
              addressLocality: SHOP_LOCATION.town,
              addressRegion: SHOP_LOCATION.state,
              addressCountry: "US",
            },
          }),
        }),
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
