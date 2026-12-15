import SectionHeading from "@/components/ui/SectionHeading";
import StackedCarousel, { type StackedSlide } from "@/components/ui/StackedCarousel";
import { usps, whySection } from "@/lib/site-data";
import { nb } from "@/lib/text";

/** "Vì sao chọn Rô" — carousel xếp chồng hình quạt trên nền xanh rêu: USP #1 + 4 USP (dữ liệu `usps`), mỗi thẻ một ảnh của Rô.
 *  Cuộn trang trong section → chuyển sang thẻ kế tiếp. */
export default function WhyRo() {
  const slides: StackedSlide[] = [
    {
      image: whySection.image,
      alt: whySection.imageAlt,
      title: nb(whySection.headline),
      desc: nb(whySection.headlineLead),
    },
    ...usps.map((u) => ({ image: u.image, alt: u.alt, title: nb(u.title), desc: nb(u.desc) })),
  ];

  return (
    <section aria-labelledby="vi-sao-title" className="overflow-x-clip bg-brand py-16 text-white lg:py-24 pin:py-0">
      <StackedCarousel
        slides={slides}
        label="Lý do chọn Rô Studio"
        header={<SectionHeading id="vi-sao-title" title={whySection.title} tone="dark" align="center" className="pin:mb-6!" />}
      />
    </section>
  );
}
