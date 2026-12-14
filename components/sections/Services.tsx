import SectionHeading from "@/components/ui/SectionHeading";
import ServiceShowcase from "@/components/ui/ServiceShowcase";
import { PhoneIcon } from "@/components/ui/Icons";
import { contact, packages, pricingSection, services, servicesSection } from "@/lib/site-data";

/**
 * 5 nhóm dịch vụ — carousel "ảnh lớn + dải ảnh nhỏ" (ServiceShowcase).
 * Trái: tiêu đề, nội dung dịch vụ đang chọn (giá đỏ trên nền kem — §6), dải 4 ảnh nhỏ, hotline.
 * Phải: ảnh lớn của dịch vụ đang chọn. Desktop: cuộn trong section để chuyển dịch vụ.
 */
export default function Services() {
  const items = services.map((s) => ({
    ...s,
    price: packages.find((p) => p.id === s.id)?.price || pricingSection.contactPrice,
  }));

  return (
    <section id="dich-vu" aria-labelledby="dich-vu-title" className="bg-cream py-16 lg:py-26 motion-safe:lg:py-0">
      <div className="container-x">
        <ServiceShowcase
          header={<SectionHeading id="dich-vu-title" title={servicesSection.title}  className="mb-0! lg:mb-6!" />}
          items={items}
          cta={servicesSection.cta}
          footer={
            <a href={contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] text-muted hover:text-brand">
              <PhoneIcon width={18} height={18} className="text-brand" />
              {servicesSection.hotlineLabel} <strong className="font-semibold text-ink">{contact.phoneDisplay}</strong>
            </a>
          }
        />
      </div>
    </section>
  );
}
