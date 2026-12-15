"use client";

import { ExternalLink } from "lucide-react";
import { useSyncExternalStore } from "react";

const fireBuilderUrl = "https://firebuilder.travisindustries.com/embed/wi8KWKHa/#/";
const desktopQuery = "(min-width: 64rem) and (hover: hover) and (pointer: fine)";

function subscribeToDesktop(callback: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const getDesktopSnapshot = () => window.matchMedia(desktopQuery).matches;
const getServerSnapshot = () => false;

export function FireBuilderSection() {
  const showEmbed = useSyncExternalStore(subscribeToDesktop, getDesktopSnapshot, getServerSnapshot);

  return (
    <section
      id="firebuilder"
      aria-labelledby="firebuilder-heading"
      className="border-t border-[#e8ddd2] bg-[#faf6f0] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="firebuilder-heading" className="text-3xl font-black tracking-tight text-[#201711] sm:text-4xl">
              Design Your Fireplace
            </h2>
            <p className="mt-2 max-w-xl leading-7 text-[#5f5147]">
              Choose a model, try different finishes and accessories, and preview your design with Travis Industries FireBuilder.
            </p>
          </div>
          <a
            href={fireBuilderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-[#ff7a18] px-5 py-3 text-sm font-bold text-[#201711] transition hover:bg-[#ff963f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#91380d] sm:self-auto"
          >
            Open FireBuilder
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        {showEmbed ? (
          <iframe
            src={fireBuilderUrl}
            title="Travis Industries FireBuilder"
            loading="lazy"
            className="mt-7 block h-[600px] w-full rounded-xl border-0 bg-white shadow-sm ring-1 ring-[#e8ddd2]"
          />
        ) : null}
      </div>
    </section>
  );
}
