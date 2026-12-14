"use client";

import { useEffect, useState } from "react";
import { MessengerIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { contact } from "@/lib/site-data";

/**
 * Cụm 3 nút liên hệ nổi (F-2): Gọi · Zalo · Messenger — có mặt toàn trang.
 * Trên mobile/tablet tự ẩn khi form đặt lịch đang hiển thị để không che nút gửi.
 */
export default function FloatingContact() {
  const [hideOnSmall, setHideOnSmall] = useState(false);

  useEffect(() => {
    const target = document.getElementById("dat-lich");
    if (!target) return;
    const io = new IntersectionObserver(([e]) => setHideOnSmall(e.isIntersecting), {
      rootMargin: "-25% 0px -25% 0px",
    });
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const btn =
    "flex size-12 items-center justify-center rounded-full text-white shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--color-ink)_45%,transparent)] ring-4 ring-white/70 transition-transform hover:scale-105 lg:size-14";

  return (
    <div
      className={`fixed right-4 bottom-4 z-40 flex flex-col gap-3 transition-all duration-300 lg:right-6 lg:bottom-6 ${
        hideOnSmall ? "max-lg:pointer-events-none max-lg:translate-x-24 max-lg:opacity-0" : ""
      }`}
    >
      <a href={contact.zaloHref} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo với Rô Studio" className={`${btn} bg-zalo`}>
        <ZaloIcon width={30} height={30} />
      </a>
      <a
        href={contact.messengerHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Messenger cho Rô Studio"
        className={`${btn} bg-messenger`}
      >
        <MessengerIcon width={26} height={26} />
      </a>
      <a href={contact.phoneHref} aria-label={`Gọi hotline ${contact.phoneDisplay}`} className={`${btn} relative bg-accent`}>
        <PhoneIcon width={24} height={24} className="relative" />
      </a>
    </div>
  );
}
