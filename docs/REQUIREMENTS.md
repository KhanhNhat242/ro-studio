# Tài liệu yêu cầu — Website demo Rô Studio

> **Nguồn duy nhất (single source of truth)** cho nội dung, phạm vi và chức năng của website.
> Chuyển từ **Phiếu Dev 106** (file `ro-studio.pdf`, do sale ghi). Mọi thay đổi yêu cầu phải sửa file này trước rồi mới sửa code (xem `AGENTS.md`).
>
> Quy ước ký hiệu trong file:
> - **[PHIẾU]** — có ghi trong phiếu, phải làm đúng, không tự ý sửa.
> - **[SUY RA]** — dev suy ra từ phiếu, hợp lý nhưng chưa được khách xác nhận.
> - **[THIẾU]** — phiếu để trống, cần sale/khách bổ sung. Trong lúc chờ: dùng placeholder, đánh dấu `TODO(REQ-xx)` trong code.

---

## 0. Thông tin phiếu

| Trường | Giá trị |
|---|---|
| STT phiếu | 106 |
| Mã DN (file sale) | DN0016 |
| Sale phụ trách | Tú Thông |
| Ưu tiên (GĐ chọn) | **Gấp** |
| Ngày giao hồ sơ | [THIẾU] |
| Hạn giao demo | [THIẾU] — phiếu nhắc "SALE GHI HẠN" |
| Khách đồng ý xem demo? | [THIẾU] |
| Ngày gửi khách / Phản hồi của khách | [THIẾU] |
| Dev phụ trách / Trạng thái demo / Link demo / Trạng thái gửi sale | Dev tự điền vào phiếu (3 ô vàng + trạng thái gửi sale). Chọn "Xong - chờ sale gửi" thì phiếu tự đóng. |

## 1. Thông tin doanh nghiệp

| Trường | Giá trị |
|---|---|
| Tên doanh nghiệp | **Rô Studio - Chụp Ảnh Gia Đình Và Em Bé Đà Nẵng** |
| Tên thương hiệu hiển thị | **Rô Studio** (viết đúng dấu "Rô", chữ R hoa) |
| Ngành | Studio (chụp ảnh) |
| Tỉnh / TP | Đà Nẵng |
| Người liên hệ | Hải Âu |
| SĐT / Zalo (hotline) | **0985329226** — hiển thị dạng `0985 329 226`, link `tel:0985329226` |
| Zalo | `https://zalo.me/0985329226` [SUY RA từ SĐT/Zalo] |
| Facebook Page | https://www.facebook.com/rostudiodanang/ |
| Messenger | `https://m.me/rostudiodanang` [SUY RA từ link Page] |
| Google Maps | https://maps.app.goo.gl/fa3PXmHWX7DQpRM66 (chỉ có **1** link — chưa rõ là cơ sở nào) |
| Website hiện tại | Không có |
| Ngôn ngữ | **Tiếng Việt** (chỉ một ngôn ngữ) |

## 2. Mục tiêu website

**[PHIẾU] Đặt lịch / nhận tư vấn.**

Hệ quả bắt buộc:
- Mọi section phải dẫn về một hành động chuyển đổi: **Đặt lịch** (form), **Gọi hotline**, **Chat Zalo**, **Chat Messenger**.
- CTA chính ("Đặt lịch ngay") xuất hiện: header, hero, mỗi thẻ bảng giá, banner ưu đãi, cuối trang.
- Studio đang chạy quảng cáo Meta → phần lớn traffic là **mobile, từ Facebook/Instagram**. Ưu tiên mobile-first và tốc độ tải trang. [SUY RA]

## 3. Khách hàng mục tiêu

**[PHIẾU]**
- Bố mẹ trẻ có con nhỏ.
- Gia đình nhiều thế hệ.
- Khu vực: Đà Nẵng (**Ngũ Hành Sơn, Liên Chiểu**) và Quảng Nam (**Duy Xuyên**).
- Nhóm phụ: cá nhân cần ảnh **beauty**, **doanh nhân**.
- Phân khúc giá: **bình dân – tầm trung**.

