/**
 * Dữ liệu nội dung toàn site — nguồn: docs/REQUIREMENTS.md (Phiếu Dev 106).
 * KHÔNG hard-code nội dung trong component. Sửa nội dung = sửa file này (và tài liệu nếu đổi yêu cầu).
 */
import type { StaticImageData } from "next/image";

import heroFamily from "@/public/images/hero/gia-dinh-4-nguoi.webp";
import svcBe from "@/public/images/services/be-thoi-noi.webp";
import svcGiaDinhBe from "@/public/images/services/gia-dinh-be.webp";
import svcPhongDai from "@/public/images/services/phong-dai-gia-dinh.webp";
import svcKhac from "@/public/images/services/khac.webp";
import uspPhoto from "@/public/images/sections/usp.webp";
import bookingPhoto from "@/public/images/sections/dat-lich.webp";

import be01 from "@/public/images/gallery/be-thoi-noi/01.webp";
import be02 from "@/public/images/gallery/be-thoi-noi/02.webp";
import be03 from "@/public/images/gallery/be-thoi-noi/03.webp";
import be04 from "@/public/images/gallery/be-thoi-noi/04.webp";
import be05 from "@/public/images/gallery/be-thoi-noi/05.webp";
import be06 from "@/public/images/gallery/be-thoi-noi/06.webp";
import be07 from "@/public/images/gallery/be-thoi-noi/07.webp";
import be08 from "@/public/images/gallery/be-thoi-noi/08.webp";
import be09 from "@/public/images/gallery/be-thoi-noi/09.webp";
import be10 from "@/public/images/gallery/be-thoi-noi/10.webp";
import be11 from "@/public/images/gallery/be-thoi-noi/11.webp";
import be12 from "@/public/images/gallery/be-thoi-noi/12.webp";
import be13 from "@/public/images/gallery/be-thoi-noi/13.webp";
import be14 from "@/public/images/gallery/be-thoi-noi/14.webp";
import be15 from "@/public/images/gallery/be-thoi-noi/15.webp";
import be16 from "@/public/images/gallery/be-thoi-noi/16.webp";
import be17 from "@/public/images/gallery/be-thoi-noi/17.webp";
import be18 from "@/public/images/gallery/be-thoi-noi/18.webp";
import gd01 from "@/public/images/gallery/gia-dinh/01.webp";
import gd02 from "@/public/images/gallery/gia-dinh/02.webp";
import gd03 from "@/public/images/gallery/gia-dinh/03.webp";
import gd04 from "@/public/images/gallery/gia-dinh/04.webp";
import gd05 from "@/public/images/gallery/gia-dinh/05.webp";
import gd06 from "@/public/images/gallery/gia-dinh/06.webp";
import gd07 from "@/public/images/gallery/gia-dinh/07.webp";
import gd08 from "@/public/images/gallery/gia-dinh/08.webp";
import gd09 from "@/public/images/gallery/gia-dinh/09.webp";
import gd10 from "@/public/images/gallery/gia-dinh/10.webp";
import gd11 from "@/public/images/gallery/gia-dinh/11.webp";
import gd12 from "@/public/images/gallery/gia-dinh/12.webp";
import gd13 from "@/public/images/gallery/gia-dinh/13.webp";
import gd14 from "@/public/images/gallery/gia-dinh/14.webp";
import gd15 from "@/public/images/gallery/gia-dinh/15.webp";
import gd16 from "@/public/images/gallery/gia-dinh/16.webp";
import gd17 from "@/public/images/gallery/gia-dinh/17.webp";
import cn01 from "@/public/images/gallery/ca-nhan/01.webp";
import cn02 from "@/public/images/gallery/ca-nhan/02.webp";
import cn03 from "@/public/images/gallery/ca-nhan/03.webp";
import cn04 from "@/public/images/gallery/ca-nhan/04.webp";
import cn05 from "@/public/images/gallery/ca-nhan/05.webp";
import cn06 from "@/public/images/gallery/ca-nhan/06.webp";
import cn07 from "@/public/images/gallery/ca-nhan/07.webp";
import bau01 from "@/public/images/gallery/bau/01.webp";
import bau02 from "@/public/images/gallery/bau/02.webp";
import bau03 from "@/public/images/gallery/bau/03.webp";
import bau04 from "@/public/images/gallery/bau/04.webp";
import bau05 from "@/public/images/gallery/bau/05.webp";

