import Image from "next/image";
import BookButton from "@/components/ui/BookButton";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { packages, pricingSection, services, servicesSection } from "@/lib/site-data";
import { nb } from "@/lib/text";

/** 5 nhóm dịch vụ — lưới bento: 2 thẻ lớn (gói chủ lực) + 3 thẻ nhỏ; mobile vuốt ngang */
export default function Services() {
  return (
    <section id="dich-vu" aria-labelledby="dich-vu-title" className="bg-cream py-16 lg:py-26">
      <div className="container-x">
        <SectionHeading id="dich-vu-title" {...servicesSection} />

        <ul className="no-scrollbar -mx-(--gutter) flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--gutter) pb-2 md:mx-0 md:grid md:grid-cols-6 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:gap-7">
          {services.map((s, i) => {
            const pkg = packages.find((p) => p.id === s.id);
            const big = i < 2;
            return (
              <li
                key={s.id}
                data-reveal="up"
                style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}
                className={`w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto ${big ? "md:col-span-3" : "md:col-span-2"}`}
              >
                <article
                  className={`group relative flex h-[26rem] flex-col justify-end overflow-hidden rounded-card border border-line bg-brand-dark ${
                    big ? "md:h-[26rem] lg:h-[30rem]" : "md:h-[24rem] lg:h-[26rem]"
                  }`}
                >
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    placeholder="blur"
                    sizes={big ? "(min-width: 768px) 50vw, 80vw" : "(min-width: 768px) 33vw, 80vw"}
                    className="reveal-zoom object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/45 to-transparent"
                  />

                  {/* Giá — đỏ chỉ đặt trên nền trắng (quy tắc màu §6) */}
                  <span
                    className={`absolute top-4 left-4 rounded-full px-3.5 py-1.5 text-sm font-bold ${
                      pkg?.price ? "bg-white text-accent shadow-sm" : "bg-white/90 text-brand"
                    }`}
                  >
                    {pkg?.price ? pkg.price : pricingSection.contactPrice}
                  </span>

                  <div className="relative p-5 text-white lg:p-6">
                    <h3 className="font-display text-xl leading-snug font-semibold lg:text-2xl">{nb(s.title)}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/85">{nb(s.desc)}</p>
                    <BookButton
                      packageId={s.id}
                      ariaLabel={`Đặt lịch ${s.title}`}
                      className="mt-2 -mb-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white underline-offset-4 hover:underline"
                    >
                      Đặt lịch
                      <ArrowRightIcon width={16} height={16} className="transition-transform group-hover:translate-x-1" />
                    </BookButton>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
