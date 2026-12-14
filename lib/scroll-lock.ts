/**
 * Khoá cuộn trang (menu mobile, lightbox ảnh). `overflow: hidden` trên body không đủ với Safari iOS,
 * nên ghim body bằng position: fixed tại vị trí đang cuộn rồi trả lại đúng chỗ khi mở khoá.
 * Có đếm số lần khoá để nhiều lớp phủ lồng nhau không mở khoá sớm.
 */
let locks = 0;
let saved = { y: 0, body: "", html: "" };

export function lockScroll(): () => void {
  if (locks++ === 0) {
    const { body, documentElement: html } = document;
    const y = window.scrollY;
    saved = { y, body: body.getAttribute("style") ?? "", html: html.style.overflow };
    // Bù độ rộng thanh cuộn (desktop) để bố cục không giật ngang
    const gap = window.innerWidth - html.clientWidth;
    Object.assign(body.style, { position: "fixed", top: `-${y}px`, left: "0", right: "0", width: "100%", paddingRight: gap > 0 ? `${gap}px` : "" });
    html.style.overflow = "hidden";
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--locks > 0) return;
    const { body, documentElement: html } = document;
    body.setAttribute("style", saved.body);
    html.style.overflow = saved.html;
    // Trả lại vị trí cuộn tức thì (không bị smooth-scroll của trang làm trượt)
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, saved.y);
    html.style.scrollBehavior = prev;
  };
}