→ Giọng văn: thân thiện, gần gũi, rõ ràng, xưng "Rô" / "Rô Studio" — gọi khách là "bố mẹ", "cả nhà", "bạn". Không dùng giọng sang chảnh/xa cách. [SUY RA]

## 4. Dịch vụ & bảng giá

**[PHIẾU]** — giữ **đúng số liệu**, không làm tròn, không thêm quyền lợi không có trong phiếu.

| ID | Dịch vụ | Giá | Quyền lợi (đúng phiếu) |
|---|---|---|---|
| `be-thoi-noi` | Chụp ảnh cho bé / thôi nôi | **499K** | 10 ảnh 15x21 ép da kèm album · 1 ảnh bàn 20x30 · 2 bối cảnh |
| `gia-dinh-be` | Chụp ảnh gia đình và bé | **699K** | 2 bối cảnh · 13 ảnh chỉnh · 1 ảnh bàn 20x30 |
| `phong-dai-gia-dinh` | Chụp ảnh phóng đại gia đình | **Liên hệ** [THIẾU giá] | Trang phục tone-sur-tone cả nhà |
| `ca-nhan` | Chụp ảnh cá nhân | **999K** | 10 ảnh chỉnh · tặng makeup beauty |
| `khac` | Sinh nhật · Ảnh bầu · Ảnh doanh nhân · Concept theo mùa (Noel) | **Liên hệ** [THIẾU giá] | — |

Quyền lợi chung áp dụng cho các gói (lấy từ USP — xem §5): không giới hạn file gốc, tặng toàn bộ file gốc resize, hỗ trợ trang phục cả nhà, ekip hướng dẫn tạo dáng.

Lưu ý hiển thị:
- Viết giá dạng `499K` (đúng như phiếu); có thể kèm `499.000đ` ở chỗ cần rõ nghĩa. Không bịa giá gốc gạch ngang / % giảm.
- Bảng giá dạng **thẻ so sánh** (xem §7.3). Gói có giá (499K/699K/999K) là trọng tâm; gói "Liên hệ" hiển thị phụ.
- Gói nổi bật đề xuất: **699K Gia đình và bé** (gần nhất với USP "phim trường gia đình & em bé") [SUY RA — có thể đổi khi khách góp ý].

## 5. Điểm mạnh / USP

**[PHIẾU]** — dùng làm nội dung hero, section "Vì sao chọn Rô", và badge trên thẻ giá.

1. **Phim trường gia đình & em bé số 1 Đà Nẵng – Quảng Nam.** (Trong phiếu có ký tự thừa `""` sau câu — là lỗi gõ, bỏ đi.)
2. **3 cơ sở**: 2 tại Đà Nẵng, 1 tại Quảng Nam.
3. **Gói giá rõ ràng, dễ chốt**: 499K / 699K / 999K.
4. **Không giới hạn file gốc**, **tặng toàn bộ file gốc resize**.
5. **Hỗ trợ toàn bộ trang phục cho cả nhà**: vest, váy, giày, phụ kiện.
6. **Ekip hướng dẫn tạo dáng.**
7. **16K người theo dõi** Facebook (dùng làm social proof: "16K+ người theo dõi").
8. Đang chạy quảng cáo Meta (thông tin nội bộ — **không** hiển thị lên web; chỉ ảnh hưởng tới yêu cầu kỹ thuật ở §8).

## 6. Nhận diện thương hiệu

**[PHIẾU]**
- Màu chủ đạo: **xanh rêu đậm (forest green) + trắng** theo logo "Rô Studio".
- Màu nhấn: **đỏ** — chỉ dành cho **nút CTA và giá** (như ảnh bìa Facebook).
- Nền: **sáng, kem/trắng** để làm nổi ảnh gia đình.
- Phong cách: **ấm áp, sạch sẽ, hiện đại**.
- Logo: **chữ viết tay**.
- Website tham khảo khách thích: [THIẾU].

