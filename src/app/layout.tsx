
import { LanaguageProvider } from "@context/LanguageContext";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sarkari Seva Guide – How to apply for Indian government services",
    template: "%s | Sarkari Seva Guide",
  },
  description:
    "Step-by-step tutorials for Aadhaar, PAN, passport, voter ID, driving licence, certificates, schemes and more. Documents, fees, official links and helplines.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <LanguageProvider>
  <SiteHeader />
  {children}
</LanguageProvider>
      </body>
    </html>
  );
}
