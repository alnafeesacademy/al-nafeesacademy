import type { Metadata, Viewport } from "next";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const urduFont = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-urdu",
  display: "swap",
});

export const metadata: Metadata = {
  title: "النفیس اکیڈمی — بنی گالہ، اسلام آباد",
  description: "النفیس اکیڈمی کا تعلیمی، انتظامی اور مالیاتی نظام",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#065f46",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ur" dir="rtl" className={urduFont.variable}>
      <body className="font-urdu min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
