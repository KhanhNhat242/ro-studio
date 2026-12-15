import Image from "next/image";
import BookButton from "@/components/ui/BookButton";
import { Sprig, Wildflower } from "@/components/ui/Botanical";
import HeroPhoto from "@/components/ui/HeroPhoto";
import { PhoneIcon } from "@/components/ui/Icons";
import ShinyText from "@/components/ui/ShinyText";
import { contact, hero } from "@/lib/site-data";
import { nb } from "@/lib/text";

/**
 * Hero kiểu thiệp — vừa 1 màn hình (trừ header), màn hình ≥1680px tối đa 44rem (app/page.tsx).
 * Trái: ảnh gia đình hình tròn trong khung viền mảnh (ảnh lướt theo chuột, khung đứng yên — HeroPhoto).
 * Phải: chữ căn giữa — dòng nhỏ in hoa · cụm chữ viết tay lớn · dòng serif · mô tả · CTA.
 * Trang trí: hoa lá nét mảnh quanh khung và góc phải, đường kẻ mảnh ở đáy. Mobile: xếp dọc, ảnh trên chữ dưới.
 */
export default function   Hero() {
  const t = hero.titleLines;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex flex-1 items-center overflow-hidden bg-cream">
      <div className="container-x grid items-center gap-9 pt-10 pb-16 lg:grid-cols-2 lg:gap-14 lg:py-12">
        {/* ---------- Ảnh tròn + khung ---------- */}
        <div className="hero-in relative mx-auto aspect-square w-[min(78vw,24rem)] lg:w-[min(100%,calc(100svh-var(--header-h)-7rem),36rem)]">
          <div className="absolute -top-[5%] -right-[9%] -z-10 w-[27%] rotate-[38deg] text-brand/55">
            <Sprig className="deco-float w-full" />
          </div>
          <HeroPhoto>
            {/* Phóng ảnh ngang vào nhóm người để gương mặt đủ lớn trong khung tròn */}
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              preload
              placeholder="blur"
              quality={90}
              sizes="(min-width: 1024px) 75vw, 150vw"
              className="origin-[50%_28%] scale-[1.3] object-cover object-[52%_50%]"
            />
          </HeroPhoto>
          <div className="pointer-events-none absolute -bottom-[3%] -left-[7%] w-[25%] -rotate-[24deg] text-brand/55">
            <Wildflower className="deco-float w-full [animation-delay:-4s]" />
          </div>
        </div>

        {/* ---------- Chữ ---------- */}
        <div className="relative text-center">
          <h1 id="hero-title" className="hero-in text-ink [--d:120ms]">
            <span className="block text-base font-medium tracking-[0.22em] uppercase sm:text-lg lg:text-xl">{t.pre}</span>{" "}
            <span className="mt-2 block font-script text-[clamp(2.75rem,12.5vw,4.75rem)] leading-[1.25] font-semibold whitespace-nowrap lg:mt-3 lg:text-[clamp(3.75rem,5.7vw,5.25rem)]">
              <ShinyText
                text={t.highlight}
                color="var(--color-brand)"
                shineColor="color-mix(in srgb, var(--color-brand) 35%, var(--color-surface))"
                speed={3}
                delay={3}
                className="px-2"
              />
            </span>{" "}

          </h1>

          <p className="hero-in mx-auto mt-5 max-w-[30rem] text-[0.9375rem] leading-relaxed text-muted [--d:220ms] lg:mt-6 lg:text-base">
            <ShinyText
              text={nb(hero.lead)}
              color="var(--color-muted)"
              shineColor="color-mix(in srgb, var(--color-muted) 30%, var(--color-surface))"
              speed={3.5}
              delay={3}
              shineWidth={30}
            />
          </p>

          <div className="hero-in mt-7 flex flex-wrap items-center justify-center gap-3 [--d:320ms] lg:mt-8">
            <BookButton className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-[0.9375rem] font-semibold whitespace-nowrap text-white transition-colors hover:bg-accent-dark lg:h-13">
              {hero.primaryCta}
            </BookButton>
            <a
              href={contact.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-brand px-5 text-[0.9375rem] font-semibold whitespace-nowrap text-brand transition-colors hover:bg-brand hover:text-white lg:h-13"
            >
              <PhoneIcon width={18} height={18} />
              Gọi {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* ---------- Trang trí góc phải + đường kẻ đáy ---------- */}
      <div className="pointer-events-none absolute right-0 bottom-0 -z-10 hidden w-[clamp(8rem,12vw,12rem)] text-brand/45 lg:block">
        <Wildflower className="deco-float w-full [animation-delay:-2s]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-5 -z-10 h-px bg-brand/40" />
    </section>
  );
}
