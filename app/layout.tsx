import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Taste World Series · 맛잘알 미식 교양 앱",
  description: "하루 만에 맛잘알이 되는 미식 교양 압축 웹앱. 커피, 와인, 파스타, 스테이크의 세계를 탐험하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-stone-950">{children}</body>
    </html>
  );
}
