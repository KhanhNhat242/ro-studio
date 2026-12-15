"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue, type PanInfo } from "motion/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

export type StackedSlide = {
  image: StaticImageData;
  alt: string;
  title: string;
  desc: string;
};

/** Khớp với variant `pin` trong globals.css */
const PIN_QUERY = "(prefers-reduced-motion: no-preference) and (min-height: 32rem)";
const SPRING = { type: "spring", stiffness: 170, damping: 28 } as const;
const ROTATE = 9;
const SCALE_STEP = 0.1;
/** Ảnh ngang bị cắt theo khổ dọc của thẻ nên bề rộng thật lớn gấp đôi thẻ → cần khai lớn hơn để không mờ */
const cardSizes = (img: StaticImageData) =>
  img.width > img.height ? "(min-width: 1024px) 720px, 630px" : "(min-width: 1024px) 340px, 290px";

const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Khoảng cách ngắn nhất (có dấu) từ vị trí p tới thẻ index trên vòng tròn n thẻ */
const ringOffset = (index: number, p: number, n: number) => {
  const d = mod(index - p, n);
  return d > n / 2 ? d - n : d;
};

/**
 * Carousel xếp chồng hình quạt, lặp vòng (chuyển từ carousel-07 của 21st.dev; bỏ shadcn, dùng token + next/image).
 * Kéo/vuốt ngang có quán tính, bấm thẻ bên cạnh, nút trước/sau, chấm chỉ vị trí, phím ←/→.
 * Cuộn trang (variant `pin`): khối được ghim dưới header trong vùng cao thêm 55svh mỗi thẻ; cuộn qua mỗi nấc thì chuyển một thẻ,
 * hết thẻ cuối trang mới cuộn tiếp. Kéo/bấm thì đưa luôn vị trí cuộn tới nấc tương ứng (khối đang ghim nên không thấy trang nhảy).
 * Màn hình quá thấp hoặc giảm chuyển động: không ghim, chỉ kéo/bấm.
 * Kích thước thẻ và khoảng cách đặt bằng CSS (--card-h, --sx, --sy) nên đúng ngay từ lần render đầu ở mọi khổ màn hình.
 */
export default function StackedCarousel({ slides, label, header }: { slides: readonly StackedSlide[]; label: string; header: ReactNode }) {
  const total = slides.length;
  const progress = useMotionValue(0);
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  /** Đang ở chế độ cuộn để chuyển thẻ */
  const pinned = useRef(false);
  /** Nấc cuộn hiện tại */
  const stop = useRef(0);
  const panStart = useRef(0);
  const panned = useRef(false);
  const [active, setActive] = useState(0);

  useMotionValueEvent(progress, "change", (p) => setActive(mod(Math.round(p), total)));

  /** Vùng cuộn: vị trí bắt đầu (so với trang) và quãng cuộn khi đang ghim */
  const range = () => {
    const track = trackRef.current!;
    const sticky = stickyRef.current!;
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    const rect = track.getBoundingClientRect();
    return { start: rect.top + window.scrollY - top, length: rect.height - sticky.offsetHeight };
  };

  useEffect(() => {
    const query = window.matchMedia(PIN_QUERY);
    const currentStop = () => {
      const { start, length } = range();
      const t = length > 0 ? Math.min(Math.max((window.scrollY - start) / length, 0), 1) : 0;
      return Math.round(t * (total - 1));
    };
    const onScroll = () => {
      const next = currentStop();
      if (next === stop.current) return;
      stop.current = next;
      animate(progress, next, SPRING);
    };
    const sync = () => {
      pinned.current = query.matches;
      window.removeEventListener("scroll", onScroll);
      if (!query.matches) return;
      stop.current = currentStop();
      progress.jump(stop.current);
      window.addEventListener("scroll", onScroll, { passive: true });
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      window.removeEventListener("scroll", onScroll);
      query.removeEventListener("change", sync);
    };
  }, [progress, total]);

  const goTo = (target: number) => {
    if (pinned.current) {
      // Vị trí cuộn chỉ có nấc 0 … n−1 nên không lặp vòng
      target = Math.min(Math.max(target, 0), total - 1);
      stop.current = target;
      const { start, length } = range();
      window.scrollTo({ top: start + (target / (total - 1)) * length, behavior: "instant" });
    }
    animate(progress, target, reduced ? { duration: 0 } : SPRING);
  };
  const step = (d: number) => goTo(Math.round(progress.get()) + d);
  const select = (index: number) => {
    const from = Math.round(progress.get());
    goTo(pinned.current ? index : from + ringOffset(index, from, total));
  };

  /** Quãng kéo (px) ứng với một thẻ */
  const unit = () => Math.min(250, (stageRef.current?.offsetWidth ?? 800) * 0.45);

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const shift = Math.round(-info.offset.x / unit() - info.velocity.x / (unit() * 3.5));
    goTo(Math.round(panStart.current) + Math.max(-3, Math.min(3, shift)));
  };

  return (
    <div ref={trackRef} style={{ "--count": total } as CSSProperties} className="pin:h-[calc(100svh-var(--header-h)+(var(--count)-1)*55svh)]">
      <div
        ref={stickyRef}
        className="[--card-base:23rem] [--card-h:var(--card-base)] sm:[--card-base:26rem] lg:[--card-base:30rem] pin:sticky pin:top-(--header-h) pin:flex pin:h-[calc(100svh-var(--header-h))] pin:flex-col pin:justify-center pin:[--card-h:min(var(--card-base),calc(100svh-var(--header-h)-11.5rem))]"
      >
        <div className="container-x">{header}</div>
        <div
          data-reveal="up"
          role="group"
          aria-roledescription="carousel"
          aria-label={label}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
          }}
        >
          <motion.div
            ref={stageRef}
            onPointerDownCapture={() => {
              panned.current = false;
            }}
            onPanStart={() => {
              panned.current = true;
              progress.stop();
              panStart.current = progress.get();
            }}
            onPan={(_, info) => progress.set(panStart.current - info.offset.x / unit())}
            onPanEnd={onPanEnd}
            className="relative isolate flex h-[calc(var(--card-h)*1.2)] w-full cursor-grab touch-pan-y items-center justify-center overflow-x-clip select-none [--sx:calc(var(--card-h)*0.33)] [--sy:calc(var(--card-h)*0.05)] active:cursor-grabbing sm:[--sx:calc(var(--card-h)*0.4)] sm:[--sy:calc(var(--card-h)*0.065)] lg:[--sx:calc(var(--card-h)*0.5)] lg:[--sy:calc(var(--card-h)*0.075)] pin:h-[calc(var(--card-h)+1rem)]"
          >
            {slides.map((slide, i) => (
              <Card
                key={slide.title}
                slide={slide}
                index={i}
                total={total}
                progress={progress}
                active={i === active}
                onSelect={() => {
                  if (!panned.current) select(i);
                }}
              />
            ))}
          </motion.div>

          <div className="mt-2 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Lý do trước"
              className="flex size-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-brand focus-visible:outline-white"
            >
              <ChevronLeftIcon width={22} height={22} />
            </button>
            <div className="flex">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => select(i)}
                  aria-label={`Xem: ${slide.title}`}
                  aria-current={i === active ? "true" : undefined}
                  className="group flex h-11 items-center px-1.5 focus-visible:outline-white"
                >
                  <span className={`h-2 rounded-full transition-[width,background-color] duration-300 ${i === active ? "w-7 bg-white" : "w-2 bg-white/40 group-hover:bg-white/70"}`} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Lý do tiếp theo"
              className="flex size-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-brand focus-visible:outline-white"
            >
              <ChevronRightIcon width={22} height={22} />
            </button>
          </div>
          <p aria-live="polite" className="sr-only">{`${active + 1} / ${total}: ${slides[active].title}`}</p>
        </div>
      </div>
    </div>
  );
}