/* ------------------------------------------------------------------ */
/* Liên hệ                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  brand: "Rô Studio",
  legalName: "Rô Studio - Chụp Ảnh Gia Đình Và Em Bé Đà Nẵng",
  phone: "0985329226",
  phoneDisplay: "0985 329 226",
  phoneHref: "tel:0985329226",
  zaloHref: "https://zalo.me/0985329226",
  messengerHref: "https://m.me/rostudiodanang",
  facebookHref: "https://www.facebook.com/rostudiodanang/",
  mapsHref: "https://maps.app.goo.gl/fa3PXmHWX7DQpRM66",
  followers: "16K+",
} as const;

export const nav = [
  { href: "#dich-vu", label: "Dịch vụ" },
  { href: "#bang-gia", label: "Bảng giá" },
  { href: "#thu-vien", label: "Thư viện ảnh" },
  { href: "#co-so", label: "Cơ sở" },
  { href: "#dat-lich", label: "Liên hệ" },
] as const;

/* ------------------------------------------------------------------ */
/* Gói chụp — ĐÚNG Phiếu Dev 106 (REQUIREMENTS §4)                      */
/* ------------------------------------------------------------------ */

export type PackageId = "be-thoi-noi" | "gia-dinh-be" | "phong-dai-gia-dinh" | "ca-nhan" | "khac";

export type Package = {
  id: PackageId;
  name: string;
  shortName: string;
  /** null = "Liên hệ" — TODO(REQ-Q2): chờ giá từ sale */
  price: string | null;
  priceFull: string | null;
  benefits: string[];
  /** Gói chưa có giá hiển thị dạng vé: tên ngắn gọn trên vé */
  ticketTitle?: string;
  featured?: boolean;
};

export const packages: Package[] = [
  {
    id: "be-thoi-noi",
    name: "Chụp ảnh cho bé / thôi nôi",
    shortName: "Bé / thôi nôi",
    price: "499K",
    priceFull: "499.000đ",
    benefits: ["10 ảnh 15x21 ép da kèm album", "1 ảnh bàn 20x30", "2 bối cảnh"],
  },
  {
    id: "gia-dinh-be",
    name: "Chụp ảnh gia đình và bé",
    shortName: "Gia đình và bé",
    price: "699K",
    priceFull: "699.000đ",
    benefits: ["2 bối cảnh", "13 ảnh chỉnh", "1 ảnh bàn 20x30"],
    // [SUY RA] gói nổi bật — TODO(REQ-Q-featured): sale xác nhận nhãn "Bố mẹ chọn nhiều nhất"
    featured: true,
  },
  {
    id: "ca-nhan",
    name: "Chụp ảnh cá nhân",
    shortName: "Cá nhân",
    price: "999K",
    priceFull: "999.000đ",
    benefits: ["10 ảnh chỉnh", "Tặng makeup beauty"],
  },
  {
    id: "phong-dai-gia-dinh",
    name: "Chụp ảnh phóng đại gia đình",
    shortName: "Phóng đại gia đình",
    price: null,
    priceFull: null,
    benefits: ["Trang phục tone-sur-tone cả nhà"],
    ticketTitle: "Phóng đại gia đình",
  },
  {
    id: "khac",
    name: "Chụp ảnh sinh nhật, ảnh bầu, ảnh doanh nhân & concept Noel",
    shortName: "Sinh nhật / Bầu / Doanh nhân / Noel",
    price: null,
    priceFull: null,
    benefits: ["Concept theo mùa (Noel)"],
    ticketTitle: "Sinh nhật, bầu, doanh\u00a0nhân\u00a0&\u00a0Noel",
  },
];

export const featuredBadge = "Bố mẹ chọn nhiều nhất";

/** Quyền lợi chung — lấy từ USP (REQUIREMENTS §5) */
export const commonBenefits = [
  "Không giới hạn file gốc",
  "Tặng toàn bộ file gốc resize",
  "Hỗ trợ trang phục cả nhà",
  "Ekip hướng dẫn tạo dáng",
];

/* ------------------------------------------------------------------ */
/* Vé (components/ui/Ticket.tsx)                                       */
/* ------------------------------------------------------------------ */

