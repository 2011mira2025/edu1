import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "English Writing Guide | 영어 글쓰기 가이드",
  description: "A step-by-step English writing guide for young students / 초등학생을 위한 단계별 영어 글쓰기 가이드",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-yellow-50 via-pink-50 to-sky-50">
        {children}
      </body>
    </html>
  );
}
