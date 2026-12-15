"use client";

import { useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

/** Chỉ "bay" trên desktop có chuột và khi không bật giảm chuyển động */
const FLY_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const subscribeFly = (cb: () => void) => {
  const mq = window.matchMedia(FLY_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getFly = () => window.matchMedia(FLY_QUERY).matches;

/** stagger: xếp so le, nghiêng · columns: thẳng hàng, 2 cột bằng nhau (vé nhỏ hơn nên phóng nhiều hơn) */
const LAYOUT = {
  stagger: {
    scale: 1.12,
    tilt: [-5, 4],
    wrap: "flex max-w-md flex-col gap-14 sm:max-w-2xl lg:max-w-6xl lg:gap-0",
    slots: ["lg:w-[min(46rem,74%)]", "lg:mt-3 lg:ml-auto lg:w-[min(46rem,74%)] xl:-mt-2"],
    /* Lệch pha để hai vé không nhấp nhô cùng lúc */
    delay: ["", "[animation-delay:-2.6s]"],
  },
  columns: {
    scale: 1.25,
    tilt: [0, 0],
    wrap: "grid max-w-md gap-12 md:max-w-none md:grid-cols-2 md:gap-6 lg:gap-7",
    slots: ["", ""],
    /* Cùng pha (và không lắc nghiêng: --bob-tilt 0) để hai vé luôn thẳng hàng */
    delay: ["", ""],
  },
};

/** Vị trí, độ mờ, tốc độ từng lớp gợn sóng */
const WAVES = [
  "top-[4%] opacity-[0.07]",
  "top-[26%] opacity-10 [animation-direction:reverse] [animation-duration:19s]",
  "top-[50%] opacity-[0.12] [animation-duration:16s]",
  "top-[74%] opacity-[0.14] [animation-direction:reverse] [animation-duration:12s]",
  "top-[90%] opacity-[0.16] [animation-duration:10s]",
];

type Props = {
  /** Dùng đặt id cho hoạ tiết sóng — không trùng trong trang */
  id: string;
  tickets: readonly [ReactNode, ReactNode];
  /** Nền section: tối → sóng trắng; sáng → sóng xanh rêu */
  tone: "dark" | "light";
  layout: keyof typeof LAYOUT;
};

/**
 * Hai tấm vé bồng bềnh trên "mặt nước" (gợn sóng nền).
 * Desktop có chuột: hover/focus thì vé xoay thẳng, phóng nhẹ và bay ra chính giữa màn hình, vé còn lại mờ đi.
 * Vùng nhận hover là khung đứng yên (slot) nên vé di chuyển không làm mất hover.
 * Phần tử cha không được tạo stacking context (isolate, transform…) để vé bay lên trên các section khác.
 */
export default function FloatingTickets({ id, tickets, tone, layout }: Props) {
  const { scale, tilt, wrap, slots: slotClass, delay: delays } = LAYOUT[layout];
  const canFly = useSyncExternalStore(subscribeFly, getFly, () => false);
  const [lifted, setLifted] = useState<number | null>(null);
  const [delta, setDelta] = useState({ dx: 0, dy: 0 });
  const slots = useRef<(HTMLDivElement | null)[]>([]);

  const lift = (i: number) => {
    const slot = slots.current[i];
    if (slot && canFly) {
      const r = slot.getBoundingClientRect();
      const headerH = document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      const vh = window.innerHeight;
      let dy = vh / 2 - (r.top + r.height / 2);
      // Màn hình thấp: giữ vé (đã phóng to) nằm dưới header
      const top = vh / 2 - (r.height * scale) / 2;
      if (top < headerH + 12) dy += headerH + 12 - top;
      setDelta({ dx: document.documentElement.clientWidth / 2 - (r.left + r.width / 2), dy });
    }
    setLifted(i);
  };
  const drop = (i: number) => setLifted((cur) => (cur === i ? null : cur));

  return (
    <div className="relative">
      {/* Gợn sóng mặt nước: mỗi lớp trôi một tốc độ/hướng */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -inset-y-8 left-1/2 w-screen -translate-x-1/2 overflow-hidden ${tone === "dark" ? "text-white" : "text-brand"}`}
      >
        {WAVES.map((w, i) => (
          <svg key={i} className={`water-drift absolute left-0 h-6 w-[calc(100%+240px)] ${w}`}>
            <defs>
              <pattern id={`${id}-wave-${i}`} width="240" height="24" patternUnits="userSpaceOnUse">
                <path d="M0 12C40 2 80 2 120 12S200 22 240 12" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="100%" height="24" fill={`url(#${id}-wave-${i})`} />
          </svg>
        ))}
      </div>

      <div className={`mx-auto ${wrap}`}>
        {tickets.map((ticket, i) => {
          const up = lifted === i && canFly;
          const delay = delays[i];
          return (
            <div
              key={i}
              ref={(el) => {
                slots.current[i] = el;
              }}
              onPointerEnter={() => lift(i)}
              onPointerLeave={() => drop(i)}
              onFocus={() => lift(i)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) drop(i);
              }}
              className={`relative w-full ${slotClass[i]} ${up ? "z-40" : "z-10"}`}
            >
              {/* Bóng trên mặt nước — ẩn khi vé bay lên */}
              <div aria-hidden className={`pointer-events-none absolute inset-x-[6%] -bottom-7 h-9 transition-opacity duration-500 ${up ? "opacity-0" : tone === "dark" ? "" : "opacity-40"}`}>
                <div className={`water-shadow h-full rounded-[50%] bg-brand-dark blur-xl ${delay}`} />
              </div>
              <div
                style={{
                  transform: up
                    ? `translate(${delta.dx}px, ${delta.dy}px) rotate(0deg) scale(${scale})`
                    : `rotate(${canFly ? tilt[i] : tilt[i] / 4}deg)`,
                }}
                className={`h-full transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.3,1.25,0.5,1)] will-change-transform motion-reduce:transition-none ${
                  lifted !== null && lifted !== i && canFly ? "opacity-50" : ""
                }`}
              >
                {/* Lớp bồng bềnh tách riêng để không đụng transform nghiêng/bay; khi bay ra giữa thì biên độ giảm còn 15% */}
                <div
                  style={{ "--bob": up ? 0.15 : 1, "--bob-tilt": layout === "columns" ? 0 : 1 } as CSSProperties}
                  className={`water-bob h-full drop-shadow-[0_14px_18px_color-mix(in_srgb,var(--color-ink)_40%,transparent)] ${delay}`}
                >
                  {ticket}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