type CardProps = {
  slide: StackedSlide;
  index: number;
  total: number;
  progress: MotionValue<number>;
  active: boolean;
  onSelect: () => void;
};

function Card({ slide, index, total, progress, active, onSelect }: CardProps) {
  const offset = useTransform(progress, (p) => ringOffset(index, p, total));
  const transform = useTransform(
    offset,
    (o) =>
      `translate(calc(${o} * var(--sx)), calc(${Math.abs(o)} * var(--sy))) rotate(${o * ROTATE}deg) scale(${1 - Math.abs(o) * SCALE_STEP})`,
  );
  // Thẻ mờ hẳn ở mép vòng → nhảy từ đầu này sang đầu kia không bị thấy
  const opacity = useTransform(offset, [-total / 2, -total / 2 + 0.5, total / 2 - 0.5, total / 2], [0, 1, 1, 0]);
  const zIndex = useTransform(offset, (o) => Math.round(100 - Math.abs(o) * 10));
  const shade = useTransform(offset, [-2, -0.5, 0, 0.5, 2], [0.6, 0.3, 0, 0.3, 0.6]);
  const textOpacity = useTransform(offset, [-0.5, 0, 0.5], [0, 1, 0]);

  return (
    <motion.article
      aria-hidden={!active}
      onClick={onSelect}
      style={{ transform, opacity, zIndex }}
      className={`group absolute h-(--card-h) w-[calc(var(--card-h)*0.7)] overflow-hidden rounded-2xl bg-brand-dark text-white shadow-soft ring-1 ring-white/15 will-change-transform ${active ? "" : "cursor-pointer"}`}
    >
      <Image
        src={slide.image}
        alt={slide.alt}
        fill
        draggable={false}
        placeholder="blur"
        quality={90}
        sizes={cardSizes(slide.image)}
        className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
      />
      <motion.div aria-hidden style={{ opacity: shade }} className="absolute inset-0 bg-brand-dark" />
      <motion.div aria-hidden style={{ opacity: textOpacity }} className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 via-35% to-transparent to-65%" />

      <motion.div style={{ opacity: textOpacity }} className="absolute inset-x-0 bottom-0 p-[calc(var(--card-h)*0.05)]">
        <h3 className="font-display text-[clamp(1.0625rem,calc(var(--card-h)*0.052),1.5rem)] leading-tight font-semibold text-balance">{slide.title}</h3>
        <p className="mt-1.5 text-[clamp(0.8125rem,calc(var(--card-h)*0.038),0.9375rem)] leading-normal text-white/90">{slide.desc}</p>
      </motion.div>
    </motion.article>
  );
}