export type TicketContent = {
  /** Chữ dọc ở cuống trái */
  side: string;
  caption: string;
  title: string;
  /** Hai vế của dòng giữa, ngăn bởi ô "&" hoặc icon */
  info: [string, string];
  /** Dòng đáy: trái · giữa (đậm) · phải; để "" nếu không dùng */
  foot: [string, string, string];
  /** Chữ chạy vòng tròn và chữ giữa dấu ở cuống phải */
  sealRing: string;
  sealText: [string, string];
};

/* ------------------------------------------------------------------ */
/* Banner ưu đãi theo mùa (F-6)                                         */
/* ------------------------------------------------------------------ */

export const seasonalPromo = {
  // TODO(REQ-Q3): nội dung + thời hạn ưu đãi thật do sale cung cấp
  startDate: "2026-12-01",
  endDate: "2026-12-31",
  tag: "Concept Noel",
  title: "Concept Noel đã lên kệ – đặt lịch sớm giữ khung giờ đẹp",
  titleShort: "Concept Noel đã lên kệ – giữ lịch sớm nhé!",
  message: "Phông Noel ấm áp cho bé và cả nhà, trang phục có sẵn – nhắn Rô để chọn ngày chụp.",
  cta: "Giữ lịch ngay",
  /** Section ưu đãi riêng (giữa hero và Dịch vụ) */
  sectionTitle: "Mùa Noel ở Rô Studio",
  /** Vé 1 → form đặt lịch */
  ticket: {
    side: "Rô Studio xin mời",
    caption: "Mời cả nhà đến với",
    title: "Concept Noel",
    info: ["Phông Noel", "Trang phục"],
    foot: ["Cùng Rô", "Đặt lịch sớm", "Giữ giờ đẹp"],
    sealRing: "MÙA NOEL Ở RÔ STUDIO • CHO BÉ VÀ CẢ NHÀ •",
    sealText: ["Giữ", "lịch"],
  } satisfies TicketContent,
  /** Vé 2 → nhắn Zalo */
  contactTicket: {
    side: "Rô Studio xin chào",
    caption: "Nhắn Zalo hoặc gọi Rô",
    title: "Giữ lịch chụp",
    info: ["Hotline", "Zalo"],
    foot: [`${contact.followers} theo dõi`, contact.phoneDisplay, "3 cơ sở"],
    sealRing: "RÔ TƯ VẤN CHỌN NGÀY • GỌI HOẶC NHẮN ZALO •",
    sealText: ["Nhắn", "Zalo"],
  } satisfies TicketContent,
  contactAria: "Nhắn Zalo Rô Studio để giữ lịch chụp concept Noel",
};

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const hero = {
  kicker: "Rô Studio · Đà Nẵng – Quảng Nam",
  title: "Phim trường gia đình & em bé số 1 Đà Nẵng – Quảng Nam",
  titleLines: { pre: "Phim trường", highlight: "gia đình & em bé", mid: "số 1", post: "Đà Nẵng – Quảng Nam" },
  lead: "Trang phục tone-sur-tone cho cả nhà, ekip hướng dẫn tạo dáng và gói chụp rõ ràng từ 499K – Rô lưu giữ khoảnh khắc ấm áp nhất của gia đình bạn.",
  followersBadge: "người theo dõi trên Facebook",
  primaryCta: "Đặt lịch ngay",
  image: heroFamily,
  imageAlt: "Gia đình bốn người mặc áo dài kem tone-sur-tone, hai bé cầm bao lì xì bên cành đào tại Rô Studio",
};

/* ------------------------------------------------------------------ */
/* Dịch vụ                                                             */
/* ------------------------------------------------------------------ */

export const servicesSection = {
  title: "5 dịch vụ chụp ảnh cho cả nhà",
  lead: "Từ cột mốc đầu đời của bé đến bức ảnh đại gia đình – Rô có concept cho mọi dịp.",
  cta: "Đặt lịch",
  hotlineLabel: "Gọi đặt lịch:",
};

