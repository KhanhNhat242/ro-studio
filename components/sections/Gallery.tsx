"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, ImageIcon, ZaloIcon } from "@/components/ui/Icons";
import { contact, galleryGroups, gallerySection, type GalleryGroupId } from "@/lib/site-data";
import { nb } from "@/lib/text";

/** Gallery theo dịch vụ (F-4): 5 tab lọc + lưới masonry + lightbox */
export default function Gallery() {
  const [active, setActive] = useState<GalleryGroupId>(galleryGroups[0].id);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const group = galleryGroups.find((g) => g.id === active)!;
  const images = group.images;
  const sparse = images.length < 4;
  // Ảnh ngang chiếm 2 ô (3:2 ≈ cùng chiều cao 2 ô dọc 3:4) → lưới khít, không hở cuối cột
  const units = images.reduce((n, img) => n + (img.src.width > img.src.height ? 2 : 1), 0);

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
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, step]);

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
        <SectionHeading id="thu-vien-title" {...gallerySection} />

        {/* Tabs lọc */}
        <div
          role="tablist"
          aria-label="Lọc ảnh theo dịch vụ"
          className="no-scrollbar -mx-(--gutter) mb-8 flex gap-2 overflow-x-auto px-(--gutter) sm:mx-0 sm:px-0 lg:mb-10"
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
                onClick={() => setActive(g.id)}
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

        <div id="gallery-panel" role="tabpanel" aria-label={group.label} key={active} className="lightbox-fade">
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
            <ul
              className={`grid grid-flow-dense grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-6 ${
                units % 4 === 0 ? "lg:grid-cols-4" : ""
              }`}
            >
              {images.map((img, i) => {
                const wide = img.src.width > img.src.height;
                return (
                  <li key={i} className={wide ? "col-span-2" : "h-full"}>
                    <button
                      type="button"
                      onClick={() => setLightbox(i)}
                      className={`group relative block w-full overflow-hidden rounded-card ${wide ? "aspect-[3/2]" : "aspect-[3/4] h-full"}`}
                      aria-label={`Phóng to ảnh: ${img.alt}`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        placeholder="blur"
                        sizes={wide ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"}
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 bg-brand-dark/0 transition-colors group-hover:bg-brand-dark/15" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && images[lightbox] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-dark/95 p-4 backdrop-blur-sm"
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
