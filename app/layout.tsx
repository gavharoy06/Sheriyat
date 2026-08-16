import type { Metadata } from "next";
import { Anybody, EB_Garamond } from "next/font/google";
import "./globals.css";

const anybody = Anybody({
  subsets: ["latin"],
  variable: "--font-anybody",
  weight: ["400", "700", "800"],
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Sheriyat - O'zbek she'riyatining jonli arxivi",
  description:
    "So'zlar bilan yashagan qalblar — o'zbek she'riyatining jonli arxivi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={`${anybody.variable} ${ebGaramond.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen selection:bg-terracotta-dust selection:text-cream">
        {children}
      </body>
    </html>
  );
}
