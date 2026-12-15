import type { ReactNode } from "react";
import type { TicketContent } from "@/lib/site-data";
import { nb } from "@/lib/text";

type Props = TicketContent & {
  id: string;
  /** Ô giữa của dòng thông tin: ký tự "&" hoặc icon */
  mid: ReactNode;
  /** Dãy số dưới mã vạch */
  code: string;
  /** Vế phải dòng giữa là giá → màu đỏ (§6) */
  priceInfo?: boolean;
  /** Cấp tiêu đề của tên vé */
  as?: "h3" | "h4";
};

/** Class cho thẻ <a> bọc vé */
export const ticketLink = "block h-full focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white";

/** Cỡ tên vé (dạng ngang) theo độ dài để phủ gần hết bề ngang phần giữa; tên dài xuống 2 dòng */
const titleSize = (title: string) =>
  title.length <= 14
    ? "@lg:text-[7cqw] @lg:whitespace-nowrap"
    : title.length <= 20
      ? "@lg:text-[5.3cqw] @lg:whitespace-nowrap"
      : "@lg:text-[4.1cqw] @lg:leading-[1.22]";

/** Độ rộng xen kẽ vạch / khoảng trống của mã vạch trang trí */
const BARS = [2, 1, 1, 2, 3, 1, 1, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 1, 2, 1, 1, 2, 1, 3, 2, 1, 1, 2];
const BARCODE = BARS.reduce<{ x: number; rects: { x: number; w: number }[] }>(
  ({ x, rects }, w, i) => ({ x: x + w, rects: i % 2 ? rects : [...rects, { x, w }] }),
  { x: 0, rects: [] },
);

/** Hoạ tiết ◆— ở hai đầu dòng đáy */
const Ornament = ({ flip }: { flip?: boolean }) => (
  <svg aria-hidden viewBox="0 0 40 10" className={`w-7 shrink-0 @lg:w-[4.6cqw] ${flip ? "-scale-x-100" : ""}`}>
    <path d="M0 5H40" stroke="currentColor" strokeWidth="1" />
    <path d="M10 5l7-4 7 4-7 4z" fill="currentColor" />
  </svg>
);

/**
 * Tấm vé theo mẫu khách gửi: viền xanh đậm; ruột kem mép răng cưa, bốn góc khuyết lõm, khuyết tròn ở vạch xé
 * (hình dạng: .ticket* trong globals.css); chữ và đường kẻ màu vàng đồng.
 * Bố cục theo bề rộng của chính vé: ≥32rem nằm ngang (cỡ chữ theo cqw), hẹp hơn thì cuống phải xuống đáy.
 */
