"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const DESKTOP_QUERY = "(min-width: 64rem)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Biến đổi của thẻ thứ i khi vị trí cuộn của chồng thẻ là `position` (0 → n-1).
 * d = i - position: d < 0 là thẻ đang trượt xuống rời đi, d ≥ 0 là thẻ còn trong chồng.
 */
function cardStyle(index: number, position: number) {
  const d = index - position;
  if (d < 0) {
    // Thẻ rời đi: giữ rõ tới 60% quãng đường rồi mới mờ hẳn
    const e = Math.min(-d, 1);
    return {
      transform: `translate3d(0, ${e * 120}%, 0) rotate(${e * 8}deg)`,
      opacity: e < 0.6 ? 1 : Math.max(0, 1 - (e - 0.6) / 0.4),
      filter: "none",
    };
  }
  // Thẻ trong chồng: lệch và xoay dần về sau, tối nhẹ theo độ sâu; từ lớp thứ 3 trở đi ẩn
  const depth = Math.min(d, 3);
  return {
    transform: `translate3d(${depth * 26}px, ${-depth * 18}px, 0) rotate(${depth * 5}deg) scale(${1 - depth * 0.05})`,
    opacity: d <= 2.4 ? 1 : Math.max(0, (3 - d) / 0.6),
    filter: `brightness(${1 - depth * 0.12})`,
  };
}

function cssVars(index: number, position: number): CSSProperties {
  const { transform, opacity, filter } = cardStyle(index, position);
  return { "--card-tf": transform, "--card-op": String(opacity), "--card-filter": filter } as CSSProperties;
}

type Props = {
  /** Tiêu đề section (cột trái) */
  header: ReactNode;
  /** Nút hành động dưới danh sách điều hướng */
  footer?: ReactNode;
  /** Nhãn ngắn của từng thẻ — dùng cho danh sách điều hướng bên trái */
  labels: readonly string[];
  /** Nội dung từng thẻ (render sẵn ở Server Component) */
  cards: readonly ReactNode[];
  /** Nhãn của danh sách thẻ cho trình đọc màn hình */
  listLabel: string;
};

/**
 * Chồng thẻ cuộn dùng chung.
 * Desktop (≥ 1024px, cho phép chuyển động): cột trái (tiêu đề + danh sách) và cột phải (chồng thẻ) cùng dính
 * trong vùng cuộn cao n × 70svh; tiến độ cuộn quyết định thẻ nào nằm trên cùng.
 * Mobile và prefers-reduced-motion: thẻ xếp thành hàng ngang cuộn-chạm (scroll-snap).
 * Toàn bộ trạng thái ban đầu do CSS quyết định (motion-safe:lg:*) nên không nhảy bố cục khi hydrate.
 */
export default function CardDeck({ header, footer, labels, cards, listLabel }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [interactive, setInteractive] = useState(false);
  const count = cards.length;

  /** Khoảng cách từ đỉnh màn hình tới vùng dính (= chiều cao header) */
  const offset = () => (stickyRef.current ? parseFloat(getComputedStyle(stickyRef.current).top) || 0 : 0);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reduced = window.matchMedia(REDUCED_QUERY);
    let frame = 0;

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const top = offset();
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - (window.innerHeight - top);
      const progress = scrollable > 0 ? Math.min(Math.max((top - rect.top) / scrollable, 0), 1) : 0;
      const position = progress * (count - 1);
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const { transform, opacity, filter } = cardStyle(index, position);
        card.style.setProperty("--card-tf", transform);
        card.style.setProperty("--card-op", String(opacity));
        card.style.setProperty("--card-filter", filter);
      });
      const next = Math.min(Math.round(position), count - 1);
      setActive((current) => (next === current ? current : next));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const sync = () => {
      const enabled = desktop.matches && !reduced.matches;
      setInteractive(enabled);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (enabled) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        update();
      }
    };

    sync();
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [count]);

  /** Cuộn tới vị trí để thẻ thứ index nằm trên cùng */
  function goTo(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const top = offset();
    const rect = section.getBoundingClientRect();
    const scrollable = rect.height - (window.innerHeight - top);
    const target = window.scrollY + rect.top - top + (index / (count - 1)) * scrollable + 1;
    window.scrollTo({ top: target, behavior: window.matchMedia(REDUCED_QUERY).matches ? "auto" : "smooth" });
  }

  return (
    <div
      ref={sectionRef}
      style={{ "--deck-count": count } as CSSProperties}
      className="motion-safe:lg:h-[calc(var(--deck-count)*70svh)]"
    >
      <div
        ref={stickyRef}
        className="grid gap-8 lg:top-(--header-h) lg:grid-cols-12 lg:gap-8 motion-safe:lg:sticky motion-safe:lg:h-[calc(100svh-var(--header-h))] motion-safe:lg:items-center"
      >
        {/* Cột trái: tiêu đề + danh sách điều hướng */}
        <div className="lg:col-span-5">
          {header}
          <ol className="hidden border-t border-white/20 motion-safe:lg:block">
            {labels.map((label, index) => {
              const isActive = index === active;
              return (
                <li key={label} className="border-b border-white/20">
                  <button
                    type="button"
                    onClick={() => goTo(index)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex min-h-12 w-full items-center gap-4 text-left text-[1.0625rem] transition-colors duration-200 ${
                      isActive ? "font-semibold text-white" : "text-white/65 hover:text-white"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`h-0.5 shrink-0 rounded-full transition-[width,background-color] duration-300 ${
                        isActive ? "w-8 bg-white" : "w-3 bg-white/35"
                      }`}
                    />
                    {label}
                  </button>
                </li>
              );
            })}
          </ol>
          {footer && <div className="mt-8">{footer}</div>}
        </div>

        {/* Cột phải: chồng thẻ (desktop) / hàng thẻ cuộn ngang (mobile, giảm chuyển động) */}
        <div data-reveal="up" style={{ "--reveal-delay": "150ms" } as CSSProperties} className="min-w-0 lg:col-span-6 lg:col-start-7 motion-safe:lg:flex motion-safe:lg:justify-center">
          <ul
            aria-label={listLabel}
            className="no-scrollbar -mx-(--gutter) flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--gutter) pb-2 lg:mx-0 lg:px-0 motion-safe:lg:relative motion-safe:lg:block motion-safe:lg:h-[min(42rem,calc(100svh-var(--header-h)-5rem))] motion-safe:lg:w-[min(34rem,38vw)] motion-safe:lg:overflow-visible motion-safe:lg:pb-0"
          >
            {cards.map((card, index) => {
              const hidden = interactive && index !== active;
              return (
                <li
                  key={labels[index]}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  inert={hidden}
                  aria-hidden={hidden ? true : undefined}
                  style={{ ...cssVars(index, 0), zIndex: count - index }}
                  className="aspect-[4/5] w-[78%] max-w-[22rem] shrink-0 snap-start sm:w-[45%] lg:w-[30%] motion-safe:lg:absolute motion-safe:lg:inset-0 motion-safe:lg:aspect-auto motion-safe:lg:w-auto motion-safe:lg:max-w-none motion-safe:lg:[filter:var(--card-filter)] motion-safe:lg:[opacity:var(--card-op)] motion-safe:lg:[transform:var(--card-tf)] motion-safe:lg:will-change-transform"
                >
                  {card}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
