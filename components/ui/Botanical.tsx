import type { ReactNode } from "react";

/** Hoạ tiết hoa lá nét mảnh (line-art) trang trí — màu theo `currentColor` */
const LEAF = "M0 0C10 -9 12 -27 0 -44C-12 -27 -10 -9 0 0M0 0V-32";
const PETAL = "M0 0C7 -8 8 -20 0 -28C-8 -20 -7 -8 0 0";

/** [x, y, góc xoay, tỉ lệ] */
type Place = [number, number, number, number];

const SPRIG_LEAVES: Place[] = [
  [80, 168, -58, 0.8],
  [80, 160, 52, 0.85],
  [82, 135, -50, 1],
  [83, 126, 58, 1],
  [85, 99, -42, 0.95],
  [87, 90, 62, 0.9],
  [92, 61, -34, 0.8],
  [94, 52, 60, 0.7],
  [100, 22, 13, 0.6],
];

const FLOWERS: Place[] = [
  [58, 62, -8, 1],
  [116, 100, 14, 0.85],
  [26, 134, -24, 0.75],
];

const FLOWER_LEAVES: Place[] = [
  [86, 206, -52, 0.8],
  [91, 190, 48, 0.75],
  [72, 138, 40, 0.6],
  [66, 110, -46, 0.55],
];

const place = ([x, y, r, s]: Place) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;

function Svg({ viewBox, className, children }: { viewBox: string; className: string; children: ReactNode }) {
  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

/** Cành lá */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <Svg viewBox="20 -10 130 212" className={className}>
      <path d="M80 198C78 150 84 90 100 20" />
      {SPRIG_LEAVES.map((l) => (
        <path key={l.join()} d={LEAF} transform={place(l)} />
      ))}
    </Svg>
  );
}

/** Khóm hoa dại ba bông */
export function Wildflower({ className = "" }: { className?: string }) {
  return (
    <Svg viewBox="-6 20 162 242" className={className}>
      <path d="M88 260C92 190 70 130 58 62M90 214C94 170 106 140 116 100M80 168C60 160 38 152 26 134" />
      {FLOWER_LEAVES.map((l) => (
        <path key={l.join()} d={LEAF} transform={place(l)} />
      ))}
      {FLOWERS.map((f) => (
        <g key={f.join()} transform={place(f)}>
          {[-72, -36, 0, 36, 72].map((r) => (
            <path key={r} d={PETAL} transform={`rotate(${r})`} />
          ))}
          <path d="M-6 0C-5 7 5 7 6 0" />
        </g>
      ))}
    </Svg>
  );
}
