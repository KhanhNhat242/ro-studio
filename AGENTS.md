<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Rô Studio — Quy tắc dự án (BẮT BUỘC)

Website demo đặt lịch chụp ảnh cho **Rô Studio** (Đà Nẵng – Quảng Nam). Mọi việc thêm/sửa trong repo này — bởi người hay AI — đều phải tuân theo các quy tắc dưới đây.

## 1. Nguồn sự thật

- **`docs/REQUIREMENTS.md` là nguồn duy nhất** cho nội dung, giá, dịch vụ, chức năng. Đọc file này trước khi làm bất kỳ việc gì.
- **Yêu cầu trước, code sau**: thay đổi phạm vi/nội dung → sửa `docs/REQUIREMENTS.md` (kèm dòng trong mục "Lịch sử thay đổi") rồi mới sửa code. Code không được nói khác tài liệu.
- Phân biệt nhãn **[PHIẾU] / [SUY RA] / [THIẾU]** trong tài liệu: [PHIẾU] không được tự ý đổi; [SUY RA] được chỉnh khi có lý do; [THIẾU] thì dùng placeholder + `TODO(REQ-xx)`, không tự bịa.
- Khi gặp điểm chưa rõ không có trong tài liệu: thêm vào mục "Câu hỏi mở" thay vì đoán.

## 2. Nội dung — không bịa

- Giá và quyền lợi gói chụp phải **khớp từng chữ số** với `docs/REQUIREMENTS.md` §4 (499K / 699K / 999K, số ảnh, kích thước 15x21, 20x30, số bối cảnh). Không thêm giá gạch, % giảm, quà tặng, quyền lợi không có trong phiếu.
- Không bịa: địa chỉ cơ sở, giờ mở cửa, nội dung ưu đãi, số lượt đánh giá, giải thưởng. Dùng placeholder có `TODO`.
- Feedback mẫu phải có `isSample: true` trong dữ liệu; không gán lời nhận xét bịa cho tên người thật.
- Hotline: `0985329226` (hiển thị `0985 329 226`). Zalo `https://zalo.me/0985329226`. Messenger `https://m.me/rostudiodanang`. Facebook `https://www.facebook.com/rostudiodanang/`. Không dùng số/link khác.
- Toàn bộ chữ hiển thị là **tiếng Việt có dấu đầy đủ**, đúng chính tả. Tên thương hiệu luôn viết **"Rô Studio"**.
- Giọng văn thân thiện, gần gũi, rõ ràng (khách hàng là bố mẹ trẻ, gia đình, phân khúc bình dân – tầm trung).

## 3. Dữ liệu tập trung

- Mọi nội dung có thể thay đổi (thông tin liên hệ, cơ sở, gói giá, nhóm gallery, ưu đãi theo mùa, feedback, link mạng xã hội) nằm trong **`lib/site-data.ts`** (có type TypeScript), không hard-code rải rác trong component.
- ID gói và nhóm gallery dùng đúng ID trong `docs/REQUIREMENTS.md` (`be-thoi-noi`, `gia-dinh-be`, `phong-dai-gia-dinh`, `ca-nhan`, `khac`).
- Banner ưu đãi có `startDate`/`endDate` trong dữ liệu; đổi mùa = đổi dữ liệu, không sửa component.

## 4. Thiết kế

- Màu: **xanh rêu đậm (forest green) + trắng** là chủ đạo; nền **kem/trắng**; **đỏ chỉ dùng cho nút CTA và giá** — không dùng đỏ cho tiêu đề, icon, trang trí.
- Dùng design tokens (CSS variables trong `app/globals.css` + `@theme` của Tailwind), **không hard-code mã màu hex trong component**. Giá trị token theo `docs/REQUIREMENTS.md` §6.
- Phong cách: ấm áp, sạch sẽ, hiện đại; ảnh gia đình là nhân vật chính, UI không được lấn át ảnh.
- Font phải hỗ trợ subset `vietnamese` (kiểm tra dấu: "ằ ẩ ặ ễ ộ ữ ỹ đ"). Không dùng font chỉ có subset `latin` cho chữ tiếng Việt.
- Tái sử dụng hệ animation sẵn có trong `globals.css` (`data-reveal`, `.reveal-zoom`, `.deco-float`, `.lightbox-fade`) thay vì tạo hệ mới. Mọi animation mới phải tắt được với `prefers-reduced-motion`.

