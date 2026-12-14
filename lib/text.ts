/**
 * Chống "rớt 1 chữ" xuống dòng cuối: nối 2 từ cuối bằng khoảng trắng không ngắt (NBSP).
 * Dùng kèm `text-wrap: pretty/balance` trong globals.css (fallback cho trình duyệt chưa hỗ trợ).
 */
export function nb(text: string): string {
  const trimmed = text.trim();
  const i = trimmed.lastIndexOf(" ");
  if (i <= 0) return trimmed;
  return `${trimmed.slice(0, i)} ${trimmed.slice(i + 1)}`;
}
