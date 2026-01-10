import type { Metadata } from "next";
import { Orbitron, Noto_Sans_KR, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

// 독특한 디스플레이 폰트 - 테크/스포츠 느낌
const orbitron = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

// 한국어 본문 폰트
const notoSansKr = Noto_Sans_KR({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

// 코드/라벨용 모노스페이스 폰트
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "K-Tactic AI | K리그 전술 인텔리전스 플랫폼",
  description: "데이터가 예측하고, 전술이 승부를 결정한다. K리그 2024 시즌 데이터 기반 AI 전술 분석 플랫폼",
  keywords: ["K리그", "축구", "전술", "AI", "데이터 분석", "K-League"],
  openGraph: {
    title: "K-Tactic AI | K리그 전술 인텔리전스",
    description: "AI 기반 K리그 전술 분석 플랫폼",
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
      <body
        className={`${orbitron.variable} ${notoSansKr.variable} ${jetbrainsMono.variable} antialiased bg-[#030303] text-white overflow-x-hidden`}
      >
        {/* 글로벌 배경 효과 */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          {/* 그라디언트 메시 */}
          <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[150px] animate-pulse-slow" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-500/8 rounded-full blur-[120px] animate-pulse-slow animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-emerald-600/5 rounded-full blur-[200px]" />

          {/* 그리드 패턴 */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

          {/* 노이즈 텍스처 */}
          <div className="absolute inset-0 opacity-[0.015] bg-noise" />
        </div>

        <div className="flex min-h-screen relative z-10">
          <Sidebar />
          <main className="flex-1 ml-64 p-8 relative">
            {/* 페이지 콘텐츠 페이드인 래퍼 */}
            <div className="animate-fade-in-up">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
