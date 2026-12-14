"use client";

import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon } from "@/components/ui/Icons";
import { testimonials } from "@/lib/site-data";
import { nb } from "@/lib/text";

/**
 * Carousel feedback: thẻ giữa nổi bật (nền xanh rêu đậm, chữ trắng), 2 thẻ hai bên lùi ra sau, nhỏ và mờ hơn.
 * Bấm thẻ bên / nút ← → / chấm / vuốt để đổi thẻ. Giảm chuyển động: đổi ngay, không trượt.
 */
export default function TestimonialCarousel() {
  const n = testimonials.length;
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  return (
    <div>
      <div
        className="relative mx-auto grid max-w-4xl touch-pan-y justify-items-center py-6"
        onPointerDown={(e) => {
          startX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
      >
        {testimonials.map((t, i) => {
          let d = (i - active + n) % n;
          if (d > n / 2) d -= n;
          const center = d === 0;
          const hidden = Math.abs(d) > 1;
          return (
            <figure
              key={t.name}
              aria-hidden={!center}
              inert={!center}
              onClick={() => !center && go(d)}
              style={{
                transform: `translateX(${d * 62}%) scale(${center ? 1 : 0.84})`,
                zIndex: center ? 2 : 1,
                opacity: hidden ? 0 : center ? 1 : 0.55,
              }}
              className={`relative isolate flex w-[min(23rem,82vw)] flex-col overflow-hidden rounded-[22px] p-7 transition-[transform,opacity,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [grid-area:1/1] motion-reduce:transition-none sm:p-8 ${
                center
                  ? "bg-gradient-to-b from-brand to-brand-dark text-white shadow-[0_40px_70px_-30px_color-mix(in_srgb,var(--color-brand-dark)_70%,transparent)]"
                  : "cursor-pointer bg-white text-ink shadow-soft ring-1 ring-line"
              }`}
            >
              {/* Dấu ngoặc lớn chìm phía sau chữ */}
              <QuoteIcon aria-hidden width={190} height={190} className={`absolute -right-6 -bottom-8 -z-10 ${center ? "text-white/[0.07]" : "text-brand/[0.06]"}`} />

              <div className="flex items-center gap-3">
                <QuoteIcon aria-hidden width={30} height={30} className={center ? "text-white/40" : "text-brand/25"} />
                <span
                  aria-hidden
                  className={`ml-auto flex size-11 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold ${
                    center ? "bg-white/15 text-white" : "bg-brand text-white"
                  }`}
                >
                  {t.name.split(" ").pop()?.charAt(0)}
                </span>
                <figcaption className="min-w-0 text-right">
                  <span className="block font-semibold">{t.name}</span>
                  <span className={`block text-sm ${center ? "text-white/70" : "text-muted"}`}>{t.meta}</span>
                </figcaption>
              </div>

              <blockquote className={`mt-6 flex-1 text-base leading-relaxed lg:text-[1.0625rem] ${center ? "text-white/95" : "text-ink/80"}`}>
                {nb(t.quote)}
              </blockquote>

              <p className={`mt-7 border-t pt-4 text-sm font-medium ${center ? "border-white/20 text-white/80" : "border-line text-muted"}`}>
                {t.packageName}
              </p>
            </figure>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Cảm nhận trước"
          className="flex size-11 items-center justify-center rounded-full border-2 border-field text-brand transition-colors hover:bg-brand hover:text-white"
        >
          <ChevronLeftIcon width={20} height={20} />
        </button>
        <div className="flex gap-1.5">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Xem cảm nhận ${i + 1}`}
              aria-current={i === active ? "true" : undefined}
              className="flex size-6 items-center justify-center"
            >
              <span className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === active ? "w-6 bg-brand" : "w-1.5 bg-field"}`} />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Cảm nhận tiếp theo"
          className="flex size-11 items-center justify-center rounded-full border-2 border-field text-brand transition-colors hover:bg-brand hover:text-white"
        >
          <ChevronRightIcon width={20} height={20} />
        </button>
      </div>
      <p aria-live="polite" className="sr-only">
        Cảm nhận {active + 1} / {n}
      </p>
    </div>
  );
}
