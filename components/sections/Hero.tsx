import Image from "next/image";
import BookButton from "@/components/ui/BookButton";
import { PhoneIcon } from "@/components/ui/Icons";
import ShinyText from "@/components/ui/ShinyText";
import { contact, hero, services } from "@/lib/site-data";
import { nb } from "@/lib/text";

/**
 * Hero 3 vùng — vừa 1 màn hình (trừ header), màn hình ≥1680px tối đa 44rem (app/page.tsx).
 * Trái: nền xanh rêu đậm + ảnh gia đình 4 người (desktop: ảnh nằm nửa phải, mờ dần sang trái; khối chữ căn giữa theo chiều dọc).
 *   Chữ trắng + CTA (nút đỏ có viền trắng vì nằm trên nền tối — §6).
 * Giữa: dải ảnh nghiêng kiểu cuộn phim, tự cuộn từ trên xuống; hover thì dừng (tắt khi giảm chuyển động).
 * Phải: khối trắng ~30% chiều ngang (--hero-panel): tiêu đề + 5 dịch vụ (hover: gạch chân chạy từ trái sang phải).
 * Mobile: xếp dọc — khối ảnh + chữ, hàng ảnh cuộn ngang, khối trắng.
 */
export default function Hero() {
  const t = hero.titleLines;
  const strip = [...services, ...services]; // 2 bản nối tiếp để cuộn lặp liền mạch

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex flex-1 flex-col overflow-hidden bg-surface lg:grid lg:grid-cols-[minmax(0,1fr)_var(--hero-panel)]"
    >
      {/* ---------- Vùng trái: ảnh + chữ ---------- */}
      <div className="relative isolate flex min-h-[30rem] items-end bg-brand-dark text-white sm:min-h-[34rem] lg:min-h-0 lg:items-center">
        <div className="absolute inset-0 -z-20 lg:right-20 lg:left-[36%]">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-[50%_45%]"
          />
          {/* Desktop: mép trái ảnh tan vào nền xanh */}
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-brand-dark via-brand-dark/20 via-30% to-transparent lg:block" />
          {/* Desktop: đáy ảnh tan vào nền xanh → chuyển mượt sang section ưu đãi bên dưới */}
          <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-t from-brand-dark to-transparent to-30% lg:block" />
        </div>
        {/* Mobile: lớp tối từ dưới lên để chữ trắng dễ đọc */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-dark from-30% via-brand-dark/70 to-brand-dark/10 lg:hidden" />

        <div className="w-full px-(--gutter) pt-24 pb-14 lg:max-w-[34rem] lg:box-content lg:py-12 lg:pr-0">
          <h1
            id="hero-title"
            className="hero-in mt-3 font-display text-[2rem] leading-[1.14] font-semibold tracking-[-0.015em] text-balance [--d:80ms] min-[400px]:text-[2.125rem] sm:text-5xl lg:mt-4 lg:text-[clamp(2.5rem,min(3.6vw,6.2svh),3.5rem)]"
          >
            <ShinyText
              color="color-mix(in srgb, var(--color-surface) 80%, var(--color-brand-dark))"
              shineColor="var(--color-surface)"
              speed={3}
              delay={2.5}
              glow={0.35}
            >
              {t.pre} <span className="inline-block italic">{t.highlight}</span> <span className="whitespace-nowrap">{t.mid}</span>{" "}
              <span className="whitespace-nowrap">{t.post}</span>
            </ShinyText>
          </h1>

          <p className="hero-in mt-4 text-[0.9375rem] leading-relaxed text-white/85 [--d:160ms] sm:text-base lg:mt-5 lg:text-[1.0625rem]">
            {nb(hero.lead)}
          </p>

          <div className="hero-in mt-6 flex flex-wrap items-center gap-2.5 [--d:240ms] sm:gap-3 lg:mt-8">
            <BookButton className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-[0.9375rem] font-semibold whitespace-nowrap text-white ring-2 ring-white transition-colors hover:bg-accent-dark lg:h-13 lg:px-7">
              {hero.primaryCta}
            </BookButton>
            <a
              href={contact.phoneHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-white/80 px-5 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors hover:bg-white hover:text-brand lg:h-13"
            >
              <PhoneIcon width={18} height={18} />
              Gọi {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* ---------- Dải ảnh nghiêng tự cuộn (desktop) — sát mép khối trắng ---------- */}
      <div
        aria-hidden
        className="strip-pause absolute inset-y-[-14%] right-[calc(var(--hero-panel)-0.5rem)] z-10 hidden w-[clamp(9rem,12vw,11.5rem)] rotate-[9deg] overflow-hidden bg-white shadow-soft lg:block"
      >
        <div className="strip-down flex flex-col px-3">
          {strip.map((s, i) => (
            <div key={i} className="relative mb-3 aspect-[4/5] shrink-0 overflow-hidden rounded-lg bg-cream">
              <Image src={s.image} alt="" fill sizes="12vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Hàng ảnh (mobile) ---------- */}
      <ul
        aria-label="Ảnh các dịch vụ của Rô Studio"
        className="no-scrollbar relative z-10 -mt-8 flex gap-3 overflow-x-auto px-(--gutter) pb-1 lg:hidden"
      >
        {services.map((s) => (
          <li key={s.id} className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-lg border-4 border-white bg-cream shadow-soft sm:w-28">
            <Image src={s.image} alt={s.alt} fill sizes="112px" className="object-cover" />
          </li>
        ))}
      </ul>

      {/* ---------- Vùng phải: khối trắng (~30% desktop) ---------- */}
      <div className="flex flex-col justify-center px-(--gutter) pt-8 pb-12 lg:py-12 lg:pr-(--gutter) lg:pl-12">
        <h2 className="hero-in font-display text-[1.75rem] leading-[1.1] font-semibold tracking-[-0.01em] text-balance text-brand [--d:200ms] sm:text-4xl lg:text-[clamp(1.75rem,2.8vw,2.75rem)]">
          <ShinyText
            text={nb(hero.panelTitle)}
            color="var(--color-brand)"
            shineColor="color-mix(in srgb, var(--color-brand) 35%, var(--color-surface))"
            speed={3}
            delay={3.5}
          />
        </h2>

        <ul className="hero-in mt-5 border-t border-line [--d:280ms] lg:mt-6">
          {services.map((s) => (
            <li key={s.id} className="border-b border-line">
              <a
                href="#dich-vu"
                className="group relative flex min-h-11 items-center py-2 text-[0.9375rem] leading-snug font-medium text-ink transition-colors duration-300 hover:text-brand focus-visible:text-brand"
              >
                {nb(s.title)}
                {/* Gạch chân chạy từ trái sang phải khi hover/focus */}
                <span
                  aria-hidden
                  className="absolute -bottom-px left-0 h-0.5 w-full origin-left scale-x-0 bg-brand transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
