import { NextResponse, type NextRequest } from "next/server";

// Chuyển hướng "lạc quan": chưa có cookie phiên thì đưa về trang đăng nhập cho nhanh.
// Cố ý KHÔNG xác thực chữ ký ở đây (chạy ở Edge, và middleware từng bị vượt qua bởi CVE-2025-29927).
// Việc kiểm tra thật nằm ở requirePermission trong từng trang (src/lib/auth.ts).
export function middleware(request: NextRequest) {
  if (!request.cookies.has("session")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(request.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*", "/editor/:path*", "/premium/:path*"] };
