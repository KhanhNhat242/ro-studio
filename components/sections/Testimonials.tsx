import SectionHeading from "@/components/ui/SectionHeading";
import { QuoteIcon } from "@/components/ui/Icons";
import { testimonials, testimonialsSection } from "@/lib/site-data";
import { nb } from "@/lib/text";

/** Feedback khách (F-7) — hiện đang là nội dung minh hoạ (isSample) */
export default function Testimonials() {
  return (
    <section aria-labelledby="cam-nhan-title" className="bg-surface py-15 lg:py-24">
      <div className="container-x">
        <SectionHeading id="cam-nhan-title" {...testimonialsSection} />

        <ul className="no-scrollbar -mx-(--gutter) flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--gutter) pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:px-0 lg:pb-0">
          {testimonials.map((t, i) => (
            <li
              key={t.name}
              data-reveal="up"
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className="w-[86%] shrink-0 snap-center sm:w-[62%] lg:w-auto"
            >
              <figure className="flex h-full flex-col rounded-card border border-line bg-cream p-6 shadow-soft lg:p-8">
                <div className="flex items-start justify-between gap-3">
                  <QuoteIcon width={34} height={34} className="text-brand/25" />
                  {/* Nhãn nhìn thấy được — không chỉ đánh dấu isSample trong dữ liệu */}
                  {t.isSample && (
                    <span className="rounded-full border border-field bg-white px-2.5 py-1 text-xs font-medium text-muted">
                      {testimonialsSection.sampleBadge}
                    </span>
                  )}
                </div>
                <blockquote className="mt-3 flex-1 text-base leading-relaxed text-ink lg:text-[1.0625rem]">
                  {nb(t.quote)}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                  <span
                    aria-hidden
                    className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand font-display text-lg font-semibold text-white"
                  >
                    {t.name.split(" ").pop()?.charAt(0)}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-ink">{t.name}</span>
                    <span className="block text-sm text-muted">
                      {t.packageName} · {t.meta}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
