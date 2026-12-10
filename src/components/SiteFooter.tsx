import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-16 bg-blue-950 text-blue-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">Sarkari Seva Guide</p>
          <p className="mt-2 text-sm text-blue-200">
            Simple, step-by-step tutorials for applying to Indian government services, written in plain language.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Quick links</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/services" className="hover:underline">All services</Link></li>
            <li><Link href="/helplines" className="hover:underline">Helplines & official portals</Link></li>
            <li><a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer" className="hover:underline">National Portal of India ↗</a></li>
            <li><a href="https://services.india.gov.in" target="_blank" rel="noopener noreferrer" className="hover:underline">Digital India services ↗</a></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Disclaimer</p>
          <p className="mt-2 text-blue-200">
            This is an independent educational guide and is <strong>not</strong> an official government website. Fees,
            rules and forms change. Always confirm on the official portal before you apply or pay.
          </p>
        </div>
      </div>
      <div className="border-t border-blue-900 py-4 text-center text-xs text-blue-300">
        Never share your OTP, PIN or password with anyone, not even someone claiming to be an official.
      </div>
    </footer>
  );
}