export const services: {
  id: PackageId;
  title: string;
  desc: string;
  image: StaticImageData;
  alt: string;
  /** Ảnh có chủ thể lệch trái: ở carousel Dịch vụ giữ trọn khung hình, căn mép phải (phần trống lấp bằng chính ảnh làm mờ)
   *  để đường cắt chéo bên trái ảnh lớn không cắt vào mặt */
  fit?: "contain-right";
}[] = [
  {
    id: "be-thoi-noi",
    title: "Chụp ảnh cho bé / thôi nôi",
    desc: "Lưu cột mốc đầu đời của bé với 2 bối cảnh, album ép da và ảnh bàn xinh xắn.",
    image: svcBe,
    alt: "Bé trai mặc yếm kaki ngồi trên bậc gỗ giữa phông cây xanh",
  },
  {
    id: "gia-dinh-be",
    title: "Chụp ảnh gia đình và bé",
    desc: "Bố mẹ và bé cùng lên hình 2 bối cảnh, nhận 13 ảnh chỉnh và ảnh bàn 20x30.",
    image: svcGiaDinhBe,
    alt: "Mẹ váy trắng cầm hoa hồng đỏ nắm tay con gái váy công chúa",
  },
  {
    id: "phong-dai-gia-dinh",
    title: "Chụp ảnh phóng đại gia đình",
    desc: "Ông bà, cha mẹ, con cháu diện tone-sur-tone – Rô hỗ trợ trang phục cho cả nhà.",
    image: svcPhongDai,
    alt: "Đại gia đình mặc áo dài đỏ đồng điệu trên phông xanh rêu",
  },
  {
    id: "ca-nhan",
    title: "Chụp ảnh cá nhân",
    desc: "10 ảnh chỉnh, tặng makeup beauty – bộ ảnh chân dung tự tin, rạng rỡ cho riêng bạn.",
    image: cn07,
    alt: "Cô gái áo dài hồng đứng cạnh bức tường trắng phủ dây leo",
  },
  {
    id: "khac",
    title: "Sinh nhật, bầu, doanh nhân & concept mùa",
    desc: "Thêm concept cho mọi dịp: sinh nhật, đón con chào đời, ảnh doanh nhân và concept Noel.",
    image: svcKhac,
    alt: "Bé gái váy đỏ ngồi sofa da đen với chữ HBD mừng sinh nhật",
  },
];

/* ------------------------------------------------------------------ */
/* Vì sao chọn Rô (USP)                                                */
/* ------------------------------------------------------------------ */

export const whySection = {
  title: "Vì sao bố mẹ chọn Rô Studio",
  image: uspPhoto,
  imageAlt: "Đại gia đình áo dài kem quây quần bên mâm ngũ quả, lá dong trên chiếu đỏ",
  /** Thẻ đầu tiên của carousel = USP #1 [PHIẾU] */
  headline: hero.title,
  headlineLead: "Bối cảnh gia đình, em bé, thôi nôi đã dựng sẵn – cả nhà chỉ cần đến và lên hình.",
  cta: "Đặt lịch ngay",
};

/** 4 USP = 4 thẻ sau USP #1 trong carousel (gộp "file gốc" + "file resize"; "Giá rõ ràng" đã có ở Bảng giá). Ảnh lấy từ gallery của Rô (cùng alt) */
export const usps: { title: string; desc: string; image: StaticImageData; alt: string }[] = [
  { title: "3 cơ sở gần nhà", desc: "2 cơ sở Đà Nẵng, 1 cơ sở Quảng Nam – bố mẹ chọn nơi gần nhà nhất.", image: gd01, alt: "Gia đình 4 người áo dài kem bên cành đào" },
  { title: "Không giới hạn file gốc", desc: "Chụp bao nhiêu nhận bấy nhiêu file gốc, kèm toàn bộ file resize gọn nhẹ tiện đăng mạng xã hội và lưu giữ lâu dài.", image: gd03, alt: "Đại gia đình áo dài đỏ trên phông xanh rêu" },
  { title: "Trang phục cho cả nhà", desc: "Vest, váy, giày, phụ kiện đều có sẵn – cả nhà chỉ cần đến và lên hình.", image: be01, alt: "Bé trai mặc yếm kaki ngồi trên bậc gỗ phông cây xanh" },
  { title: "Ekip hướng dẫn tạo dáng", desc: "Không quen đứng trước ống kính? Ekip Rô hướng dẫn từng tư thế tự nhiên cho cả nhà.", image: gd04, alt: "Mẹ váy trắng nắm tay con gái váy công chúa" },
];

/* ------------------------------------------------------------------ */
/* Bảng giá                                                            */
/* ------------------------------------------------------------------ */

