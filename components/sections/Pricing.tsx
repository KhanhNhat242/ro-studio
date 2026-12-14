import BookButton from "@/components/ui/BookButton";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { commonBenefits, featuredBadge, packages, pricingSection } from "@/lib/site-data";
import { nb } from "@/lib/text";

/** Bảng giá thẻ so sánh (F-3): 3 gói có giá + dải gói "Liên hệ" + quyền lợi chung */
export default function Pricing() {
  const priced = packages.filter((p) => p.price);
  const extras = packages.filter((p) => !p.price);

  return (
    <section id="bang-gia" aria-labelledby="bang-gia-title" className="bg-surface py-18 lg:py-28">
      <div className="container-x">
        <SectionHeading id="bang-gia-title" {...pricingSection} />

        {/* 3 gói chính — mobile vuốt ngang */}
        <ul className="no-scrollbar -mx-(--gutter) flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--gutter) pt-5 pb-3 md:mx-0 md:grid md:grid-cols-3 md:items-stretch md:gap-6 md:overflow-visible md:px-0 lg:gap-7">
          {priced.map((p, i) => (
            <li
              key={p.id}
              data-reveal="up"
              style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
              className="w-[84%] shrink-0 snap-center sm:w-[60%] md:w-auto"
            >
              <article
                className={`relative flex h-full flex-col rounded-card bg-white p-6 transition-shadow lg:p-8 ${
                  p.featured
                    ? "border-2 border-brand shadow-[0_30px_60px_-30px_color-mix(in_srgb,var(--color-brand)_50%,transparent)] md:-translate-y-3"
                    : "border border-line hover:shadow-[0_24px_48px_-30px_color-mix(in_srgb,var(--color-ink)_35%,transparent)]"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center rounded-full bg-brand px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-white">
                    {featuredBadge}
                  </span>
                )}

                <h3 className="text-sm font-semibold tracking-wide text-brand uppercase">{p.shortName}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted">{p.name}</p>

                <p className="mt-5">
                  <span className="block font-display text-5xl leading-none font-bold text-accent lg:text-[3.5rem]">{p.price}</span>
                  <span className="mt-2 block text-sm text-muted">{p.priceFull} / gói</span>
                </p>

                <hr className="my-6 border-line" />

                <ul className="flex-1 space-y-3">
                  {p.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-[0.9375rem] leading-snug text-ink">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <CheckIcon width={13} height={13} strokeWidth={2.6} />
                      </span>
                      <span>{nb(b)}</span>
                    </li>
                  ))}
                </ul>

                <BookButton
                  packageId={p.id}
                  ariaLabel={`${pricingSection.cta}: ${p.name}`}
                  className={`mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-[0.9375rem] font-semibold transition-colors ${
                    p.featured
                      ? "bg-accent text-white shadow-[0_14px_30px_-14px_color-mix(in_srgb,var(--color-accent)_80%,transparent)] hover:bg-accent-dark"
                      : "border-2 border-accent text-accent hover:bg-accent hover:text-white"
                  }`}
                >
                  {pricingSection.cta}
                  <ArrowRightIcon width={16} height={16} />
                </BookButton>
              </article>
            </li>
          ))}
        </ul>

        {/* Gói theo yêu cầu (chưa có giá) */}
        <div className="mt-10 lg:mt-12" data-reveal="up">
          <h3 className="mb-4 font-display text-xl font-semibold text-ink lg:text-2xl">{pricingSection.extrasTitle}</h3>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:gap-7">
            {extras.map((p) => (
              <li
                key={p.id}
                className="flex flex-col gap-4 rounded-card border border-line bg-cream p-5 sm:flex-row sm:items-center sm:justify-between lg:p-6"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{nb(p.name)}</p>
                  <p className="mt-1 text-sm text-muted">{nb(p.benefits.join(", "))}</p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <span className="font-display text-xl font-semibold text-accent">{pricingSection.contactPrice}</span>
                  <BookButton
                    packageId={p.id}
                    ariaLabel={`${pricingSection.contactCta}: ${p.name}`}
                    className="inline-flex h-11 items-center rounded-full border-2 border-accent px-4 text-sm font-semibold whitespace-nowrap text-accent transition-colors hover:bg-accent hover:text-white"
                  >
                    {pricingSection.contactCta}
                  </BookButton>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Quyền lợi chung */}
        <div
          data-reveal="up"
          className="mt-6 flex flex-col gap-4 rounded-card bg-brand-soft p-5 lg:mt-7 lg:flex-row lg:items-center lg:gap-8 lg:px-8 lg:py-6"
        >
          <p className="shrink-0 font-display text-lg font-semibold text-brand">{pricingSection.commonTitle}</p>
          <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:flex lg:flex-1 lg:flex-wrap lg:justify-between">
            {commonBenefits.map((b) => (
              <li key={b} className="flex items-center gap-2 text-[0.9375rem] font-medium text-ink">
                <CheckIcon width={18} height={18} strokeWidth={2.4} className="shrink-0 text-brand" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