Design tokens (giá trị khởi điểm — chỉnh lại theo màu thật khi có logo gốc) [SUY RA]:

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--color-brand` | `#1F4D3A` (forest green) | Header, tiêu đề, icon, nền section đậm |
| `--color-brand-dark` | `#163829` | Hover, footer |
| `--color-accent` | `#D32F2F` (đỏ) | **Chỉ** nút CTA + giá |
| `--color-accent-dark` | `#B71C1C` | Hover CTA |
| `--color-cream` | `#FBF7F0` | Nền section xen kẽ |
| `--color-surface` | `#FFFFFF` | Nền chính, thẻ |
| `--color-line` | `#EFE8DC` | Viền (đã có trong `globals.css`) |
| `--color-ink` | `#1E2420` | Chữ chính |
| `--color-field` | brand 65% pha trắng (~3.7:1 trên trắng) | Viền ô nhập form (WCAG 1.4.11 ≥ 3:1; `--color-line` chỉ đạt 1.22) |

Quy tắc đặt màu [SUY RA — từ đo tương phản]:
- **Đỏ (accent) chỉ đặt trên nền trắng hoặc kem.** Đỏ trên xanh rêu chỉ đạt 1.93:1. Nút đỏ bắt buộc nằm trên nền xanh (header, footer, section "Vì sao chọn Rô") phải có **viền trắng 2px**; giá đỏ luôn nằm trong thẻ/nhãn nền trắng.
- Xanh rêu + đỏ là bảng màu Giáng sinh: hoạ tiết Noel (tuyết, thông, chuông, lấp lánh) **chỉ** nằm trong banner F-6, tự ẩn khi qua `endDate`.
- Vàng đồng `--color-gold` `#8C6230` và chữ slab (`font-slab`, Roboto Slab) **chỉ** dùng trên vé (F-3 "Gói theo yêu cầu", F-6) theo mẫu khách gửi.
- Font chữ viết tay chỉ cho cụm ngắn (kicker, chú thích ảnh); **giá, nút, tiêu đề dài luôn dùng font sans/display**.
- Hướng phong cách: Conversion-Optimized (khung landing, không dùng đếm ngược/màu gây áp lực) · Flat + Soft UI (khối phẳng, bo góc 16px, bóng mềm) · Hero-Centric · Social Proof (16K+ thật, feedback mẫu có nhãn) · carousel xếp chồng cho "Vì sao chọn Rô" · vùng chạm ≥ 44px.

Font [SUY RA]: bắt buộc hỗ trợ subset **`vietnamese`**. Gợi ý: tiêu đề/điểm nhấn chữ viết tay hợp logo (vd. *Dancing Script* hoặc tương đương có dấu tiếng Việt), thân bài sans-serif dễ đọc (vd. *Be Vietnam Pro*).

## 7. Chức năng cần có

**[PHIẾU]** — 7 chức năng. Mỗi chức năng có mã `F-x` để tham chiếu trong code/commit.

### F-1. Form đặt lịch
Trường bắt buộc theo phiếu:
- **Chọn cơ sở** (3 cơ sở — §9).
- **Gói chụp** (các ID ở §4).
- **Ngày giờ** (ngày + khung giờ).
- **Số người**.

Trường cần thêm để liên hệ lại được [SUY RA]: **Họ tên**, **SĐT** (validate SĐT Việt Nam 10 số), Ghi chú (tuỳ chọn).
- **Ô đồng ý (bắt buộc)** [SUY RA, theo yêu cầu khách 2026-12-14]: "Tôi đồng ý để Rô Studio liên hệ xác nhận lịch; thông tin được bảo mật." — chưa tick thì không gửi được, báo lỗi tiếng Việt và đưa con trỏ tới ô này.

Hành vi:
- Không cho chọn ngày trong quá khứ.
- Chọn gói từ thẻ bảng giá → cuộn tới form và **tự điền sẵn gói đó**.
- Gửi xong: hiển thị thông báo thành công + nút "Nhắn Zalo để xác nhận nhanh".
- Backend nhận form: [THIẾU] (email / Google Sheet / CRM?). Bản demo: xử lý phía client, **không giả vờ đã lưu** nếu chưa có nơi nhận — ghi rõ `TODO(REQ-F1-backend)`.

### F-2. Nút liên hệ nổi (floating)
- 3 nút: **Gọi hotline** (`tel:`), **Zalo**, **Messenger**.
- Luôn hiển thị trên mọi trang, mọi kích thước màn hình; không che nút gửi form / nội dung quan trọng trên mobile.
- Có `aria-label` tiếng Việt.

