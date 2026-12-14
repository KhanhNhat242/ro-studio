import Image from "next/image";
import BookButton from "@/components/ui/BookButton";
import { FacebookIcon, PhoneIcon } from "@/components/ui/Icons";
import { contact, hero } from "@/lib/site-data";
import { nb } from "@/lib/text";

/**
 * Hero — vừa đúng 1 màn hình (cùng banner ưu đãi, trừ header).
 * Chữ + CTA bên trái · ảnh đại gia đình bên phải (ảnh bé nhỏ đặt cạnh, không trang trí thêm).
 * Social proof 16K+ là một dòng chữ dưới nút, không phải nhãn nổi chồng lên ảnh.
 */
export default function Hero() {
  const t = hero.titleLines;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative flex flex-1 bg-surface">
      <div className="container-x grid w-full grid-rows-[auto_1fr] gap-7 pt-6 pb-10 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-1 lg:items-center lg:gap-14 lg:py-12 2xl:py-20">
        {/* ---------- Cột chữ ---------- */}
        <div className="flex flex-col">
          <p className="hero-in font-script text-xl leading-none text-brand sm:text-2xl">{hero.kicker}</p>

          <h1
            id="hero-title"
            className="hero-in mt-3 font-display text-[2rem] leading-[1.14] font-semibold tracking-[-0.015em] text-balance text-ink [--d:80ms] min-[400px]:text-[2.125rem] sm:text-5xl lg:mt-4 lg:text-[clamp(2.5rem,min(4.2vw,6.4svh),3.75rem)]"
          >
            {t.pre} <span className="inline-block text-brand italic">{t.highlight}</span>{" "}
            <span className="whitespace-nowrap">{t.mid}</span> <span className="whitespace-nowrap">{t.post}</span>
          </h1>

          <p className="hero-in measure mt-4 text-[0.9375rem] leading-relaxed text-muted [--d:160ms] sm:text-base lg:mt-6 lg:text-lg">
            {nb(hero.lead)}
          </p>

          <div className="hero-in mt-6 grid grid-cols-[auto_1fr] items-center gap-2.5 [--d:240ms] sm:flex sm:gap-3 lg:mt-8">
            <BookButton className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-accent-dark sm:px-6 sm:text-[0.9375rem] lg:h-14 lg:px-8 lg:text-base">
              {hero.primaryCta}
            </BookButton>
            <a
              href={contact.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-brand px-3 text-sm font-semibold whitespace-nowrap text-brand transition-colors hover:bg-brand hover:text-white sm:px-5 sm:text-[0.9375rem] lg:h-14 lg:px-7 lg:text-base"
            >
              <PhoneIcon width={18} height={18} />
              Gọi {contact.phoneDisplay}
            </a>
          </div>

          <a
            href={contact.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-in mt-5 inline-flex min-h-11 items-center gap-2 self-start text-sm text-muted [--d:320ms] hover:text-brand lg:mt-6"
          >
            <FacebookIcon width={18} height={18} className="text-brand" />
            <span>
              <strong className="font-semibold text-ink">{contact.followers}</strong> {hero.followersBadge}
            </span>
          </a>
        </div>

        {/* ---------- Cột ảnh ---------- */}
        <div className="hero-in relative min-h-56 [--d:120ms] lg:min-h-0">
          <div className="relative h-full overflow-hidden rounded-card bg-cream lg:aspect-[7/5] lg:h-auto">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>

          {/* Ảnh bé — đặt thẳng ở góc, viền trắng tách khỏi ảnh lớn */}
          <div className="absolute bottom-3 left-3 w-[24%] max-w-32 overflow-hidden rounded-xl border-4 border-white sm:max-w-40 lg:-bottom-8 lg:-left-8 lg:w-[28%] lg:max-w-none">
            <div className="relative aspect-[4/5]">
              <Image
                src={hero.inset}
                alt={hero.insetAlt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 16vw, 25vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