export const pricingSection = {
  title: "Bảng giá rõ ràng, dễ chọn",
  cta: "Đặt lịch gói này",
  contactCta: "Nhận báo giá",
  contactPrice: "Liên hệ",
  commonTitle: "Mọi gói đều được",
  extrasTitle: "Gói theo yêu cầu",
  /** Phần chữ chung trên vé "Gói theo yêu cầu" */
  extrasTicket: {
    side: "Gói theo yêu cầu",
    caption: "Chụp ảnh",
    priceLabel: "Giá gói",
    sealRing: "RÔ STUDIO • CHỤP ẢNH GIA ĐÌNH & EM BÉ •",
    sealText: ["Nhận", "tư vấn"] as [string, string],
  },
};

/* ------------------------------------------------------------------ */
/* Gallery (F-4)                                                       */
/* ------------------------------------------------------------------ */

export type GalleryGroupId = "be-thoi-noi" | "gia-dinh" | "ca-nhan" | "bau" | "doanh-nhan";

export type GalleryImage = { src: StaticImageData; alt: string };

export const gallerySection = {
  title: "Khoảnh khắc thật tại Rô Studio",
  emptyTitle: "Album đang được Rô cập nhật",
  emptyText: "Nhắn Zalo để Rô gửi bố mẹ ảnh mẫu mới nhất của nhóm dịch vụ này.",
  emptyCta: "Xem ảnh mẫu qua Zalo",
  more: "Xem thêm ảnh",
};

export const galleryGroups: { id: GalleryGroupId; label: string; images: GalleryImage[] }[] = [
  {
    id: "be-thoi-noi",
    label: "Bé / thôi nôi",
    images: [
      { src: be01, alt: "Bé trai mặc yếm kaki ngồi trên bậc gỗ phông cây xanh" },
      { src: be02, alt: "Bé sơ sinh đội mũ len, đeo tai nghe nằm trong quần jean" },
      { src: be03, alt: "Bé gái váy nhung đỏ mừng sinh nhật 4 tuổi bên bánh kem" },
      { src: be04, alt: "Bé trai vest nâu đeo kính râm tạo dáng trên ghế" },
      { src: be05, alt: "Bé gái váy đỏ ôm bánh kem trên sofa với chữ HBD" },
      { src: be06, alt: "Bé trai concept bìa tạp chí thời trang phông xanh dương" },
      { src: be07, alt: "Bé gái váy đỏ dang tay vui đùa trước chữ HBD" },
      { src: be08, alt: "Bé sơ sinh đeo tai nghe cười tươi" },
      { src: be09, alt: "Bé trai đeo kính râm, vest nâu concept thời trang" },
      { src: be10, alt: "Bé gái váy đỏ nằm trên sofa da đen ôm số 4" },
      { src: be11, alt: "Cận cảnh bé trai mặc yếm cười tươi" },
      { src: be12, alt: "Bé gái váy đỏ nhảy múa trước sofa da đen" },
      { src: be13, alt: "Bé trai concept lookbook cầm radio cổ" },
      { src: be14, alt: "Bé trai ngồi ghế xếp trên sàn caro concept thời trang" },
      { src: be15, alt: "Bé trai đứng bên bàn gỗ giữa cây xanh, phong cách vintage" },
      { src: be16, alt: "Bé gái váy đỏ ngồi sofa với chữ HBD mừng sinh nhật" },
      { src: be17, alt: "Bé trai đội mũ len ôm radio cổ" },
      { src: be18, alt: "Bé sơ sinh nằm nghiêng đeo tai nghe trên nền báo" },
    ],
  },
  {
    id: "gia-dinh",
    label: "Gia đình",
    images: [
      { src: gd01, alt: "Gia đình 4 người áo dài kem bên cành đào" },
      { src: gd02, alt: "Đại gia đình nhiều thế hệ áo dài trắng kem" },
      { src: gd03, alt: "Đại gia đình áo dài đỏ trên phông xanh rêu" },
      { src: gd04, alt: "Mẹ váy trắng nắm tay con gái váy công chúa" },
      { src: gd05, alt: "Đại gia đình áo dài đỏ cầm bảng Chúc Mừng Năm Mới" },
      { src: gd06, alt: "Gia đình áo dài kem cầm câu đối đỏ" },
      { src: gd07, alt: "Đại gia đình quây quần bên mâm ngũ quả trên chiếu đỏ" },
      { src: gd08, alt: "Mẹ và con gái cầm hoa hồng đỏ phông trắng" },
      { src: gd09, alt: "Đại gia đình áo dài đỏ ngồi ghế gỗ" },
      { src: gd10, alt: "Mẹ váy trắng dắt con gái váy công chúa bước đi" },
      { src: gd11, alt: "Đại gia đình áo dài kem cầm câu đối" },
      { src: gd12, alt: "Gia đình áo dài đỏ chụp dọc bên chậu hoa" },
      { src: gd13, alt: "Ông bà và con cháu áo dài kem ngồi ghế gỗ" },
      { src: gd14, alt: "Bố mẹ và hai con áo dài kem dưới mái ngói" },
      { src: gd15, alt: "Đại gia đình áo dài đỏ cầm câu đối Tết" },
      { src: gd16, alt: "Gia đình áo dài kem chụp dọc bên cành đào" },
      { src: gd17, alt: "Ông bà ngồi ghế gỗ, con cháu đứng phía sau" },
    ],
  },
  {
    id: "ca-nhan",
    label: "Cá nhân",
    // Ảnh từ public/images/library — khách/sale xác nhận là ảnh Rô chụp (2026-12-14)
    images: [
      { src: cn01, alt: "Cô gái váy cúp ngực trắng vung bó hoa hồng đỏ" },
      { src: cn02, alt: "Cô gái áo dài hồng ngồi giữa khu vườn đá, phía sau là bức tường đỏ và cây xanh" },
      { src: cn03, alt: "Cô gái áo dài hồng ngồi trên bậc đá trước cánh cửa gỗ trắng trong nắng chiều" },
      { src: cn04, alt: "Bé gái áo dài xanh ngọc cài trâm hoa, cầm túi rút trong không gian cổ điển" },
      { src: cn05, alt: "Cô gái áo dài hồng đứng dưới vòm đá, phía sau là mái ngói đỏ" },
      { src: cn06, alt: "Cô gái áo dài kem hồng ngồi trên bậc thềm gạch bông, bên chậu cây xanh" },
      { src: cn07, alt: "Cô gái áo dài hồng đứng cạnh bức tường trắng phủ dây leo" },
    ],
  },
  {
    id: "bau",
    label: "Bầu",
    images: [
      { src: bau01, alt: "Vợ chồng chụp ảnh bầu đón bé Bella với gấu bông" },
      { src: bau02, alt: "Mẹ bầu áo trắng được chồng ôm từ phía sau" },
      { src: bau03, alt: "Vợ chồng ngồi trên thảm cầm bảng chữ đón con" },
      { src: bau04, alt: "Vợ chồng giơ ảnh siêu âm và bảng chữ FAMILY" },
      { src: bau05, alt: "Mẹ bầu ngồi ghế, chồng đứng sau cầm ảnh siêu âm" },
    ],
  },
  // TODO(REQ-gallery-doanh-nhan): tab "Doanh nhân" đang ẩn (chưa có ảnh) — khi có ảnh thì thêm lại:
  // { id: "doanh-nhan", label: "Doanh nhân", images: [...] },
];

