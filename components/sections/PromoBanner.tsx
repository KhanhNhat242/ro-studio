"use client";

import { useSyncExternalStore } from "react";
import FloatingTickets from "@/components/ui/FloatingTickets";
import SectionHeading from "@/components/ui/SectionHeading";
import Ticket, { ticketLink } from "@/components/ui/Ticket";
import { contact, seasonalPromo } from "@/lib/site-data";

const noop = () => () => {};

/** Ngày hiện tại chỉ đọc ở client (cacheComponents cấm new Date() khi prerender) */
function isActiveNow() {
  const today = new Date();
  const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return ymd >= seasonalPromo.startDate && ymd <= seasonalPromo.endDate;
}

/**
 * Ưu đãi theo mùa (F-6) — section riêng ngay dưới hero: hai tấm vé bồng bềnh trên nền xanh rêu (FloatingTickets).
 * - Vé 1: nội dung ưu đãi; cả vé là liên kết → form đặt lịch (không có nút riêng — yêu cầu khách 2026-12-14).
 * - Vé 2: liên hệ → nhắn Zalo.
 * Nội dung + thời hạn lấy từ lib/site-data.ts; qua endDate thì cả section tự ẩn.
 */
export default function PromoBanner() {
  const active = useSyncExternalStore(noop, isActiveNow, () => true);
  if (!active) return null;

  return (
    <section id="uu-dai" aria-labelledby="uu-dai-title" className="relative overflow-x-clip bg-brand pt-16 pb-24 text-white lg:pt-24 lg:pb-32">
      <div className="container-x">
        <SectionHeading id="uu-dai-title" title={seasonalPromo.sectionTitle} tone="dark" align="center" />

        <div data-reveal="up" className="mt-10 lg:mt-16">
          <FloatingTickets
            id="uu-dai"
            tone="dark"
            layout="stagger"
            tickets={[
              <a key="promo" href="#dat-lich" aria-label={`${seasonalPromo.cta}: ${seasonalPromo.title}`} className={ticketLink}>
                <Ticket id="ve-uu-dai" {...seasonalPromo.ticket} mid="&" code={contact.phoneDisplay} />
              </a>,
              <a
                key="contact"
                href={contact.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={seasonalPromo.contactAria}
                className={ticketLink}
              >
                <Ticket id="ve-lien-he" {...seasonalPromo.contactTicket} mid="&" code={contact.phoneDisplay} />
              </a>,
            ]}
          />
        </div>
      </div>
    </section>
  );
}
