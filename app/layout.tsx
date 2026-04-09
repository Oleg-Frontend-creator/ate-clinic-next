import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "АТЕ Клиник — Многопрофильный медицинский центр в Москве",
  description:
    "Медицинский центр европейского уровня в Москве. Опытные врачи, современное оборудование, индивидуальный подход. Запись онлайн.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <body style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}>
        <Toaster position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