/* ------------------------------------------------------------------ */
/* Feedback (F-7) — NỘI DUNG MẪU                                       */
/* ------------------------------------------------------------------ */

export const testimonialsSection = {
  title: "Bố mẹ nói gì về Rô",
  /** Chữ viết tay ngắn đặt chồng dưới tiêu đề */
  script: "Cảm nhận",
  /** Ghi chú duy nhất khi còn feedback mẫu (isSample) — TODO(REQ-F7): bỏ khi có feedback thật */
  sampleNote: "Nội dung minh hoạ – Rô sẽ thay bằng cảm nhận thật từ Fanpage.",
};

// TODO(REQ-F7): thay bằng feedback thật từ Fanpage (Q-5). Không gán cho tên người thật.
export const testimonials: {
  name: string;
  meta: string;
  packageName: string;
  quote: string;
  isSample: boolean;
}[] = [
  {
    name: "Mẹ bé Na",
    meta: "Ngũ Hành Sơn, Đà Nẵng",
    packageName: "Gói bé / thôi nôi",
    quote:
      "Bé nhà mình khá nhát nhưng ekip dỗ rất khéo, chụp hai bối cảnh mà bé vẫn cười tươi. Album ép da cầm lên rất chắc tay, cả nhà ai xem cũng khen.",
    isSample: true,
  },
  {
    name: "Gia đình anh Minh",
    meta: "Liên Chiểu, Đà Nẵng",
    packageName: "Gói gia đình và bé",
    quote:
      "Cả nhà chỉ việc đến, trang phục tone-sur-tone Rô chuẩn bị sẵn từ áo dài tới giày. Giá rõ ràng ngay từ đầu, nhận file gốc đầy đủ nên rất yên tâm.",
    isSample: true,
  },
  {
    name: "Chị Thảo",
    meta: "Duy Xuyên, Quảng Nam",
    packageName: "Gói cá nhân",
    quote:
      "Lần đầu chụp ảnh beauty nên mình hơi ngại, may có ekip chỉ từng dáng tay, góc mặt. Makeup nhẹ nhàng hợp mình, ảnh chỉnh tự nhiên mà vẫn rất xinh.",
    isSample: true,
  },
];

