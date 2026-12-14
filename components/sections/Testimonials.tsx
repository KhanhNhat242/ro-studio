import TestimonialCarousel from "@/components/ui/TestimonialCarousel";
import { testimonials, testimonialsSection } from "@/lib/site-data";
import { nb } from "@/lib/text";

/**
 * Feedback khách (F-7) — tiêu đề căn giữa có chữ viết tay chồng nhẹ, carousel 3 thẻ (thẻ giữa nổi bật).
 * Khi còn feedback mẫu (isSample): một dòng ghi chú nhỏ dưới carousel thay cho nhãn trên từng thẻ.
 */
export default function Testimonials() {
  const hasSample = testimonials.some((t) => t.isSample);

  return (
    <section aria-labelledby="cam-nhan-title" className="overflow-x-clip bg-surface py-15 lg:py-24">
      <div className="container-x">
        <div data-reveal="up" className="mb-6 text-center lg:mb-8">
          <h2
            id="cam-nhan-title"
            className="font-display text-[1.75rem] leading-[1.2] font-semibold tracking-[-0.01em] text-balance text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            {nb(testimonialsSection.title)}
          </h2>
          <p aria-hidden className="-mt-1 font-script text-3xl leading-none text-brand sm:text-4xl lg:-mt-2 lg:text-5xl">
            {testimonialsSection.script}
          </p>
        </div>

        <div data-reveal="up">
          <TestimonialCarousel />
        </div>

      </div>
    </section>
  );
}
