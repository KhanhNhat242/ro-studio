import Image from "next/image";
import CardDeck from "@/components/ui/CardDeck";
import SectionHeading from "@/components/ui/SectionHeading";
import { CameraIcon, ImageIcon, InfinityIcon, PinIcon, ShirtIcon, TagIcon } from "@/components/ui/Icons";
import { usps, whySection, type UspIcon } from "@/lib/site-data";
import { nb } from "@/lib/text";

const ICONS: Record<UspIcon, typeof PinIcon> = {
  pin: PinIcon,
  tag: TagIcon,
  infinity: InfinityIcon,
  image: ImageIcon,
  shirt: ShirtIcon,
  camera: CameraIcon,
};

const CARD_SIZES = "(min-width: 1024px) 512px, (min-width: 640px) 45vw, 78vw";
const total = usps.length + 1;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Vì sao chọn Rô" — chồng thẻ cuộn trên nền xanh rêu (dùng CardDeck).
 * 5 thẻ: thẻ 1 = USP #1 "Phim trường… số 1" (ảnh phủ kín); 4 thẻ sau = 4 USP (dữ liệu `usps`), mỗi thẻ một ảnh của Rô.
 * Thẻ USP nền trắng → chữ đậm dễ đọc.
 */
export default function WhyRo() {
  const labels = [whySection.headlineShort, ...usps.map((u) => u.title)];

  const cards = [
    <article key="usp-1" className="relative flex h-full flex-col justify-end overflow-hidden rounded-card bg-brand-dark text-white shadow-soft ring-1 ring-white/15">
      <Image src={whySection.image} alt={whySection.imageAlt} fill placeholder="blur" sizes={CARD_SIZES} className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/55 to-transparent" />
      <div className="relative p-5 sm:p-6">
        <p className="text-sm font-medium text-white/70">
          {pad(1)} / {pad(total)}
        </p>
        <h3 className="mt-1 font-display text-[1.375rem] leading-tight font-semibold text-balance lg:text-2xl">{nb(whySection.headline)}</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/85">{nb(whySection.headlineLead)}</p>
      </div>
    </article>,
    ...usps.map((u, i) => {
      const Icon = ICONS[u.icon];
      return (
        <article key={u.title} className="flex h-full flex-col overflow-hidden rounded-card bg-white text-ink shadow-soft">
          <div className="relative min-h-0 flex-1">
            <Image src={u.image} alt={u.alt} fill placeholder="blur" sizes={CARD_SIZES} className="object-cover" />
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Icon width={20} height={20} aria-hidden />
              </span>
              <span className="text-sm font-medium text-muted">
                {pad(i + 2)} / {pad(total)}
              </span>
            </div>
            <h3 className="mt-3 text-lg leading-snug font-semibold">{nb(u.title)}</h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{nb(u.desc)}</p>
          </div>
        </article>
      );
    }),
  ];

  return (
    <section aria-labelledby="vi-sao-title" className="bg-brand py-16 text-white lg:py-26 motion-safe:lg:py-0">
      <div className="container-x">
        <CardDeck
          header={<SectionHeading id="vi-sao-title" {...whySection} tone="dark" className="lg:mb-8!" />}

          labels={labels}
          cards={cards}
          listLabel="Lý do chọn Rô Studio"
        />
      </div>
    </section>
  );
}
