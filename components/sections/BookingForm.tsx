"use client";

import Image from "next/image";
import { useEffect, useId, useState, useSyncExternalStore, type FormEvent } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SELECT_PACKAGE_EVENT } from "@/components/ui/BookButton";
import { CheckIcon, ChevronDownIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { bookingSection, branches, contact, packages, timeSlots, type PackageId } from "@/lib/site-data";
import { nb } from "@/lib/text";

type Fields = {
  branch: string;
  pkg: PackageId | "";
  date: string;
  slot: string;
  people: string;
  name: string;
  phone: string;
  note: string;
  /** Đồng ý để Rô liên hệ xác nhận lịch (bắt buộc) */
  consent: boolean;
};

const EMPTY: Fields = { branch: "", pkg: "", date: "", slot: "", people: "", name: "", phone: "", note: "", consent: false };

const noop = () => () => {};
const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const PHONE_RE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

function validate(f: Fields, today: string) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.branch) e.branch = "Bố mẹ chọn cơ sở giúp Rô nhé";
  if (!f.pkg) e.pkg = "Bố mẹ chọn gói chụp giúp Rô nhé";
  if (!f.date) e.date = "Vui lòng chọn ngày chụp";
  else if (today && f.date < today) e.date = "Ngày chụp không được ở quá khứ";
  if (!f.slot) e.slot = "Vui lòng chọn khung giờ";
  const n = Number(f.people);
  if (!f.people || !Number.isInteger(n) || n < 1 || n > 50) e.people = "Số người từ 1 đến 50";
  if (f.name.trim().length < 2) e.name = "Vui lòng nhập họ tên";
  if (!PHONE_RE.test(f.phone.replace(/[\s.-]/g, ""))) e.phone = "Số điện thoại chưa đúng (10 số, VD: 0985 329 226)";
  if (!f.consent) e.consent = bookingSection.consentError;
  return e;
}

const fieldCls =
  "peer h-12 w-full rounded-xl border bg-white px-4 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-brand focus:ring-4 focus:ring-brand/10";

