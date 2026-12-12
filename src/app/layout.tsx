import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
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
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
```[cite: 9]

If any other file (such as `SiteHeader`, `SiteFooter`, or `LanguageContext`) still throws a type error during `npm run build` or `npx tsc --noEmit`, paste that error message and I'll fix it too.
