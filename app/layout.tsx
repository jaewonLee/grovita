import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "그로비타(Grovita) - 수족관과 물고기 사료의 선두주자",
  description:
    "그로비타는 수족관 용품, 물고기 사료, 여과 시스템, 수질 관리 제품을 전문으로 하는 국내 최고의 수족관 전문 기업입니다.",
  keywords: "그로비타, Grovita, 수족관, 물고기 사료, 여과기, 수질관리, 구피사료",
  openGraph: {
    title: "그로비타(Grovita) - 수족관과 물고기 사료의 선두주자",
    description: "국내 최고의 수족관 전문 기업 그로비타",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className="min-h-full flex flex-col antialiased" style={{ fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
