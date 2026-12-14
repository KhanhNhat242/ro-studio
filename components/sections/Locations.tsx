"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRightIcon, PinIcon } from "@/components/ui/Icons";
import { branches, contact, locationsSection } from "@/lib/site-data";
import { nb } from "@/lib/text";

const embedUrl = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&hl=vi&z=14&output=embed`;
const directionsUrl = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

/** Bản đồ 3 cơ sở (F-5) — TODO(REQ-Q1): thay mapQuery bằng địa chỉ/toạ độ thật khi có */
export default function Locations() {
  const [active, setActive] = useState(branches[0].id);
  const branch = branches.find((b) => b.id === active)!;

  return (
    <section id="co-so" aria-labelledby="co-so-title" className="bg-surface py-15 lg:py-24">
      <div className="container-x">
        <SectionHeading id="co-so-title" {...locationsSection} />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-7">
          <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 lg:gap-4" data-reveal="up">
            {branches.map((b, i) => {
              const on = b.id === active;
              return (
                <li key={b.id}>
                  <div
                    className={`flex h-full flex-col rounded-card border p-5 transition-colors lg:p-6 ${
                      on ? "border-brand bg-brand-soft" : "border-line bg-cream hover:border-brand/40"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(b.id)}
                      aria-pressed={on}
                      className="flex items-start gap-3 text-left"
                    >
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${
                          on ? "bg-brand text-white" : "bg-white text-brand"
                        }`}
                      >
                        <PinIcon width={20} height={20} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold tracking-wide text-muted uppercase">
                          Cơ sở {i + 1} · {b.city}
                        </span>
                        <span className="mt-0.5 block font-display text-xl font-semibold text-ink">{b.area}</span>
                        <span className="mt-1 block text-sm text-muted">{nb(b.address ?? locationsSection.addressPending)}</span>
                      </span>
                    </button>
                    <a
                      href={directionsUrl(b.mapQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 ml-13 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand underline-offset-4 hover:underline"
                    >
                      {locationsSection.directions}
                      <ArrowRightIcon width={16} height={16} />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="relative min-h-80 overflow-hidden rounded-card border border-line bg-cream lg:min-h-0" data-reveal="up">
            <iframe
              key={branch.id}
              title={`Bản đồ Rô Studio ${branch.area}, ${branch.city}`}
              src={embedUrl(branch.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
              allowFullScreen
            />
            <a
              href={contact.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-3 bottom-3 inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-brand shadow-lg ring-1 ring-line hover:bg-cream"
            >
              <PinIcon width={16} height={16} />
              {locationsSection.openMaps}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