### F-3. Bảng giá dạng thẻ so sánh
- Mỗi thẻ: tên gói, giá (màu đỏ accent), danh sách quyền lợi đúng §4, nút "Đặt lịch gói này".
- Desktop: các thẻ xếp cạnh nhau; mobile: cuộn ngang hoặc xếp dọc, vẫn so sánh được.
- Tiêu đề section và tiêu đề "Gói theo yêu cầu" căn giữa; không có câu mô tả dưới tiêu đề.
- 2 gói "Liên hệ" hiển thị dạng vé giống F-6, thẳng hàng, 2 cột bằng nhau (bồng bềnh, hover bay ra giữa màn hình); bấm vé → form đặt lịch, chọn sẵn gói.

### F-4. Gallery theo dịch vụ
- Tab/lọc theo đúng **5 nhóm** phiếu ghi: **Bé / thôi nôi · Gia đình · Cá nhân · Bầu · Doanh nhân**.
  - Hiện **ẩn tab "Doanh nhân"** (chưa có ảnh, theo yêu cầu khách 2026-12-14) — hiển thị 4 tab; thêm lại khi có ảnh (`TODO(REQ-gallery-doanh-nhan)`).
  - Tiêu đề và thanh tab căn giữa, không có câu mô tả. Khi cuộn trong gallery, thanh tab bám dính ngay dưới header (sticky); đổi tab khi đang cuộn sâu thì đưa đầu lưới ảnh về dưới thanh tab.
- (Sinh nhật, phóng đại gia đình, Noel không có trong danh sách gallery của phiếu → có thể gộp vào nhóm gần nhất hoặc thêm nhóm khi có ảnh; ghi chú [SUY RA].)
- Bấm ảnh mở lightbox (đã có class `.lightbox-fade` trong `globals.css`).
- Mỗi tab hiện một cụm 8 ảnh; nút "Xem thêm ảnh" mở modal ảnh lớn (chung lightbox) bắt đầu từ ảnh kế tiếp (ảnh thứ 9), không mở thêm cụm trên trang.
- Ảnh dùng `next/image`, lazy load, có `alt` tiếng Việt mô tả.

### F-5. Bản đồ 3 cơ sở
- Danh sách 3 cơ sở + bản đồ nhúng (Google Maps), mỗi cơ sở có nút "Chỉ đường".
- Địa chỉ cụ thể từng cơ sở: [THIẾU]. Hiện chỉ có 1 link Maps (§1).
- Khu vực suy ra từ phiếu: Đà Nẵng – Ngũ Hành Sơn, Đà Nẵng – Liên Chiểu, Quảng Nam – Duy Xuyên [SUY RA — cần xác nhận].
- Nhúng bản đồ phải lazy load (không làm chậm trang đầu).

### F-6. Banner ưu đãi theo mùa
- Section ưu đãi riêng (`#uu-dai`) nằm **ngay dưới hero, trên Dịch vụ**: hai tấm vé (viền đậm, mép răng cưa, cuống xé có dấu tròn + mã vạch trang trí; vé ưu đãi → form đặt lịch; vé liên hệ → Zalo), bồng bềnh như trên mặt nước, hover trên desktop thì phóng nhẹ và bay ra chính giữa màn hình. Nội dung lấy từ dữ liệu cấu hình để đổi theo mùa mà **không sửa component**.
- Mùa hiện tại: **Noel / cuối năm** (phiếu nhắc concept Noel; hôm nay 12/2026).
- Nội dung ưu đãi cụ thể: [THIẾU] — không bịa mức giảm giá; dùng thông điệp chung (vd. "Concept Noel đã lên kệ — đặt lịch sớm để giữ khung giờ đẹp") cho tới khi sale cung cấp.
- Có thời hạn hiển thị (startDate/endDate) trong dữ liệu.

### F-7. Feedback khách hàng
- Section đánh giá (carousel/thẻ): ảnh, tên, gói đã chụp, nội dung.
- Nguồn feedback thật: [THIẾU] — lấy từ Page Facebook khi có. Bản demo dùng nội dung mẫu, **đánh dấu `isSample: true` trong dữ liệu** và `TODO(REQ-F7)`; không gắn tên người thật vào lời nhận xét bịa.
- Dạng carousel: thẻ giữa nổi bật, 2 thẻ bên lùi ra sau. Khi còn feedback mẫu: **một dòng ghi chú nhìn thấy được** "Nội dung minh hoạ…" dưới carousel (bỏ nhãn trên từng thẻ theo yêu cầu khách 2026-12-14). Không dùng sao đánh giá.

