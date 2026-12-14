import Logo from "@/components/ui/Logo";
import { FacebookIcon, MessengerIcon, PhoneIcon, PinIcon, ZaloIcon } from "@/components/ui/Icons";
import { branches, contact, footer, nav } from "@/lib/site-data";
import { nb } from "@/lib/text";

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-11 pb-24 text-white lg:pt-14 lg:pb-14">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:gap-12">
        <div className="col-span-2 md:col-span-1">
          <Logo className="h-11 w-auto" />
          <p className="measure mt-4 text-[0.9375rem] leading-relaxed text-white/75">{nb(footer.about)}</p>
          <div className="mt-5 flex gap-3">
            {[
              { href: contact.facebookHref, label: "Facebook Rô Studio", Icon: FacebookIcon },
              { href: contact.messengerHref, label: "Messenger Rô Studio", Icon: MessengerIcon },
              { href: contact.zaloHref, label: "Zalo Rô Studio", Icon: ZaloIcon },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                style={{ "--zalo-text": "var(--color-brand-dark)" } as React.CSSProperties}
              >
                <Icon width={20} height={20} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Liên kết chân trang">
          <p className="text-sm font-semibold tracking-wide text-white/60 uppercase">Khám phá</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-[0.9375rem] text-white/85 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold tracking-wide text-white/60 uppercase">3 cơ sở</p>
          <ul className="mt-4 space-y-3">
            {branches.map((b) => (
              <li key={b.id} className="flex items-start gap-2.5 text-[0.9375rem] text-white/85">
                <PinIcon width={18} height={18} className="mt-0.5 shrink-0 text-white/60" />
                {b.city} – {b.area}
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 md:col-span-1">
          <p className="text-sm font-semibold tracking-wide text-white/60 uppercase">Liên hệ</p>
          <a href={contact.phoneHref} className="mt-4 flex items-center gap-2.5 font-display text-2xl font-semibold hover:text-white/85">
            <PhoneIcon width={22} height={22} />
            {contact.phoneDisplay}
          </a>
          <p className="mt-2 text-[0.9375rem] text-white/70">Hotline / Zalo tư vấn đặt lịch</p>
          <a
            href="#dat-lich"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-accent px-6 ring-2 ring-white text-[0.9375rem] font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Đặt lịch ngay
          </a>
        </div>
      </div>

      <div className="container-x mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/55 lg:mt-12">
        {footer.copyright}
      </div>
    </footer>
  );
}
