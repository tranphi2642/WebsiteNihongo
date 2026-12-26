const isProd = process.env.NODE_ENV === "production";

// CSP: Next.js cần script inline nên tạm cho 'unsafe-inline'. Bước siết chặt sau này là CSP theo nonce
// (đổi lại: các trang phải render động). 'unsafe-eval' chỉ bật ở dev vì dev server cần.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self' https://*.supabase.co",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  // microphone=(self) để dành cho tính năng chấm phát âm sau này; các quyền khác tắt.
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self)" },
  ...(isProd ? [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }] : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Đường dẫn học nay nằm dưới cấp độ. Chuyển hướng tạm thời (307): khi nhớ cấp bằng cookie sẽ đổi đích.
  async redirects() {
    const sections = ["vocab", "kanji", "grammar", "listening", "mindmap", "mock-test", "progress"];
    return [
      { source: "/", destination: "/n5", permanent: false },
      ...sections.map((s) => ({ source: `/${s}`, destination: `/n5/${s}`, permanent: false })),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
