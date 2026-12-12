import type { Service } from "./types";

export const miscServices: Service[] = [
  {
    slug: "digilocker",
    name: "DigiLocker – Digital Documents & Verification",
    category: "identity",
    icon: "🗂️",
    department: "National e-Governance Division (NeGD), Ministry of Electronics & IT",
    summary:
      "Fetch, store, and share legally recognized digital documents—such as Aadhaar, PAN, marksheets, and transport/utility records.",
    popular: true,
    mode: "Online / Mobile App",
    fee: "Free",
    time: "Instant to fetch once issued by the connected department or board",
    officialUrl: "https://www.digilocker.gov.in",
    helpline: "DigiLocker Support (via digilocker.gov.in)",
    eligibility: [
      "Indian residents with a mobile number or Aadhaar number for account setup and verification",
      "Aadhaar verification is required to access verified government-issued documents",
    ],
    documents: [
      "Mobile number and 12-digit Aadhaar number (with OTP access for verified issuers)",
      "Department-specific details when fetching records (such as roll number/year for education certificates or registration details for transport/utility documents)",
    ],
    steps: [
      {
        title: "Open DigiLocker and sign up or sign in",
        detail:
          "Visit digilocker.gov.in or open the official DigiLocker app, verify your mobile/Aadhaar number via OTP, and set your security PIN.",
      },
      {
        title: "Link and verify your Aadhaar",
        detail:
          "Complete Aadhaar authentication so you can fetch and share verified digital documents from participating issuers.",
      },
      {
        title: "Search and fetch issued documents",
        detail:
          "Go to 'Search Documents', choose the issuing department, board, or state agency, enter the required reference/roll/ID details, and save the document to 'Issued Documents'.",
      },
      {
        title: "View or share digital copies",
        detail:
          "Open any fetched document from 'Issued Documents' to view or share it securely with consent-based verification.",
      },
    ],
    tips: [
      "Documents fetched directly from an issuing agency in DigiLocker carry legal recognition under IT rules alongside physical originals.",
      "Keep your mobile number and Aadhaar details up to date so OTP and PIN resets work smoothly.",
    ],
    faqs: [
      {
        q: "Do I need a username to log in to DigiLocker?",
        a: "No, you can sign in using your mobile number or Aadhaar number along with your security PIN or OTP.",
      },
      {
        q: "Can I store my own scanned files in DigiLocker?",
        a: "Yes, you can upload personal files to your locker, though 'Issued Documents' fetched directly from issuers are the verified records.",
      },
    ],
  },
  {
    slug: "umang-app",
    name: "UMANG – Unified Portal & App for Government Services",
    category: "welfare",
    icon: "📱",
    department: "National e-Governance Division (NeGD), Ministry of Electronics & IT",
    summary:
      "Access central, state, and local government services, schemes, and utility/pension tools from one web portal or mobile app.",
    popular: false,
    mode: "Online / Mobile App (Android & iOS)",
    fee: "Free to use UMANG (individual department services may have their own applicable charges)",
    time: "Instant access to listed services; processing times depend on the specific department",
    officialUrl: "https://web.umang.gov.in",
    helpline: "10505 (UMANG helpdesk, 10 AM – 6 PM)",
    eligibility: [
      "Citizens looking for central or state government services, schemes, or integrated department tools",
      "Individual services on UMANG have their own eligibility rules set by the respective department",
    ],
    documents: [
      "Active mobile number for OTP registration and MPIN setup (or DigiLocker login where supported)",
      "Service-specific IDs or details (such as Aadhaar, pension/UAN/application numbers) required by the selected service",
    ],
    steps: [
      {
        title: "Open UMANG web or mobile app",
        detail:
          "Visit web.umang.gov.in or install the official UMANG app from the Google Play Store or Apple App Store.",
      },
      {
        title: "Register or sign in",
        detail:
          "Sign in with your mobile number + OTP and MPIN, or use DigiLocker login options where available.",
      },
      {
        title: "Search by service, department, or scheme",
        detail:
          "Browse categories (such as Health, Transport, Social Security & Pensioners, Farmers, or Education) or use the search bar to find a department service.",
      },
      {
        title: "Complete the service or track status",
        detail:
          "Follow the department's form or check application/passbook/status details directly inside UMANG.",
      },
    ],
    tips: [
      "Verify that the app publisher is listed as Government of India / National e-Governance Division before downloading.",
      "Because departments add or update integrations over time, check the service card for current availability and terms.",
    ],
    faqs: [
      {
        q: "What is the difference between UMANG and DigiLocker?",
        a: "UMANG is a unified gateway to access many central and state government services and schemes, while DigiLocker is a digital document wallet for fetching, storing, and sharing official documents.",
      },
    ],
  },
];