## 8. Yêu cầu phi chức năng [SUY RA từ mục tiêu + quảng cáo Meta]

- **Mobile-first**, kiểm tra ở 360px, 390px, 768px, 1280px.
- Hiệu năng: ảnh tối ưu (`next/image`, WebP/AVIF, `sizes` đúng), LCP tốt trên mobile 4G.
- SEO: `<html lang="vi">`, title/description tiếng Việt chứa "Rô Studio", "chụp ảnh gia đình", "em bé", "Đà Nẵng"; Open Graph image để share Facebook đẹp; JSON-LD `LocalBusiness`/`ProfessionalService` (khi có địa chỉ).
- Sẵn sàng gắn **Meta Pixel** (chỗ cắm cấu hình qua biến môi trường, không hard-code ID).
- Truy cập: tương phản màu đạt WCAG AA (đặc biệt chữ trắng trên đỏ/xanh rêu), focus rõ ràng, tôn trọng `prefers-reduced-motion` (đã có trong `globals.css`).

## 9. Cấu trúc trang đề xuất (one-page) [SUY RA]

1. Header: logo, menu neo (Dịch vụ · Bảng giá · Thư viện ảnh · Cơ sở · Liên hệ), nút "Đặt lịch" (đỏ).
2. Hero: ảnh gia đình lớn, USP #1, CTA "Đặt lịch ngay" + "Gọi 0985 329 226". Bố cục kiểu thiệp, nền kem: ảnh tròn trong khung viền mảnh (trái; ảnh lướt nhẹ theo con trỏ chuột, khung đứng yên) · chữ căn giữa (phải; "gia đình & em bé" dùng chữ viết tay) · hoa lá nét mảnh trang trí.
3. Ưu đãi theo mùa (F-6) — section riêng.
4. Dịch vụ (5 nhóm §4) — carousel ảnh lớn + dải 4 ảnh nhỏ; desktop cuộn trong section để chuyển dịch vụ, mobile bấm ảnh nhỏ/nút.
5. Vì sao chọn Rô (USP §5) — carousel xếp chồng hình quạt, ghim khi cuộn tới, cuộn trang thì chuyển lần lượt từng thẻ, kéo/bấm được (5 thẻ: USP #1 + 4 USP — gộp "file gốc" với "file resize", bỏ "Giá rõ ràng" vì đã có ở Bảng giá; mỗi thẻ một ảnh từ gallery của Rô).
6. Bảng giá thẻ so sánh (F-3).
7. Gallery theo dịch vụ (F-4).
8. Feedback khách (F-7).
9. Form đặt lịch (F-1).
10. 3 cơ sở + bản đồ (F-5).
11. Footer: thông tin liên hệ, Facebook, bản quyền.
12. Nút nổi (F-2) — toàn trang.

## 10. Tài nguyên

| Tài nguyên | Link | Trạng thái |
|---|---|---|
| Logo | https://drive.google.com/drive/folders/1JO19UiRaCWqgLKuJykv6F8MlQauJh4rX?usp=drive_link | Đã tải về: `public/images/brand/logo-green.png`, `logo-white.png` (tách nền). `temp-logo.png`, `main-logo.jpg` không còn dùng. |
| Ảnh / tư liệu | https://drive.google.com/drive/folders/1aAz2BVgsml_J7jZ4YinIb0zssK0JoW5F | Đã tải một phần: gallery `be-thoi-noi`, `gia-dinh`, `bau`, `ca-nhan` (7 ảnh); chưa có ảnh **doanh nhân**. Ảnh gốc chưa lọc nằm ở `public/images/library/` (~20 MB). Khách xác nhận toàn bộ ảnh trong `library/` là ảnh Rô chụp (2026-12-14); ảnh có watermark của tài khoản khác hoặc in mã/size sản phẩm không đưa lên web. |

Quy ước lưu ảnh: `public/images/<nhóm>/<tên-không-dấu-gạch-ngang>.webp` (vd. `public/images/gallery/be-thoi-noi/01.webp`).

## 11. Câu hỏi mở — cần sale/khách trả lời

| Mã | Câu hỏi |
|---|---|
| Q-1 | Địa chỉ đầy đủ, giờ mở cửa, link Maps của **từng** cơ sở (3 cơ sở)? Link Maps hiện có là cơ sở nào? |
| Q-2 | Giá gói phóng đại gia đình, sinh nhật, bầu, doanh nhân, concept Noel? |
| Q-3 | Ưu đãi theo mùa hiện tại cụ thể là gì, áp dụng đến ngày nào? |
| Q-4 | Form đặt lịch gửi về đâu (email, Zalo OA, Google Sheet...)? |
| Q-5 | Có feedback/ảnh khách thật được phép đăng không? |
| Q-6 | Khung giờ nhận chụp trong ngày? Số người tối đa mỗi gói? Phụ thu khi thêm người? |
| Q-7 | Website tham khảo khách thích? Điều cần tránh? (phiếu để trống) |
| Q-8 | Mã màu chính xác của logo (hoặc file vector)? |
| Q-9 | Hạn giao demo? (phiếu nhắc "SALE GHI HẠN") |

## 12. Lịch sử thay đổi

| Ngày | Thay đổi | Người |
|---|---|---|
| 2026-12-14 | Tạo tài liệu từ Phiếu Dev 106 | Dev |
| 2026-12-14 | Cập nhật §10: trạng thái logo/ảnh đã tải về repo | Dev |
| 2026-12-14 | §6: thêm token `--color-field`, quy tắc đặt màu đỏ, font viết tay, hướng phong cách; F-7: nhãn "Nội dung minh hoạ" hiển thị | Dev |
| 2026-12-14 | Gallery `ca-nhan`: thêm 6 ảnh chụp một người từ `library/` (khách xác nhận ảnh của Rô) | Dev |
| 2026-12-14 | §9: hero 3 vùng (ảnh + dải ảnh nghiêng + khối dịch vụ); Dịch vụ thành carousel cuộn; "Vì sao chọn Rô" thành chồng thẻ cuộn; F-6 chuyển từ dải trên cùng thành section riêng dưới hero | Dev |
| 2026-12-14 | F-4: gallery dạng cụm ảnh moodboard 8 ảnh/cụm + nút "Xem thêm ảnh"; F-7: carousel feedback, nhãn trên từng thẻ đổi thành một dòng ghi chú dưới carousel | Dev |
| 2026-12-14 | Hero: ảnh gia đình 4 người (`library/56` → `hero/gia-dinh-4-nguoi.webp`), dải ảnh giữa tự cuộn (hover dừng), khối trắng ~30% desktop, gạch chân khi hover dịch vụ; F-6: tiêu đề căn giữa, bỏ câu mô tả | Dev |
| 2026-12-14 | §9: "Vì sao chọn Rô" rút còn 5 thẻ (theo yêu cầu khách); Dịch vụ: carousel chậm/mượt hơn (quán tính), ảnh lớn cao hết section, tràn mép phải, cắt chéo góc trên-trái; hero → ưu đãi: dải chuyển màu | Dev |
| 2026-12-14 | Dịch vụ: ảnh lớn cắt chéo hết chiều cao mép trái; ảnh "Chụp ảnh cá nhân" đổi sang `cn07` (tránh cắt mặt); "Vì sao chọn Rô": bỏ chip 16K Fanpage, thẻ lớn hơn; F-6: bỏ dải chuyển màu (khách không thích) | Dev |
| 2026-12-14 | F-4: tiêu đề + tab căn giữa, bỏ câu mô tả; ẩn tab "Doanh nhân" tới khi có ảnh | Dev |
| 2026-12-14 | F-4: thanh tab gallery bám dính (sticky) dưới header khi cuộn trong section | Dev |
| 2026-12-14 | F-3: 3 thẻ gói giá dùng hiệu ứng thẻ kim loại phản chiếu (ReflectiveCard, chuyển từ React Bits, WebGL; bỏ webcam/video, không thêm dependency) — nghiêng theo con trỏ, gói nổi bật ánh xanh rêu; tắt nghiêng khi giảm chuyển động | Dev |
| 2026-12-14 | F-6: thẻ ưu đãi bỏ nút "Giữ lịch ngay" (cả thẻ vẫn là liên kết tới form đặt lịch) | Dev |
| 2026-12-14 | F-3: tiêu đề "Bảng giá rõ ràng, dễ chọn" và "Gói theo yêu cầu" căn giữa; bỏ câu mô tả | Dev |
| 2026-12-14 | Hero: chiều cao = 1 màn hình (trừ header); màn hình ≥1680px giới hạn 44rem — desktop lớn không còn hero quá cao | Dev |
| 2026-12-14 | Header mobile: menu mở cao hết màn hình (dưới header), khoá cuộn trang khi mở. F-4: lightbox ảnh khoá cuộn trang (kể cả Safari iOS, `lib/scroll-lock.ts`). F-3: thẻ giá mobile vuốt ngang được cả khi chạm lên thẻ (thẻ chỉ nghiêng theo chuột, không nghiêng khi chạm). Footer mobile: "Khám phá" và "3 cơ sở" chung một hàng, 2 cột. F-3: thẻ "Gói theo yêu cầu" xếp dọc khi hẹp (tablet) để không vỡ chữ. F-1: thêm ô đồng ý liên hệ xác nhận lịch (bắt buộc) | Dev |
| 2026-12-14 | Hero: hiệu ứng dải sáng lướt (ShinyText, chuyển từ React Bits) cho tiêu đề H1 và tiêu đề khối trắng "Đặt lịch chụp cho cả nhà"; màu theo token, tắt khi giảm chuyển động | Dev |
| 2026-12-15 | F-4: nút "Xem thêm ảnh" mở modal ảnh lớn từ ảnh kế tiếp thay vì mở thêm cụm ảnh trên trang | Dev |
| 2026-12-15 | Dịch vụ: xuất lại ảnh carousel từ ảnh gốc trong `library/` (cao 2048px thay vì 900px) để ảnh lớn không bị mờ | Dev |
| 2026-12-15 | Hero: làm lại theo mẫu thiệp khách gửi (ảnh tròn + khung viền, chữ căn giữa, hoa lá nét mảnh); ảnh lướt theo chuột, khung đứng yên; bỏ dải ảnh nghiêng và khối danh sách 5 dịch vụ (đã có ở section Dịch vụ ngay bên dưới) | Dev |
| 2026-12-15 | F-6: hai tấm thiệp đổi thành hai tấm vé theo mẫu khách gửi; hiệu ứng bồng bềnh trên mặt nước + gợn sóng nền; hover đưa vé ra chính giữa màn hình | Dev |
| 2026-12-15 | F-3: 2 gói trong "Gói theo yêu cầu" đổi thành vé bồng bềnh cùng kiểu với F-6 | Dev |
| 2026-12-15 | Hero: thêm hiệu ứng dải sáng lướt (ShinyText) cho đoạn mô tả | Dev |
| 2026-12-15 | F-3, F-6: ruột vé làm lại sát mẫu (răng cưa rõ, góc khuyết lõm, chữ vàng đồng, đường kẻ suốt, chữ slab); 2 vé "Gói theo yêu cầu" xếp thẳng hàng 2 cột | Dev |
| 2026-12-15 | §9: "Vì sao chọn Rô" đổi từ chồng thẻ cuộn sang carousel xếp chồng hình quạt theo mẫu khách gửi (chuyển từ 21st.dev carousel-07); thêm dependency `motion` theo yêu cầu khách | Dev |
| 2026-12-15 | §9: "Vì sao chọn Rô" — cuộn trang trong section thì carousel chuyển sang thẻ kế tiếp (ghim section tới hết 5 thẻ) | Dev |
| 2026-12-15 | §9: "Vì sao chọn Rô" — bỏ câu mô tả dưới tiêu đề; carousel theo cuộn chạy cả trên màn hình thấp (từ 512px) | Dev |
| 2026-12-15 | §9: "Vì sao chọn Rô" — bỏ nhãn góc trên bên phải của các thẻ | Dev |
