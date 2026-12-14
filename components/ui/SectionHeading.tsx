import { nb } from "@/lib/text";

type Props = {
  id?: string;
  /** Chỉ dùng khi thêm thông tin mới — không lặp lại tiêu đề */
  kicker?: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
};

/** Tiêu đề section chuẩn — khoảng cách tới nội dung: 28–32px mobile, 40–48px desktop */
export default function SectionHeading({ id, kicker, title, lead, align = "left", tone = "light", className = "" }: Props) {
  const center = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`mb-8 lg:mb-12 ${center ? "mx-auto text-center" : ""} measure ${className}`} data-reveal="up">
      {kicker && (
        <p className={`mb-3 font-script text-2xl leading-none lg:text-[1.75rem] ${dark ? "text-white/85" : "text-brand"}`}>{kicker}</p>
      )}
      <h2
        id={id}
        className={`font-display text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.01em] sm:text-4xl lg:text-[2.75rem] text-balance ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {nb(title)}
      </h2>
      {lead && (
        <p className={`mt-4 text-base leading-relaxed lg:text-lg ${dark ? "text-white/80" : "text-muted"}`}>{nb(lead)}</p>
      )}
    </div>
  );
}
