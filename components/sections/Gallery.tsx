"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon, ImageIcon, ZaloIcon } from "@/components/ui/Icons";
import { contact, galleryGroups, gallerySection, type GalleryGroupId, type GalleryImage } from "@/lib/site-data";
import { lockScroll } from "@/lib/scroll-lock";
import { nb } from "@/lib/text";

/** Số ảnh mỗi cụm moodboard: 5 cột lần lượt 1 · 2 · 2 · 2 · 1 ảnh */
const CLUSTER = 8;
const PATTERN = [1, 2, 2, 2, 1];
/** Độ rộng tương đối + độ lệch dọc của từng cột (cụm lẻ lật ngược độ lệch để không lặp lại) */
const COLS = [
  { grow: "grow-[1.15]", shift: ["md:-mt-16", "md:mt-20"] },
  { grow: "grow-[0.95]", shift: ["md:mt-24", "md:-mt-10"] },
  { grow: "grow", shift: ["md:-mt-6", "md:mt-12"] },
  { grow: "grow-[0.95]", shift: ["md:-mt-20", "md:mt-6"] },
  { grow: "grow-[1.25]", shift: ["md:mt-16", "md:-mt-14"] },
];

/**
 * Một cụm ảnh kiểu moodboard: các cột cao thấp khác nhau, căn giữa theo chiều dọc và lệch nhẹ lên/xuống.
 * Ảnh giữ đúng tỉ lệ gốc (dọc/ngang). Mobile: chảy thành 2 cột masonry.
 */
