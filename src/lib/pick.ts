// Chọn mục được yêu cầu trên URL (?item=), khớp theo id hoặc theo chữ hiển thị; không thấy thì lấy mục đầu.
export function pickId<T extends { id: string }>(items: T[], item: string | undefined, label: (x: T) => string): string {
  return (items.find((x) => x.id === item || label(x) === item) ?? items[0])?.id ?? "";
}
