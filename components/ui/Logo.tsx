import Image from "next/image";
import logoWhite from "@/public/images/brand/logo-white.png";
import logoGreen from "@/public/images/brand/logo-green.png";

type Props = { variant?: "white" | "green"; className?: string; preload?: boolean };

/** Logo chữ viết tay "Rô Studio" — đã tách nền (trong suốt) để đặt trên mọi nền */
export default function Logo({ variant = "white", className = "h-9 w-auto", preload }: Props) {
  return (
    <Image
      src={variant === "white" ? logoWhite : logoGreen}
      alt="Rô Studio"
      className={className}
      sizes="160px"
      preload={preload}
    />
  );
}