export default function Ticket({ id, side, caption, title, info, foot, sealRing, sealText, mid, code, priceInfo, as: Heading = "h3" }: Props) {
  return (
    <div className="@container h-full">
      <div className="ticket h-full bg-brand-dark p-3 text-gold @lg:aspect-[2.56] @lg:h-auto @lg:p-[2.8cqw]">
        <div className="ticket-paper flex h-full bg-cream">
          {/* ----- Cuống trái: chữ dọc giữa hai dấu chấm (xoay 180° nên pt = đệm dưới: vé dọc chừa chỗ khuyết tròn) ----- */}
          <div className="flex w-11 shrink-0 rotate-180 items-center justify-between border-l-[1.5px] border-dashed border-gold/70 pt-[calc(var(--stub)+1.5rem)] pr-2.5 pb-6 text-[0.625rem] font-medium tracking-[0.16em] whitespace-nowrap uppercase [text-orientation:sideways] [writing-mode:vertical-rl] @lg:w-[8.3%] @lg:pt-[3.2cqw] @lg:pb-[3.2cqw] @lg:pr-[1.2cqw] @lg:text-[1.75cqw]">
            <span aria-hidden>•</span>
            <span>{side}</span>
            <span aria-hidden>•</span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col @lg:flex-row">
            {/* ----- Nội dung chính: đường kẻ chạy suốt từ vạch trái tới vạch xé ----- */}
            <div className="flex min-w-0 flex-1 flex-col text-center">
              <div className="flex flex-1 flex-col pt-6 pb-4 @lg:flex-[54] @lg:pt-[2.6cqw] @lg:pb-0">
                <p className="flex items-center gap-2 text-[0.6875rem] leading-none font-medium tracking-[0.12em] whitespace-nowrap uppercase before:h-px before:flex-1 before:bg-gold/60 after:h-px after:flex-1 after:bg-gold/60 @lg:gap-[1.4cqw] @lg:text-[1.9cqw]">
                  {caption}
                </p>
                <Heading
                  className={`flex flex-1 items-center justify-center px-2 pt-3 text-[clamp(1.25rem,6.2cqw,2rem)] leading-[1.2] font-bold tracking-[0.01em] text-balance uppercase @lg:px-0 @lg:pt-0 ${titleSize(title)}`}
                >
                  <span>
                    {title.split("&").map((part, i) => (
                      <span key={i}>
                        {i > 0 && <span className="font-normal opacity-80">&amp;</span>}
                        {part}
                      </span>
                    ))}
                  </span>
                </Heading>
              </div>

              <div className="flex items-stretch border-y border-gold/60 font-slab text-[clamp(0.6875rem,3.5cqw,0.875rem)] leading-tight font-semibold tracking-[0.02em] @lg:tracking-[0.06em] uppercase @lg:flex-[18] @lg:text-[2.75cqw]">
                <span className="flex flex-1 items-center justify-center px-1.5 py-3 @lg:py-0">{nb(info[0])}</span>
                <span className="flex w-10 shrink-0 items-center justify-center border-x border-gold/60 text-2xl leading-none font-bold @lg:w-[8cqw] @lg:text-[4.4cqw] [&_svg]:size-6 @lg:[&_svg]:size-[4cqw]">
                  {mid}
                </span>
                <span className={`flex flex-1 items-center justify-center px-1.5 py-3 @lg:py-0 ${priceInfo ? "text-accent" : ""}`}>{nb(info[1])}</span>
              </div>

              <p className="flex items-center justify-center gap-2 px-2 pt-4 pb-5 text-[0.6875rem] leading-tight font-medium @lg:flex-[28] @lg:gap-[1.3cqw] @lg:px-[1cqw] @lg:py-0 @lg:text-[1.85cqw] @lg:whitespace-nowrap">
                <Ornament />
                <span className="flex flex-wrap items-center justify-center gap-x-[0.6em] @lg:flex-nowrap">
                  {foot[0] && <span className="uppercase">{foot[0]}</span>}{" "}
                  <strong className="text-[1.2em] font-bold @lg:text-[1.28em]">{foot[1]}</strong>{" "}
                  {foot[2] && <span className="uppercase">{foot[2]}</span>}
                </span>
                <Ornament flip />
              </p>
            </div>

            {/* ----- Cuống xé: dấu tròn + mã vạch ----- */}
            <div className="ticket-stub flex shrink-0 items-center justify-center gap-5 border-t-[1.5px] border-dashed border-gold/70 pr-3 pl-1 @lg:flex-col @lg:gap-[1.5cqw] @lg:border-t-0 @lg:border-l-[1.5px] @lg:pr-[1.4cqw] @lg:pl-[0.4cqw]">
              <div className="relative w-28 shrink-0 @lg:w-[18.2cqw]">
                <svg aria-hidden viewBox="0 0 100 100" className="w-full" fill="currentColor">
                  <path id={`${id}-ring`} d="M50 50m0 40a40 40 0 1 1 0-80a40 40 0 1 1 0 80" fill="none" />
                  <text fontSize="8.6" fontWeight="500">
                    <textPath href={`#${id}-ring`} textLength="248" lengthAdjust="spacing">
                      {sealRing}
                    </textPath>
                  </text>
                  <path d="M19 31H81M19 69H81" stroke="currentColor" strokeWidth="0.9" />
                </svg>
                <p className="absolute inset-0 flex flex-col items-center justify-center font-slab text-[1.0625rem] leading-[1.15] font-bold tracking-[0.03em] whitespace-nowrap uppercase @lg:text-[2.75cqw]">
                  <span>{sealText[0]}</span> <span>{sealText[1]}</span>
                </p>
              </div>
              <div aria-hidden className="w-24 text-center text-brand-dark @lg:w-[13.6cqw]">
                <svg viewBox={`0 0 ${BARCODE.x} 14`} preserveAspectRatio="none" className="h-8 w-full @lg:h-[3.8cqw]" fill="currentColor">
                  {BARCODE.rects.map((b) => (
                    <rect key={b.x} x={b.x} width={b.w} height="14" />
                  ))}
                </svg>
                <p className="mt-1 text-[0.6875rem] leading-none font-semibold @lg:mt-[0.5cqw] @lg:text-[1.6cqw]">{code}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
