import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finfluence Network — Influence with Intention",
  description: "A finance-focused influencer marketing and creator partnership network connecting brands with digital creators.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><div className="top-rule"/><Header/><main>{children}</main><Footer/></body>
    </html>
  );
}
