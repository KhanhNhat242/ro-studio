"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { FacebookIcon, PhoneIcon, PinIcon, ZaloIcon } from "@/components/ui/Icons";
import { contact, seasonalPromo } from "@/lib/site-data";
import { nb } from "@/lib/text";
import logoWhite from "@/public/images/brand/logo-white.png";

const noop = () => () => {};

/** Ngày hiện tại chỉ đọc ở client (cacheComponents cấm new Date() khi prerender) */
function isActiveNow() {
  const today = new Date();
  const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return ymd >= seasonalPromo.startDate && ymd <= seasonalPromo.endDate;
}

/** Chỉ "bay" trên desktop có chuột và khi không bật giảm chuyển động */
const FLY_QUERY = "(hover: hover) and (pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)";
const subscribeFly = (cb: () => void) => {
  const mq = window.matchMedia(FLY_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getFly = () => window.matchMedia(FLY_QUERY).matches;

const SCALE = 1.1;

/**
 * Ưu đãi theo mùa (F-6) — section riêng ngay dưới hero: hai tấm thiệp bồng bềnh trên nền xanh rêu.
 * - Thẻ 1: nội dung ưu đãi; cả thẻ là liên kết → form đặt lịch (không có nút riêng — yêu cầu khách 2026-12-14).
 * - Thẻ 2: thẻ liên hệ (hotline, Zalo, Facebook, khu vực) → nhắn Zalo.
 * Desktop có chuột: thẻ nhấp nhô nhẹ (deco-float); hover/focus thì dừng, xoay thẳng, phóng nhẹ và bay ra giữa màn hình.
 * Vùng nhận hover là khung đứng yên (slot) nên thẻ di chuyển không làm mất hover.
 * Nội dung + thời hạn lấy từ lib/site-data.ts; qua endDate thì cả section tự ẩn.
 */
export default function PromoBanner() {
  const active = useSyncExternalStore(noop, isActiveNow, () => true);
  const canFly = useSyncExternalStore(subscribeFly, getFly, () => false);
  const [lifted, setLifted] = useState<number | null>(null);
  const [delta, setDelta] = useState({ dx: 0, dy: 0 });
  const slots = useRef<(HTMLDivElement | null)[]>([]);

  if (!active) return null;

  const lift = (i: number) => {
    const slot = slots.current[i];
    if (slot && canFly) {
      const r = slot.getBoundingClientRect();
      const headerH = document.querySelector("header")?.getBoundingClientRect().height ?? 72;
      const vh = window.innerHeight;
      let dy = headerH + (vh - headerH) / 2 - (r.top + r.height / 2);
      // Giữ thẻ (đã phóng to) nằm trọn trong màn hình, dưới header
      const h = r.height * SCALE;
      const top = r.top + r.height / 2 + dy - h / 2;
      if (top < headerH + 12) dy += headerH + 12 - top;
      if (top + h > vh - 12) dy -= top + h - (vh - 12);
      setDelta({ dx: window.innerWidth / 2 - (r.left + r.width / 2), dy });
    }
    setLifted(i);
  };
  const drop = (i: number) => setLifted((cur) => (cur === i ? null : cur));

  const slot = (i: number, tilt: number, offsetY: string, children: ReactNode) => {
    const up = lifted === i && canFly;
    const style: CSSProperties = up
      ? { transform: `translate(${delta.dx}px, ${delta.dy}px) rotate(0deg) scale(${SCALE})`, transitionDuration: "650ms" }
      : { transform: canFly ? `translateY(${offsetY}) rotate(${tilt}deg)` : undefined, transitionDuration: "550ms" };
    return (
      <div
        ref={(el) => {
          slots.current[i] = el;
        }}
        onPointerEnter={() => lift(i)}
        onPointerLeave={() => drop(i)}
        onFocus={() => lift(i)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) drop(i);
        }}
        className={`relative ${up ? "z-30" : "z-10"}`}
      >
        {/* Bóng mờ dưới thẻ — ẩn khi thẻ bay lên */}
        <div
          aria-hidden
          style={{ transform: canFly ? `translateY(${offsetY})` : undefined }}
          className={`pointer-events-none absolute inset-x-[10%] -bottom-6 h-8 rounded-[50%] bg-brand-dark/60 blur-xl transition-opacity duration-500 ${up ? "opacity-0" : ""}`}
        />
        <div
          style={style}
          className={`transition-[transform,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            lifted !== null && lifted !== i && canFly ? "opacity-60" : ""
          }`}
        >
          {/* Lớp nhấp nhô tách riêng để không đụng transform nghiêng/bay */}
          <div className={`deco-float rounded-[18px] shadow-soft ${i === 1 ? "[animation-delay:-4.5s]" : ""} ${up ? "[animation-play-state:paused]" : ""}`}>
            {children}
          </div>
        </div>
      </div>
    );
  };

  const card = "relative isolate flex overflow-hidden rounded-[18px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white sm:aspect-[9/5] lg:aspect-[16/10] xl:aspect-[9/5]";

  const contacts = [
    { key: "phone", Icon: PhoneIcon, text: contact.phoneDisplay },
    { key: "zalo", Icon: ZaloIcon, text: `Zalo ${contact.phoneDisplay}` },
    { key: "facebook", Icon: FacebookIcon, text: `${contact.followers} người theo dõi Fanpage` },
    { key: "pin", Icon: PinIcon, text: seasonalPromo.areas },
  ];

  return (
    <section id="uu-dai" aria-labelledby="uu-dai-title" className="relative overflow-x-clip bg-brand pt-16 pb-24 text-white lg:pt-24 lg:pb-32">
      <div className="container-x">
        <SectionHeading id="uu-dai-title" title={seasonalPromo.sectionTitle} tone="dark" align="center" />

        <div data-reveal="up" className="mx-auto mt-4 grid max-w-5xl gap-12 lg:mt-8 lg:grid-cols-2 lg:gap-16">
          {slot(
            0,
            -6,
            "2rem",
            <a href="#dat-lich" aria-label={`${seasonalPromo.cta}: ${seasonalPromo.title}`} className={`${card} flex-col justify-center bg-cream p-7 text-ink sm:p-9`}>
              <span className="self-start rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold tracking-wide text-brand uppercase">
                {seasonalPromo.tag}
              </span>
              <h3 className="mt-4 font-display text-2xl leading-tight font-semibold text-balance text-brand sm:text-[1.75rem]">
                {nb(seasonalPromo.title)}
              </h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">{nb(seasonalPromo.message)}</p>
            </a>,
          )}

          {slot(
            1,
            5,
            "-1rem",
            <a
              href={contact.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={seasonalPromo.contactAria}
              className={`${card} flex-col bg-white text-ink sm:flex-row`}
            >
              <div className="flex shrink-0 flex-col items-center justify-center gap-3 bg-brand-dark px-6 py-7 text-center text-white sm:w-[38%] sm:py-0">
                <Image src={logoWhite} alt="" className="h-10 w-auto" sizes="120px" />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-white/75 uppercase">{seasonalPromo.contactTitle}</p>
                  <p className="mt-1 font-display text-xl leading-tight font-semibold">{seasonalPromo.tag}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-center gap-2.5 px-6 py-6 sm:py-0 sm:pr-6 sm:pl-5">
                <p className="text-sm font-semibold text-brand">{seasonalPromo.contactLead}</p>
                {contacts.map(({ key, Icon, text }) => (
                  <p key={key} className="flex items-center gap-3 text-sm leading-snug">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                      <Icon width={15} height={15} />
                    </span>
                    {text}
                  </p>
                ))}
              </div>
            </a>,
          )}
        </div>
      </div>
    </section>
  );
}