/** Form đặt lịch (F-1) — TODO(REQ-F1-backend): chưa có nơi nhận form, hiện chuyển thông tin qua Zalo */
export default function BookingForm() {
  const uid = useId();
  const today = useSyncExternalStore(noop, todayISO, () => "");
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [done, setDone] = useState<null | { copied: boolean }>(null);

  // Nhận gói được chọn từ nút "Đặt lịch gói này"
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<PackageId>).detail;
      setF((prev) => ({ ...prev, pkg: id }));
      setErrors((prev) => ({ ...prev, pkg: undefined }));
      setDone(null);
    };
    window.addEventListener(SELECT_PACKAGE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PACKAGE_EVENT, onSelect);
  }, []);

  const set = (k: Exclude<keyof Fields, "consent">) => (e: { target: { value: string } }) => {
    setF((prev) => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate(f, today);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const b = branches.find((x) => x.id === f.branch);
    const p = packages.find((x) => x.id === f.pkg);
    const [y, m, d] = f.date.split("-");
    const message = [
      `Chào Rô Studio, mình muốn đặt lịch chụp:`,
      `- Cơ sở: ${b ? `${b.city} – ${b.area}` : ""}`,
      `- Gói: ${p?.name}${p?.price ? ` (${p.price})` : ""}`,
      `- Ngày: ${d}/${m}/${y} – ${f.slot}`,
      `- Số người: ${f.people}`,
      `- Họ tên: ${f.name.trim()}`,
      `- SĐT: ${f.phone.trim()}`,
      f.note.trim() ? `- Ghi chú: ${f.note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    let copied = false;
    try {
      await navigator.clipboard.writeText(message);
      copied = true;
    } catch {
      copied = false;
    }
    setDone({ copied });
  }

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1.5 text-[0.8125rem] text-accent">
        {errors[k]}
      </p>
    ) : null;

  const a11y = (k: keyof Fields) => ({
    id: `${uid}-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined,
  });

  const border = (k: keyof Fields) => (errors[k] ? "border-accent" : "border-field");

  return (
    <section id="dat-lich" aria-labelledby="dat-lich-title" className="bg-cream py-18 lg:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-16">
        {/* Cột giới thiệu */}
        <div>
          <SectionHeading id="dat-lich-title" {...bookingSection} align="left" />

          <div className="relative hidden lg:block" data-reveal="up">
            <div className="relative aspect-[4/3.6] overflow-hidden rounded-card">
              <Image
                src={bookingSection.image}
                alt={bookingSection.imageAlt}
                fill
                placeholder="blur"
                sizes="40vw"
                className="reveal-zoom object-cover object-[50%_35%]"
              />
            </div>
          </div>

          <div className="mt-0 grid gap-3 sm:grid-cols-2 lg:mt-6" data-reveal="up">
            <a
              href={contact.phoneHref}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-brand/40"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                <PhoneIcon width={20} height={20} />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">{bookingSection.hotlineLabel}</span>
                <span className="block font-semibold text-ink">{contact.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={contact.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-brand/40"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-zalo text-white">
                <ZaloIcon width={24} height={24} />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-muted">{bookingSection.zaloLabel}</span>
                <span className="block font-semibold text-ink">{contact.phoneDisplay}</span>
              </span>
            </a>
          </div>
        </div>

        {/* Form */}
        <div
          className="rounded-[1.25rem] border border-line bg-white p-5 shadow-[0_30px_60px_-40px_color-mix(in_srgb,var(--color-brand)_45%,transparent)] sm:p-8 lg:p-10"
          data-reveal="up"
        >
          {done ? (
            <div className="flex min-h-[28rem] flex-col items-center justify-center text-center" role="status">
              <span className="flex size-16 items-center justify-center rounded-full bg-brand-soft text-brand">
                <CheckIcon width={32} height={32} strokeWidth={2.4} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-ink lg:text-3xl">{bookingSection.successTitle}</h3>
              <p className="measure mt-3 leading-relaxed text-muted">
                {nb(
                  done.copied
                    ? bookingSection.successText
                    : bookingSection.successTextNoCopy,
                )}
              </p>
              <a
                href={contact.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex h-13 items-center gap-2 rounded-full bg-accent px-7 font-semibold text-white shadow-[0_14px_30px_-14px_color-mix(in_srgb,var(--color-accent)_80%,transparent)] transition-colors hover:bg-accent-dark"
              >
                <ZaloIcon width={22} height={22} style={{ "--zalo-text": "var(--color-accent)" } as React.CSSProperties} />
                {bookingSection.successCta}
              </a>
              <button
                type="button"
                onClick={() => {
                  setDone(null);
                  setF(EMPTY);
                }}
                className="mt-4 text-sm font-medium text-brand underline-offset-4 hover:underline"
              >
                {bookingSection.resetCta}
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-branch`} className="mb-1.5 block text-sm font-semibold text-ink">
                  Chọn cơ sở <span className="text-accent">*</span>
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Chọn cơ sở">
                  {branches.map((b, i) => {
                    const on = f.branch === b.id;
                    return (
                      <label
                        key={b.id}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm transition-colors ${
                          on ? "border-brand bg-brand-soft text-brand" : `${border("branch")} bg-white text-ink hover:border-brand/40`
                        }`}
                      >
                        <input
                          type="radio"
                          name="branch"
                          value={b.id}
                          checked={on}
                          onChange={set("branch")}
                          className="size-4 accent-brand"
                          {...(i === 0 ? a11y("branch") : {})}
                        />
                        <span className="leading-tight">
                          <span className="block font-semibold">{b.area}</span>
                          <span className="block text-xs text-muted">{b.city}</span>
                        </span>
                      </label>
                    );
                  })}
                </div>
                {err("branch")}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-pkg`} className="mb-1.5 block text-sm font-semibold text-ink">
                  Gói chụp <span className="text-accent">*</span>
                </label>
                <div className="relative">
                  <select
                    {...a11y("pkg")}
                    value={f.pkg}
                    onChange={set("pkg")}
                    className={`${fieldCls} ${border("pkg")} appearance-none pr-11`}
                  >
                    <option value="">-- Chọn gói --</option>
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} – {p.price ?? "Liên hệ"}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted" />
                </div>
                {err("pkg")}
              </div>

              <div>
                <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm font-semibold text-ink">
                  Ngày chụp <span className="text-accent">*</span>
                </label>
                <input
                  {...a11y("date")}
                  type="date"
                  min={today || undefined}
                  value={f.date}
                  onChange={set("date")}
                  className={`${fieldCls} ${border("date")}`}
                />
                {err("date")}
              </div>

              <div>
                <label htmlFor={`${uid}-slot`} className="mb-1.5 block text-sm font-semibold text-ink">
                  Khung giờ <span className="text-accent">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Khung giờ">
                  {timeSlots.map((s, i) => {
                    const on = f.slot === s.value;
                    return (
                      <label
                        key={s.value}
                        className={`flex h-12 cursor-pointer items-center justify-center rounded-xl border px-1 text-center text-[0.8125rem] font-medium transition-colors ${
                          on ? "border-brand bg-brand text-white" : `${border("slot")} bg-white text-ink hover:border-brand/40`
                        }`}
                      >
                        <input
                          type="radio"
                          name="slot"
                          value={s.value}
                          checked={on}
                          onChange={set("slot")}
                          className="sr-only"
                          {...(i === 0 ? a11y("slot") : {})}
                        />
                        {s.label}
                      </label>
                    );
                  })}
                </div>
                {err("slot")}
              </div>

              <div>
                <label htmlFor={`${uid}-people`} className="mb-1.5 block text-sm font-semibold text-ink">
                  Số người <span className="text-accent">*</span>
                </label>
                <input
                  {...a11y("people")}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={50}
                  placeholder="VD: 4"
                  value={f.people}
                  onChange={set("people")}
                  className={`${fieldCls} ${border("people")}`}
                />
                {err("people")}
              </div>

              <div>
                <label htmlFor={`${uid}-name`} className="mb-1.5 block text-sm font-semibold text-ink">
                  Họ tên <span className="text-accent">*</span>
                </label>
                <input
                  {...a11y("name")}
                  type="text"
                  autoComplete="name"
                  placeholder="Tên bố / mẹ"
                  value={f.name}
                  onChange={set("name")}
                  className={`${fieldCls} ${border("name")}`}
                />
                {err("name")}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-phone`} className="mb-1.5 block text-sm font-semibold text-ink">
                  Số điện thoại / Zalo <span className="text-accent">*</span>
                </label>
                <input
                  {...a11y("phone")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="VD: 0985 329 226"
                  value={f.phone}
                  onChange={set("phone")}
                  className={`${fieldCls} ${border("phone")}`}
                />
                {err("phone")}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-note`} className="mb-1.5 block text-sm font-semibold text-ink">
                  Ghi chú <span className="font-normal text-muted">(không bắt buộc)</span>
                </label>
                <textarea
                  id={`${uid}-note`}
                  rows={3}
                  placeholder="Concept mong muốn, độ tuổi của bé..."
                  value={f.note}
                  onChange={set("note")}
                  className={`${fieldCls} h-auto resize-none border-field py-3`}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-snug text-ink">
                  <span className="relative mt-px flex size-6 shrink-0">
                    <input
                      {...a11y("consent")}
                      type="checkbox"
                      checked={f.consent}
                      onChange={(e) => {
                        const consent = e.target.checked;
                        setF((prev) => ({ ...prev, consent }));
                        if (consent && errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                      }}
                      className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                    />
                    <span
                      aria-hidden
                      className={`flex size-6 items-center justify-center rounded-lg border-2 bg-white text-transparent transition-colors peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand/20 ${
                        errors.consent ? "border-accent" : "border-field"
                      }`}
                    >
                      <CheckIcon width={14} height={14} strokeWidth={3} />
                    </span>
                  </span>
                  <span>{nb(bookingSection.consent)}</span>
                </label>
                {err("consent")}
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex h-14 w-full items-center justify-center rounded-full bg-accent text-base font-semibold text-white shadow-[0_14px_30px_-14px_color-mix(in_srgb,var(--color-accent)_80%,transparent)] transition-colors hover:bg-accent-dark"
                >
                  {bookingSection.submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
