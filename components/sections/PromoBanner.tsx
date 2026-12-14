"use client";

import { useSyncExternalStore } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { seasonalPromo } from "@/lib/site-data";
import { nb } from "@/lib/text";

const noop = () => () => {};

/** Ngày hiện tại chỉ đọc ở client (cacheComponents cấm new Date() khi prerender) */
function isActiveNow() {
  const today = new Date();
  const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return ymd >= seasonalPromo.startDate && ymd <= seasonalPromo.endDate;
}

/**
 * Banner ưu đãi theo mùa (F-6) — cả dải là lời kêu gọi đặt lịch nên dùng màu accent (đỏ CTA).
 * Nội dung + thời hạn lấy từ lib/site-data.ts → đổi mùa không cần sửa component.
 */
export default function PromoBanner() {
  const active = useSyncExternalStore(noop, isActiveNow, () => true);
  if (!active) return null;

  return (
    <aside aria-label="Ưu đãi theo mùa" className="relative overflow-hidden bg-accent text-white">

      <div className="container-x flex items-center justify-between gap-4 py-2 lg:justify-center lg:gap-8 lg:py-3">
        <div className="flex min-w-0 items-center gap-3 lg:gap-4">
          <span className="hidden shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide uppercase ring-1 ring-white/25 sm:inline-block">
            {seasonalPromo.tag}
          </span>
          <div className="min-w-0">
            <p className="text-sm leading-snug font-semibold sm:hidden">{nb(seasonalPromo.titleShort)}</p>
            <p className="hidden text-sm leading-snug font-semibold sm:block lg:text-[0.9375rem]">{nb(seasonalPromo.title)}</p>
            <p className="mt-0.5 hidden text-[0.8125rem] leading-snug text-white/85 md:block">{nb(seasonalPromo.message)}</p>
          </div>
        </div>
        <a
          href="#dat-lich"
          className="group inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-white px-4 text-[0.8125rem] font-bold whitespace-nowrap text-accent transition-colors hover:bg-cream lg:px-5 lg:text-sm"
        >
          {seasonalPromo.cta}
          <ArrowRightIcon width={16} height={16} className="transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </aside>
  );
}