## 5. Chuyển đổi (mục tiêu: đặt lịch / nhận tư vấn)

- Mỗi section phải có đường dẫn tới hành động: Đặt lịch, Gọi, Zalo hoặc Messenger.
- Nút liên hệ nổi (Gọi / Zalo / Messenger) có mặt trên mọi trang và không che nút gửi form trên mobile.
- Nút "Đặt lịch gói này" trên thẻ giá phải cuộn tới form và điền sẵn gói.
- Form đặt lịch / nhận tư vấn tối thiểu gồm: cơ sở, gói chụp, ngày giờ, số người, họ tên, SĐT và **ô đồng ý bắt buộc** "Tôi đồng ý để Rô Studio liên hệ xác nhận lịch; thông tin được bảo mật." (chưa tick thì không gửi). Validate SĐT Việt Nam; không cho chọn ngày quá khứ; thông báo lỗi bằng tiếng Việt.
- Khi chưa có backend nhận form: không hiển thị như thể đã lưu thành công thật — ghi `TODO(REQ-F1-backend)` và đưa khách sang Zalo để xác nhận.

## 6. Kỹ thuật

- Stack cố định: **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Ant Design v6** (`@ant-design/nextjs-registry`). Không thêm thư viện UI/CSS khác; thêm dependency mới phải có lý do rõ ràng.
- Next.js bản này có thay đổi lớn (xem block ở đầu file): kiểm tra tài liệu/khai báo kiểu trong `node_modules/next` trước khi dùng API; `next.config.ts` đang bật `cacheComponents` và `partialPrefetching`.
- Mặc định **Server Component**; chỉ thêm `'use client'` cho phần thật sự cần tương tác (form, tab gallery, lightbox, carousel). Không đặt `'use client'` ở cấp page nếu không cần.
- Cấu trúc thư mục:
  - `app/` — route, `layout.tsx`, `globals.css`.
  - `components/sections/` — từng section của trang (`Hero.tsx`, `Pricing.tsx`, ...).
  - `components/ui/` — thành phần dùng chung (nút, thẻ, ...).
  - `lib/site-data.ts` — dữ liệu nội dung; `lib/` — tiện ích.
  - `public/images/<nhóm>/` — ảnh, tên file không dấu, gạch ngang (`be-thoi-noi/01.webp`).
- Ảnh: luôn dùng `next/image`, có `alt` tiếng Việt có nghĩa, `sizes` phù hợp; chỉ ảnh hero được `priority`. Bản đồ nhúng phải lazy load.
- `app/layout.tsx`: `<html lang="vi">`, metadata (title, description, Open Graph) tiếng Việt về Rô Studio — không để lại nội dung template ("Booking Homestay", "Create Next App").
- Mobile-first; kiểm tra tối thiểu ở 360px, 390px, 768px, 1280px. Không để tràn ngang.
- Accessibility: tương phản đạt WCAG AA, nút/link có nhãn rõ ràng (`aria-label` tiếng Việt cho nút chỉ có icon), điều hướng được bằng bàn phím.
- Meta Pixel / tracking: cấu hình qua biến môi trường (`NEXT_PUBLIC_*`), không hard-code ID; không commit `.env*`.

## 7. Trước khi báo "xong"

1. `npm run lint` và `npm run build` chạy không lỗi.
2. Đối chiếu lại với `docs/REQUIREMENTS.md`: giá, quyền lợi, thông tin liên hệ, 7 chức năng F-1 → F-7.
3. Xem thử trên khổ mobile và desktop.
4. Liệt kê các `TODO(REQ-…)` còn lại và câu hỏi mở cho sale.
5. Nếu có thay đổi yêu cầu: đã cập nhật `docs/REQUIREMENTS.md` + lịch sử thay đổi.
