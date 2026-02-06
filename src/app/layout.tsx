import type { Metadata } from "next";
import "./globals.css";
import { playfair, inter } from "@/styles/fonts";

export const metadata: Metadata = {
  title: "MachiX Studio | 麻吉砥加電影",
  description: "麻吉砥加電影股份有限公司官方網站 - MachiX Studio Official Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-dark-950 font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
