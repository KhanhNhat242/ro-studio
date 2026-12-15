"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import type { PackageId } from "@/lib/site-data";
import { nb } from "@/lib/text";

export type ShowcaseItem = {
  id: PackageId;
  title: string;
  desc: string;
  price: string;
  image: StaticImageData;
  alt: string;
  fit?: "contain-right";
};

type Props = {
  header: ReactNode;
  footer?: ReactNode;
  items: readonly ShowcaseItem[];
  /** Chữ trên nút đặt lịch */
  cta: string;
};

const DESKTOP_QUERY = "(min-width: 64rem)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
/** Ảnh lớn desktop rộng ~46–48vw và cao hết section; màn hình dọc thì chiều cao quyết định (ảnh tỉ lệ 2:3) */
const BIG_SIZES = "(min-width: 1024px) max(48vw, 67vh), 90vw";
/** Ảnh hiển thị rất lớn nên nén nhẹ hơn mặc định (75) để giữ nét */
const QUALITY = 90;
const THUMBS = 4;
const TWEEN_MS = 1100;
/** Desktop: mép trái ảnh lớn là đường chéo chạy hết chiều cao — ở mép trên lùi vào CUT_X chiều ngang ảnh */
const CUT_X = 0.33;
/** Hằng thời gian (ms) để ảnh "đuổi theo" vị trí cuộn — tạo quán tính, tránh giật theo từng nấc lăn chuột */
const FOLLOW_MS = 160;

type Rect = { x: number; y: number; w: number; h: number };

const mod = (a: number, n: number) => ((a % n) + n) % n;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpRect = (a: Rect, b: Rect, t: number): Rect => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Ảnh trong ô: mặc định phủ kín; "contain-right" giữ trọn khung hình, căn phải, nền là chính ảnh làm mờ */
function ShowcaseImage({ item, alt, sizes, blur }: { item: ShowcaseItem; alt: string; sizes: string; blur?: boolean }) {
  if (item.fit === "contain-right")
    return (
      <>
        <Image src={item.image} alt="" aria-hidden fill sizes="10vw" className="scale-110 object-cover blur-xl" />
        <Image src={item.image} alt={alt} fill placeholder={blur ? "blur" : "empty"} sizes={sizes} quality={QUALITY} className="object-contain object-right" />
      </>
    );
  return <Image src={item.image} alt={alt} fill placeholder={blur ? "blur" : "empty"} sizes={sizes} quality={QUALITY} className="object-cover object-[50%_30%]" />;
}

/**
 * Carousel dịch vụ: 1 ảnh lớn (bên phải) + dải 4 ảnh nhỏ nằm ngang (bên trái, dưới phần chữ).
 * "Vị trí" p (số thực) quyết định mọi thứ: mỗi phần tử i có ô s = (i − p) mod n.
 *   s = 0 → ảnh lớn · s = 1 → ảnh nhỏ ngoài cùng bên phải · … · s = 4 → ngoài cùng bên trái · s ∈ (4, 5) → trượt vào từ bên trái.
 * Khi p tăng: cả dải trượt sang phải; ảnh ngoài cùng bên phải vừa trượt vừa phóng to thành ảnh lớn, che ảnh lớn cũ
 * (ảnh lớn cũ nằm ở lớp nền bên dưới, đồng thời quay lại đầu dải từ bên trái).
 * Desktop + cho phép chuyển động: p bám theo tiến độ cuộn (có quán tính) trong vùng dính cao n × 100svh. Mobile / giảm chuyển động: bấm ảnh nhỏ hoặc nút.
 * Desktop: ảnh lớn cao hết section, tràn mép phải màn hình, mép trái cắt chéo hết chiều cao (CUT_X).
 */
