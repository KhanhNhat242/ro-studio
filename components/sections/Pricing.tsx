import BookButton from "@/components/ui/BookButton";
import FloatingTickets from "@/components/ui/FloatingTickets";
import ReflectiveCard from "@/components/ui/ReflectiveCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Ticket, { ticketLink } from "@/components/ui/Ticket";
import { ArrowRightIcon, CheckIcon, ShirtIcon, SparkleIcon } from "@/components/ui/Icons";
import {
  contact,
  featuredBadge,
  packages,
  pricingSection,
  type Package,
} from "@/lib/site-data";
import { nb } from "@/lib/text";

/** Gói chưa có giá dạng vé: cả vé là liên kết → form đặt lịch, chọn sẵn gói */
function extraTicket(p: Package, Icon: typeof ShirtIcon) {
  const { priceLabel, ...text } = pricingSection.extrasTicket;
  return (
    <BookButton key={p.id} packageId={p.id} ariaLabel={`${pricingSection.contactCta}: ${p.name}`} className={`${ticketLink} focus-visible:outline-accent`}>
      <Ticket
        id={`ve-${p.id}`}
        {...text}
        title={p.ticketTitle ?? p.shortName}
        info={[priceLabel, pricingSection.contactPrice]}
        priceInfo
        foot={["", p.benefits.join(", "), ""]}
        mid={<Icon />}
        code={contact.phoneDisplay}
        as="h4"
      />
    </BookButton>
  );
}

/** Bảng giá (F-3): 3 gói có giá dạng thẻ so sánh + 2 gói "Liên hệ" dạng vé bồng bềnh */
export default function Pricing() {
  const priced = packages.filter((p) => p.price);
  const extras = packages.filter((p) => !p.price);

  return (
    <section
      id="bang-gia"
      aria-labelledby="bang-gia-title"
      className="overflow-x-clip bg-surface py-18 lg:py-28"
    >
      <div className="container-x">
        <SectionHeading id="bang-gia-title" title={pricingSection.title} align="center" />

        {/* 3 gói chính — mobile vuốt ngang */}
        <ul className="no-scrollbar -mx-(--gutter) flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--gutter) pt-5 pb-3 md:mx-0 md:grid md:grid-cols-3 md:items-stretch md:gap-6 md:overflow-visible md:px-0 lg:gap-7">
          {priced.map((p, i) => (
            <li
              key={p.id}
              data-reveal="up"
              style={
                { "--reveal-delay": `${i * 100}ms` } as React.CSSProperties
              }
              className="w-[84%] shrink-0 snap-center sm:w-[60%] md:w-auto"
            >
              <article
                className={`relative h-full ${p.featured ? "md:-translate-y-3" : ""}`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-1/2 z-10 inline-flex -translate-x-1/2 items-center rounded-full bg-brand px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-white">
                    {featuredBadge}
                  </span>
                )}

                {/* Thẻ kim loại phản chiếu, nghiêng theo con trỏ; gói nổi bật ánh xanh rêu nhạt */}
                <ReflectiveCard
                  tint={
                    p.featured
                      ? "var(--color-brand-soft)"
                      : "var(--color-surface)"
                  }
                  intro={false}
                  tiltStrength={8}
                  glare={0.45}
                  metalness={0.7}
                  className="h-full"
                  bodyClassName="p-6 lg:p-8"
                >
                  <h3 className="text-sm font-semibold tracking-wide text-brand uppercase">
                    {p.shortName}
                  </h3>
                  <p className="mt-1 text-[0.9375rem] text-ink/80">{p.name}</p>

                  <p className="mt-5">
                    <span className="block font-display text-5xl leading-none font-bold text-accent lg:text-[3.5rem]">
                      {p.price}
                    </span>
                    <span className="mt-2 block text-sm text-ink/80">
                      {p.priceFull} / gói
                    </span>
                  </p>

                  <hr className="my-6 border-ink/10" />

                  <ul className="flex-1 space-y-3">
                    {p.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex gap-3 text-[0.9375rem] leading-snug text-ink"
                      >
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
                </ReflectiveCard>
              </article>
            </li>
          ))}
        </ul>

        {/* Gói theo yêu cầu (chưa có giá) */}
        <div className="mt-14 lg:mt-20" data-reveal="up">
          <h3 className="mb-10 text-center font-display text-xl font-semibold text-ink lg:mb-16 lg:text-2xl">
            {pricingSection.extrasTitle}
          </h3>
          <FloatingTickets
            id="goi-yeu-cau"
            tone="light"
            layout="columns"
            tickets={[extraTicket(extras[0], ShirtIcon), extraTicket(extras[1], SparkleIcon)]}
          />
        </div>

      </div>
    </section>
  );
}