function Cluster({ images, index, offset, onOpen }: { images: GalleryImage[]; index: number; offset: number; onOpen: (i: number) => void }) {
  // Chia ảnh vào cột theo PATTERN; cụm cuối thiếu ảnh thì bỏ cột rỗng
  const cols: { img: GalleryImage; i: number }[][] = [];
  let k = 0;
  for (const size of PATTERN) {
    if (k >= images.length) break;
    cols.push(images.slice(k, k + size).map((img, j) => ({ img, i: offset + k + j })));
    k += size;
  }
  return (
    <div className={`columns-2 gap-3 sm:gap-4 md:flex md:items-center md:justify-center md:gap-4 md:py-16 lg:gap-5 ${index > 0 ? "mt-3 sm:mt-4 md:mt-0" : ""}`}>
      {cols.map((col, c) => (
        <div
          key={c}
          className={`contents md:flex md:min-w-0 md:basis-0 md:flex-col md:gap-4 lg:gap-5 ${COLS[c].grow} ${COLS[c].shift[index % 2]} ${cols.length < 3 ? "md:max-w-[18rem]" : ""}`}
        >
          {col.map(({ img, i }) => (
            <button
              key={i}
              type="button"
              onClick={() => onOpen(i)}
              aria-label={`Phóng to ảnh: ${img.alt}`}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-xl bg-line shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:mb-4 md:mb-0"
            >
              <Image
                src={img.src}
                alt={img.alt}
                placeholder="blur"
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 20vw, 50vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span aria-hidden className="absolute inset-0 bg-brand-dark/0 transition-colors group-hover:bg-brand-dark/15" />
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Gallery theo dịch vụ (F-4): 5 tab lọc + cụm ảnh moodboard (8 ảnh/cụm, "Xem thêm" mở cụm tiếp) + lightbox */
export default function Gallery() {
  const [active, setActive] = useState<GalleryGroupId>(galleryGroups[0].id);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const group = galleryGroups.find((g) => g.id === active)!;
  const images = group.images;
  const sparse = images.length < 4;
  // Số ảnh đang hiện của từng nhóm (mỗi lần "Xem thêm" mở thêm một cụm)
  const [shown, setShown] = useState<Partial<Record<GalleryGroupId, number>>>({});
  const visible = Math.min(shown[active] ?? CLUSTER, images.length);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (d: number) => setLightbox((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, step]);

  // Khoá cuộn trang khi lightbox mở (kể cả Safari iOS) — tách riêng để chuyển ảnh không mở/khoá lại
  const isOpen = lightbox !== null;
  useEffect(() => {
    if (!isOpen) return;
    return lockScroll();
  }, [isOpen]);

  const emptyCard = (
    <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-card border border-dashed border-brand/30 bg-white p-8 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
        <ImageIcon width={26} height={26} />
      </span>
      <p className="mt-4 font-display text-xl font-semibold text-ink">{nb(gallerySection.emptyTitle)}</p>
      <p className="measure mt-2 text-[0.9375rem] leading-relaxed text-muted">{nb(gallerySection.emptyText)}</p>
      <a
        href={contact.zaloHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        <ZaloIcon width={20} height={20} style={{ "--zalo-text": "var(--color-brand)" } as React.CSSProperties} />
        {gallerySection.emptyCta}
      </a>
    </div>
  );

  return (
    <section id="thu-vien" aria-labelledby="thu-vien-title" className="bg-cream py-18 lg:py-28">
      <div className="container-x">
        <SectionHeading id="thu-vien-title" title={gallerySection.title} align="center" />

        {/* Tabs lọc — bám dính ngay dưới header khi cuộn trong phạm vi gallery */}
        <div
          role="tablist"
          aria-label="Lọc ảnh theo dịch vụ"
          className="no-scrollbar sticky top-(--header-h) z-30 -mx-(--gutter) mb-8 flex gap-2 overflow-x-auto bg-cream/90 px-(--gutter) py-3 backdrop-blur-md sm:justify-center lg:mb-10"
        >
          {galleryGroups.map((g) => {
            const selected = g.id === active;
            return (
              <button
                key={g.id}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="gallery-panel"
                onClick={(e) => {
                  setActive(g.id);
                  // Đang cuộn sâu trong gallery (đầu lưới ảnh đã khuất sau thanh tab) → đưa về ngay dưới thanh tab
                  const panel = document.getElementById("gallery-panel");
                  const barBottom = e.currentTarget.parentElement!.getBoundingClientRect().bottom;
                  if (panel && panel.getBoundingClientRect().top < barBottom) {
                    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                    panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                  }
                }}
                className={`h-11 shrink-0 rounded-full px-5 text-[0.9375rem] font-semibold whitespace-nowrap transition-colors ${
                  selected ? "bg-brand text-white shadow-md" : "border border-line bg-white text-ink hover:border-brand/40 hover:text-brand"
                }`}
              >
                {g.label}
                <span className={`ml-1.5 text-xs font-medium ${selected ? "text-white/70" : "text-muted"}`}>
                  {g.images.length}
                </span>
              </button>
            );
          })}
        </div>

        <div id="gallery-panel" role="tabpanel" aria-label={group.label} key={active} className="lightbox-fade scroll-mt-20">
          {images.length === 0 ? (
            emptyCard
          ) : sparse ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group relative aspect-[3/4] overflow-hidden rounded-card"
                  aria-label={`Phóng to ảnh: ${img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </button>
              ))}
              <div className={images.length === 1 ? "lg:col-span-2" : ""}>{emptyCard}</div>
            </div>
          ) : (
            <>
              {Array.from({ length: Math.ceil(visible / CLUSTER) }, (_, c) => (
                <Cluster
                  key={c}
                  index={c}
                  images={images.slice(c * CLUSTER, Math.min((c + 1) * CLUSTER, visible))}
                  offset={c * CLUSTER}
                  onOpen={setLightbox}
                />
              ))}
              {visible < images.length && (
                <div className="mt-8 flex justify-center lg:mt-10">
                  <button
                    type="button"
                    onClick={() => setShown((n) => ({ ...n, [active]: visible + CLUSTER }))}
                    className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-brand px-6 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    {gallerySection.more}
                    <span className="font-medium opacity-70">+{images.length - visible}</span>
                    <ChevronDownIcon width={16} height={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && images[lightbox] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to"
          className="fixed inset-0 z-[70] flex items-center justify-center overscroll-contain bg-brand-dark/95 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Đóng"
            className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <CloseIcon width={24} height={24} />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-2 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
              >
                <ChevronLeftIcon width={26} height={26} />
              </button>
              <button
                type="button"
                aria-label="Ảnh sau"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-2 z-10 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
              >
                <ChevronRightIcon width={26} height={26} />
              </button>
            </>
          )}

          <figure
            key={lightbox}
            className="lightbox-fade relative h-[82svh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <figcaption className="absolute -bottom-9 left-0 w-full text-center text-sm text-white/75">
              {lightbox + 1} / {images.length} · {images[lightbox].alt}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