export default function ServiceShowcase({ header, items }: Props) {
  const n = items.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bigRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const movers = useRef<(HTMLButtonElement | null)[]>([]);
  const unders = useRef<(HTMLDivElement | null)[]>([]);
  const rects = useRef<{ big: Rect; slots: Rect[] } | null>(null);
  const pRef = useRef(0);
  const tween = useRef(0);
  const scrollMode = useRef(false);
  const cutOn = useRef(false);
  const [active, setActive] = useState(0);

  /** Đo vị trí ảnh lớn và 4 ô ảnh nhỏ (so với lớp sân khấu) — chỉ đo lại khi đổi kích thước */
  const measure = useCallback(() => {
    const stage = stageRef.current?.getBoundingClientRect();
    const big = bigRef.current?.getBoundingClientRect();
    if (!stage || !big) return;
    const r = (b: DOMRect): Rect => ({ x: b.left - stage.left, y: b.top - stage.top, w: b.width, h: b.height });
    // slotRefs theo thứ tự DOM trái → phải; ô s = 1 là ngoài cùng bên phải
    const dom = slotRefs.current.map((el) => r(el!.getBoundingClientRect()));
    const slots = [1, 2, 3, 4].map((s) => dom[THUMBS - s]);
    const step = dom.length > 1 ? dom[1].x - dom[0].x : dom[0].w + 12;
    slots.push({ ...slots[3], x: slots[3].x - step }); // ô ảo s = 5 (bên trái, ẩn)
    rects.current = { big: r(big), slots };
  }, []);

  /** Vẽ trạng thái tại vị trí p */
  const render = useCallback(
    (p: number) => {
      pRef.current = p;
      const R = rects.current;
      if (!R) return;
      const at = (s: number): Rect => (s <= 0 ? R.big : R.slots[s - 1]);
      movers.current.forEach((el, i) => {
        if (!el) return;
        const s = mod(i - p, n);
        const lo = Math.floor(s);
        const t = s - lo;
        let rect: Rect;
        let opacity = 1;
        if (lo === 0) rect = lerpRect(R.big, R.slots[0], smooth(t)); // đang phóng to thành ảnh lớn
        else if (lo >= THUMBS) {
          rect = lerpRect(R.slots[3], R.slots[4], t); // trượt vào từ bên trái
          opacity = 1 - t;
        } else rect = lerpRect(at(lo), at(lo + 1), t);
        el.style.transform = `translate3d(${rect.x}px, ${rect.y}px, 0)`;
        el.style.width = `${rect.w}px`;
        el.style.height = `${rect.h}px`;
        el.style.opacity = String(opacity);
        el.style.zIndex = lo === 0 ? "3" : "2";
        if (lo === 0) {
          const k = smooth(t); // 0 = ảnh lớn, 1 = ảnh nhỏ
          if (cutOn.current) {
            // Desktop: ảnh lớn tràn mép phải, mép trái cắt chéo hết chiều cao; khung trắng hiện dần khi thu nhỏ
            const cx = R.big.w * CUT_X * (1 - k);
            el.style.clipPath = `polygon(${cx}px 0, 100% 0, 100% 100%, 0 100%)`;
            el.style.borderRadius = `${lerp(0, 14, k)}px`;
            el.style.boxShadow = `0 0 0 ${lerp(0, 4, k)}px white`;
          } else {
            el.style.clipPath = "";
            el.style.borderRadius = `${lerp(20, 14, k)}px`;
            el.style.boxShadow = "";
          }
        } else {
          el.style.clipPath = "";
          el.style.borderRadius = "14px";
          el.style.boxShadow = "";
        }
        const isBig = s < 0.001 || s > n - 0.001;
        el.tabIndex = isBig || lo >= THUMBS ? -1 : 0;
        el.setAttribute("aria-hidden", isBig || lo >= THUMBS ? "true" : "false");
      });
      // Lớp nền của ảnh lớn = phần tử đang bị che (floor p)
      const base = mod(Math.floor(p + 1e-6), n);
      unders.current.forEach((el, i) => {
        if (el) el.style.opacity = i === base ? "1" : "0";
      });
      const next = mod(Math.round(p), n);
      setActive((cur) => (cur === next ? cur : next));
    },
    [n],
  );

  /** Tiến độ cuộn (desktop) → p, có vùng "dừng" ở mỗi phần tử để đọc chữ */
  const fromScroll = useCallback(() => {
    const root = rootRef.current;
    const sticky = stickyRef.current;
    if (!root || !sticky) return 0;
    const top = parseFloat(getComputedStyle(sticky).top) || 0;
    const rect = root.getBoundingClientRect();
    const scrollable = rect.height - sticky.offsetHeight;
    const progress = scrollable > 0 ? Math.min(Math.max((top - rect.top) / scrollable, 0), 1) : 0;
    const raw = progress * (n - 1);
    const k = Math.min(Math.floor(raw), n - 2);
    const f = Math.min(Math.max((raw - k - 0.12) / 0.76, 0), 1);
    return k + smooth(f);
  }, [n]);

  useLayoutEffect(() => {
    measure();
    render(0);
    // Đã đo xong: hiện lớp động, ẩn ảnh giữ chỗ (qua data-ready, không cần setState)
    stageRef.current?.setAttribute("data-ready", "");
  }, [measure, render]);

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reduced = window.matchMedia(REDUCED_QUERY);
    let frame = 0;
    let last = 0;
    // Vòng lặp quán tính: p tiến dần tới vị trí cuộn (giảm theo hàm mũ), dừng khi đã tới nơi
    const follow = (now: number) => {
      const target = fromScroll();
      const dt = last ? Math.min(now - last, 64) : 16;
      last = now;
      const diff = target - pRef.current;
      if (Math.abs(diff) < 0.0005) {
        render(target);
        frame = 0;
        last = 0;
        return;
      }
      render(pRef.current + diff * (1 - Math.exp(-dt / FOLLOW_MS)));
      frame = requestAnimationFrame(follow);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(follow);
    };
    const sync = () => {
      scrollMode.current = desktop.matches && !reduced.matches;
      cutOn.current = desktop.matches;
      window.removeEventListener("scroll", onScroll);
      measure();
      if (scrollMode.current) {
        window.addEventListener("scroll", onScroll, { passive: true });
        render(fromScroll());
      } else render(Math.round(pRef.current));
    };
    const ro = new ResizeObserver(() => {
      measure();
      render(scrollMode.current ? fromScroll() : pRef.current);
    });
    if (stageRef.current) ro.observe(stageRef.current);
    sync();
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      cancelAnimationFrame(tween.current);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [fromScroll, measure, render]);

  /** Tiến `steps` bước (âm = lùi) */
  function go(steps: number) {
    if (!steps) return;
    if (scrollMode.current) {
      // Desktop: cuộn trang tới vị trí của phần tử đích (0 … n−1, không vòng)
      const target = Math.min(Math.max(Math.round(pRef.current) + steps, 0), n - 1);
      const root = rootRef.current!;
      const sticky = stickyRef.current!;
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const rect = root.getBoundingClientRect();
      const scrollable = rect.height - sticky.offsetHeight;
      const y = window.scrollY + rect.top - top + (target / (n - 1)) * scrollable;
      window.scrollTo({ top: target === 0 ? y : y - 1, behavior: "smooth" });
      return;
    }
    cancelAnimationFrame(tween.current);
    const from = pRef.current;
    const to = Math.round(from) + steps;
    if (window.matchMedia(REDUCED_QUERY).matches) return render(to);
    let start = -1; // mốc thời gian lấy từ khung hình đầu tiên của requestAnimationFrame
    const tick = (now: number) => {
      if (start < 0) start = now;
      const t = Math.min((now - start) / (TWEEN_MS * Math.min(Math.abs(steps), 2)), 1);
      render(lerp(from, to, easeInOut(t)));
      if (t < 1) tween.current = requestAnimationFrame(tick);
    };
    tween.current = requestAnimationFrame(tick);
  }

  const item = items[active];
  const pad = (v: number) => String(v).padStart(2, "0");

  return (
    <div ref={rootRef} style={{ "--count": n } as CSSProperties} className="motion-safe:lg:h-[calc(var(--count)*100svh)]">
      <div
        ref={stickyRef}
        className="lg:top-(--header-h) motion-safe:lg:sticky motion-safe:lg:flex motion-safe:lg:h-[calc(100svh-var(--header-h))] motion-safe:lg:items-center"
      >
        <div ref={stageRef} className="group relative grid w-full gap-6 lg:min-h-[36rem] lg:grid-cols-12 lg:items-center lg:gap-8 motion-safe:lg:h-full">
          {/* ----- Cột trái: tiêu đề · nội dung phần tử đang chọn · dải ảnh nhỏ ----- */}
          <div className="contents lg:col-span-6 lg:flex lg:flex-col lg:py-12">
            <div className="order-1 lg:order-none">{header}</div>

            <div aria-live="polite" className="order-4 min-h-[13.5rem] lg:order-none lg:min-h-[12.5rem]">
              <div key={item.id} className="hero-in">
                <p className="text-sm font-medium text-muted">
                  {pad(active + 1)} / {pad(n)}
                </p>
                <h3 className="mt-1.5 font-display text-2xl leading-snug font-semibold text-ink lg:text-[1.75rem]">{nb(item.title)}</h3>
                <p className="measure mt-2 text-[0.9375rem] leading-relaxed text-muted lg:text-base">{nb(item.desc)}</p>

              </div>
            </div>

            {/* Dải 4 ô ảnh nhỏ (giữ chỗ — ảnh thật là các lớp động bên dưới) + nút trước/sau */}
            <div className="order-3 lg:order-none lg:mt-8">
              <div className="flex gap-3">
                {Array.from({ length: THUMBS }, (_, k) => {
                  const i = THUMBS - k; // k = 0 là ngoài cùng bên trái → ô s = 4
                  return (
                    <div
                      key={k}
                      ref={(el) => {
                        slotRefs.current[k] = el;
                      }}
                      className="relative aspect-[4/5] flex-1 overflow-hidden rounded-[14px] bg-line group-data-ready:bg-transparent"
                    >
                      <span className="group-data-ready:hidden">
                        <ShowcaseImage item={items[i % n]} alt="" sizes="25vw" />
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

          {/* ----- Cột phải: ảnh lớn (lớp nền) ----- */}
          <div
            ref={bigRef}
            className="relative order-2 aspect-[4/5] max-h-[62svh] w-full overflow-hidden rounded-[20px] bg-line sm:mx-auto sm:max-w-md lg:absolute lg:inset-y-0 lg:right-[calc(50%-50vw)] lg:left-[54%] lg:order-none lg:aspect-auto lg:h-auto lg:max-h-none lg:w-auto lg:max-w-none lg:rounded-none lg:[clip-path:polygon(33%_0,100%_0,100%_100%,0_100%)]"
          >
            {items.map((it, i) => (
              <div
                key={it.id}
                ref={(el) => {
                  unders.current[i] = el;
                }}
                className="absolute inset-0"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <ShowcaseImage item={it} alt={i === active ? it.alt : ""} blur sizes={BIG_SIZES} />
              </div>
            ))}
          </div>

          {/* ----- Lớp động: mỗi phần tử một ảnh, chạy giữa các ô ----- */}
          <div className="pointer-events-none invisible absolute inset-0 [clip-path:inset(-8px_-100vw_-8px_-8px)] group-data-ready:visible">
            {items.map((it, i) => (
              <button
                key={it.id}
                type="button"
                ref={(el) => {
                  movers.current[i] = el;
                }}
                onClick={() => go(mod(i - pRef.current, n) >= 1 ? Math.round(mod(i - pRef.current, n)) : 0)}
                aria-label={`Xem dịch vụ ${it.title}`}
                className="pointer-events-auto absolute top-0 left-0 overflow-hidden bg-line ring-4 ring-white will-change-transform focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <ShowcaseImage item={it} alt="" sizes={BIG_SIZES} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
