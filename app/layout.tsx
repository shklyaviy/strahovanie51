import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { QuickContact } from "@/components/quick-contact";
import { company } from "@/data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${company.name} | Современное страхование`,
  description:
    "ОСАГО, КАСКО, Синяя карта и ипотечное страхование. Подбор, оформление и сопровождение в удобных каналах связи.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <div className="site-shell">
          <div className="bg-orb bg-orb-1" />
          <div className="bg-orb bg-orb-2" />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <QuickContact />
        </div>
      </body>
    </html>
  );
}
