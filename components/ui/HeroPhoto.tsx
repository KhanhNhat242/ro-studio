"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Hằng thời gian (ms) để ảnh "đuổi theo" con trỏ — càng lớn càng trễ, mềm */
const FOLLOW_MS = 180;

/**
 * Ảnh tròn của hero: ảnh lướt nhẹ theo con trỏ chuột khi hero còn trong màn hình, khung viền tròn phía trên đứng yên.
 * Biên độ (4.5% đường kính ảnh) nhỏ hơn khoảng hở giữa ảnh và khung nên ảnh không chạm khung.
 * Nghe trên window để chuột lướt qua header / nút liên hệ nổi không làm ảnh giật về giữa. Chuột rời trang → ảnh về giữa. Cảm ứng / giảm chuyển động: ảnh đứng yên.
 */
export default function HeroPhoto({ children }: { children: ReactNode }) {
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const photo = photoRef.current;
    const section = photo?.closest("section");
    if (!photo || !section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pos = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const k = 1 - Math.exp(-(last ? Math.min(now - last, 64) : 16) / FOLLOW_MS);
      last = now;
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      const done = Math.hypot(target.x - pos.x, target.y - pos.y) < 0.002;
      if (done) Object.assign(pos, target);
      photo.style.transform = `translate3d(${pos.x * 4.5}%, ${pos.y * 4.5}%, 0)`;
      frame = done ? 0 : requestAnimationFrame(tick);
      if (done) last = 0;
    };
    const moveTo = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      if (section.getBoundingClientRect().bottom <= 0) return; // đã cuộn qua hero
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      // Giới hạn trong hình tròn bán kính 1 để góc màn hình không đẩy ảnh vượt khung
      const len = Math.max(1, Math.hypot(x, y));
      moveTo(x / len, y / len);
    };
    const onLeave = () => moveTo(0, 0);

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={photoRef} className="absolute inset-[5.5%] overflow-hidden rounded-full bg-line shadow-soft will-change-transform">
        {children}
      </div>
      {/* Khung viền: luôn đứng yên, nằm trên ảnh */}
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-full border-[1.5px] border-brand/70" />
    </>
  );
}
