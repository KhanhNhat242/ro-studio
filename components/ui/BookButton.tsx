"use client";

import type { ReactNode } from "react";
import type { PackageId } from "@/lib/site-data";

export const SELECT_PACKAGE_EVENT = "ro:select-package";

type Props = { packageId?: PackageId; className?: string; children: ReactNode; ariaLabel?: string };

/** Nút "Đặt lịch": cuộn tới form #dat-lich và (nếu có) chọn sẵn gói tương ứng */
export default function BookButton({ packageId, className = "", children, ariaLabel }: Props) {
  return (
    <a
      href="#dat-lich"
      aria-label={ariaLabel}
      className={className}
      onClick={() => {
        if (packageId) window.dispatchEvent(new CustomEvent(SELECT_PACKAGE_EVENT, { detail: packageId }));
      }}
    >
      {children}
    </a>
  );
}
