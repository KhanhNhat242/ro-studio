"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/Icons";
import { contact, nav } from "@/lib/site-data";

/** Header cố định nền xanh rêu: logo trái · menu neo giữa · nút "Đặt lịch" đỏ phải (viền trắng 2px — đỏ trực tiếp trên xanh rêu chỉ đạt 1.93:1) */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobile mở: phủ kín màn hình dưới header + khoá cuộn trang; Esc hoặc chuyển sang desktop thì đóng
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => desktop.matches && setOpen(false);
    // Chỉ chặn cuộn ở html: ghim body (position: fixed) hay overflow trên body đều làm header sticky trôi khỏi màn hình
    const root = document.documentElement;
    const prev = { html: root.style.overflow, overscroll: root.style.overscrollBehavior };
    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = prev.html;
      root.style.overscrollBehavior = prev.overscroll;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-brand text-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_24px_-10px_color-mix(in_srgb,var(--color-brand-dark)_55%,transparent)]" : ""
      }`}
    >
      <div className="container-x flex h-(--header-h) items-center justify-between gap-6">
        <a href="#top" className="shrink-0" aria-label="Rô Studio – về đầu trang">
          <Logo className="h-8 w-auto lg:h-10" preload />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-4 py-2 text-[0.9375rem] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={contact.phoneHref}
            className="hidden items-center gap-2 text-[0.9375rem] font-semibold text-white/90 transition-colors hover:text-white xl:inline-flex"
          >
            <PhoneIcon width={18} height={18} />
            {contact.phoneDisplay}
          </a>
          <a
            href="#dat-lich"
            className="inline-flex h-11 items-center rounded-full bg-accent px-5 ring-2 ring-white text-sm font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_-8px_color-mix(in_srgb,var(--color-accent)_80%,transparent)] transition-colors hover:bg-accent-dark lg:h-11 lg:px-6 lg:text-[0.9375rem]"
          >
            Đặt lịch
          </a>
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
            aria-label={open ? "Đóng menu" : "Mở menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon width={24} height={24} /> : <MenuIcon width={24} height={24} />}
          </button>
        </div>
      </div>

      {/* Menu mobile — mở ra cao hết phần màn hình còn lại dưới header */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-t border-white/10 bg-brand transition-[grid-template-rows] duration-300 motion-reduce:transition-none lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr] border-transparent"
        }`}
      >
        <div className="min-h-0">
          <nav
            aria-label="Điều hướng di động"
            className="container-x flex h-[calc(100dvh-var(--header-h))] flex-col overflow-y-auto overscroll-contain pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
          >
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className="block rounded-xl px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={contact.phoneHref}
              tabIndex={open ? 0 : -1}
              className="mt-auto flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/30 py-3 text-base font-semibold"
            >
              <PhoneIcon width={18} height={18} />
              Gọi {contact.phoneDisplay}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}