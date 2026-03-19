import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "English Writing Guide",
  description: "A step-by-step writing guide for young students",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {children}
      </body>
    </html>
  );
}
