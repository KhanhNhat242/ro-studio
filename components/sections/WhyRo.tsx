import Image from "next/image";
import BookButton from "@/components/ui/BookButton";
import CountUp from "@/components/ui/CountUp";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRightIcon, CameraIcon, FacebookIcon, ImageIcon, InfinityIcon, PinIcon, ShirtIcon, TagIcon } from "@/components/ui/Icons";
import { contact, usps, whySection, type UspIcon } from "@/lib/site-data";
import { nb } from "@/lib/text";

const ICONS: Record<UspIcon, typeof PinIcon> = {
  pin: PinIcon,
  tag: TagIcon,
  infinity: InfinityIcon,
  image: ImageIcon,
  shirt: ShirtIcon,
  camera: CameraIcon,
};

/**
 * "Vì sao chọn Rô" — lưới bento trên nền xanh rêu.
 * Ô lớn nhất (2×2 trên desktop) là USP #1 "Phim trường… số 1" kèm ảnh + 16K+ người theo dõi;
 * 6 USP còn lại là danh sách có đường kẻ (không đóng khung từng thẻ), 2 mục cuối trải rộng để lấp kín lưới 4 cột.
 * Nút đỏ nằm trên nền xanh → có viền trắng 2px (quy tắc màu §6).
 */
export default function WhyRo() {
  return (
    <section aria-labelledby="vi-sao-title" className="bg-brand py-16 text-white lg:py-26">
      <div className="container-x">
        <SectionHeading id="vi-sao-title" {...whySection} tone="dark" />

        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-8">
          {/* Ô lớn — USP #1 */}
          <li data-reveal="up" className="sm:col-span-2 lg:row-span-2 lg:mr-2">
            <article className="relative flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-card ring-1 ring-white/15 lg:min-h-[30rem]">
              <Image
                src={whySection.image}
                alt={whySection.imageAlt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="reveal-zoom object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent" />

              <a
                href={contact.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 left-4 flex items-center gap-2.5 rounded-2xl bg-white py-2 pr-4 pl-2 text-ink shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-brand text-white">
                  <FacebookIcon width={18} height={18} />
                </span>
                <span className="leading-tight">
                  <CountUp value={contact.followers} className="block font-display text-xl font-semibold text-brand" />
                  <span className="block text-xs text-muted">{whySection.followersLabel}</span>
                </span>
              </a>

              <div className="relative p-5 sm:p-6 lg:p-8">
                <h3 className="font-display text-2xl leading-tight font-semibold sm:text-[1.75rem] lg:text-3xl">
                  {nb(whySection.headline)}
                </h3>
                <p className="measure mt-2 text-[0.9375rem] leading-relaxed text-white/85">{nb(whySection.headlineLead)}</p>
                <BookButton className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[0.9375rem] font-semibold text-white ring-2 ring-white transition-colors duration-200 hover:bg-accent-dark">
                  {whySection.cta}
                  <ArrowRightIcon width={16} height={16} />
                </BookButton>
              </div>
            </article>
          </li>

          {usps.map((u, i) => {
            const Icon = ICONS[u.icon];
            const wide = i >= 4; // 2 mục cuối trải 2 cột trên desktop
            return (
              <li
                key={u.title}
                data-reveal="up"
                style={{ "--reveal-delay": `${(i % 2) * 80 + Math.floor(i / 2) * 60}ms` } as React.CSSProperties}
                className={`flex gap-3.5 border-t border-white/20 pt-5 lg:pt-6 ${wide ? "lg:col-span-2" : ""}`}
              >
                <Icon width={22} height={22} className="mt-0.5 shrink-0 text-white/70" aria-hidden />
                <div className="min-w-0">
                  <h3 className="text-lg leading-snug font-semibold">{nb(u.title)}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-white/80">{nb(u.desc)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