/* ------------------------------------------------------------------ */
/* Form đặt lịch (F-1)                                                 */
/* ------------------------------------------------------------------ */

export const bookingSection = {
  title: "Đặt lịch chụp cùng Rô Studio",
  lead: "Điền vài thông tin rồi gửi qua Zalo – Rô tư vấn gói chụp, trang phục và giữ khung giờ đẹp cho cả nhà.",
  image: bookingPhoto,
  imageAlt: "Gia đình áo dài kem đứng bên nhau dưới mái ngói và cành đào",
  hotlineLabel: "Gọi tư vấn nhanh",
  zaloLabel: "Chat Zalo với Rô",
  submit: "Gửi thông tin đặt lịch",
  successTitle: "Thông tin đã sẵn sàng!",
  successText:
    "Rô đã chép sẵn nội dung đặt lịch. Bố mẹ bấm nút bên dưới, dán vào khung chat Zalo và gửi để Rô giữ lịch nhé.",
  successTextNoCopy:
    "Bố mẹ bấm nút bên dưới để nhắn Zalo cho Rô kèm ngày chụp, gói chụp và số người để Rô giữ lịch nhé.",
  successCta: "Nhắn Zalo để xác nhận nhanh",
  privacy: "Rô chỉ dùng thông tin này để liên hệ xác nhận lịch chụp.",
  /** Ô đồng ý (bắt buộc) trước khi gửi form */
  consent: "Tôi đồng ý để Rô Studio liên hệ xác nhận lịch; thông tin được bảo mật.",
  consentError: "Bố mẹ tick đồng ý để Rô liên hệ xác nhận lịch nhé",
  resetCta: "Đặt lịch khác",
};

// TODO(REQ-Q6): khung giờ thật của studio chưa có — tạm theo buổi
export const timeSlots = [
  { value: "Buổi sáng", label: "Sáng" },
  { value: "Buổi chiều", label: "Chiều" },
  { value: "Buổi tối", label: "Tối" },
];

/* ------------------------------------------------------------------ */
/* 3 cơ sở (F-5)                                                       */
/* ------------------------------------------------------------------ */

export type Branch = { id: string; city: string; area: string; address: string | null; mapQuery: string };

// TODO(REQ-Q1): địa chỉ chính xác từng cơ sở — khu vực đang [SUY RA] từ phiếu
export const branches: Branch[] = [
  { id: "ngu-hanh-son", city: "Đà Nẵng", area: "Ngũ Hành Sơn", address: null, mapQuery: "Rô Studio Ngũ Hành Sơn Đà Nẵng" },
  { id: "lien-chieu", city: "Đà Nẵng", area: "Liên Chiểu", address: null, mapQuery: "Rô Studio Liên Chiểu Đà Nẵng" },
  { id: "duy-xuyen", city: "Quảng Nam", area: "Duy Xuyên", address: null, mapQuery: "Rô Studio Duy Xuyên Quảng Nam" },
];

export const locationsSection = {
  title: "Ghé Rô tại 3 cơ sở",
  lead: "Chọn cơ sở gần nhà để xem bản đồ và chỉ đường.",
  addressPending: "Địa chỉ chi tiết: nhắn Rô để được gửi định vị",
  directions: "Chỉ đường",
  openMaps: "Mở Google Maps",
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  about:
    "Rô Studio – phim trường chụp ảnh gia đình và em bé tại Đà Nẵng – Quảng Nam. Trang phục có sẵn cho cả nhà, giá rõ ràng, nhận toàn bộ file gốc.",
  copyright: "© 2026 Rô Studio. Chụp Ảnh Gia Đình Và Em Bé Đà Nẵng.",
};
