import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "../components/header";
import Navbar from "../components/navbar";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata: Metadata = {
  title: "GoldBazar Clone",
  description: "Buy & Sell Gold in Pakistan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-roboto)]">
        <Header />
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
