import type { Service } from "./types";

export const identityServices: Service[] = [
  {
    slug: "aadhaar-card",
    name: "Aadhaar Card – Enrol, Update & Download",
    category: "identity",
    icon: "🆔",
    department: "UIDAI (Unique Identification Authority of India)",
    summary:
      "Get a new Aadhaar, update your address/mobile number, refresh documents, or download your e-Aadhaar.",
    popular: true,
    mode: "Online + Offline",
    fee: "New enrolment free; demographic updates ₹75 (free with biometric update); biometric updates ₹125 (child biometric updates ages 5–17 free till 30 Sep 2027; myAadhaar document update free till 14 Jun 2027)",
    time: "Usually 5–30 days after enrolment/update",
    officialUrl: "https://uidai.gov.in",
    helpline: "1947 (toll-free)",
    eligibility: [
      "Any resident of India, of any age (including newborns)",
      "Children under 5 are enrolled without biometrics (Baal Aadhaar)",
    ],
    documents: [
      "Proof of Identity (e.g. Passport, Voter ID, Driving Licence)",
      "Proof of Address (e.g. Bank statement, utility bill, Ration card)",
      "Proof of Date of Birth (Birth certificate, SSC certificate)",
      "For children: birth certificate and a parent's Aadhaar",
    ],
    steps: [
      {
        title: "Find an enrolment or update centre",
        detail:
          "Visit myaadhaar.uidai.gov.in → 'Book an Appointment' and pick a nearby Aadhaar Seva Kendra, or use the locate-centre tool.",
      },
      {
        title: "Fill in the enrolment / update form",
        detail:
          "Download the form from the UIDAI portal or collect it at the centre. Fill in name, address, date of birth, and mobile number.",
      },
      {
        title: "Submit documents and biometrics",
        detail:
          "The operator verifies your original documents and captures your photo, fingerprints, and iris scan.",
      },
      {
        title: "Collect the acknowledgement slip",
        detail:
          "Keep the slip carefully. It contains your 14-digit Enrolment ID (EID) or Update Request Number (URN) and timestamp.",
      },
      {
        title: "Track status and download e-Aadhaar",
        detail:
          "Check status on myAadhaar / UIDAI using your EID/URN. Once generated, download e-Aadhaar from myaadhaar.uidai.gov.in → 'Download Aadhaar' using OTP on your registered mobile.",
      },
      {
        title: "Update address or documents online (optional)",
        detail:
          "Log in at myaadhaar.uidai.gov.in with Aadhaar + OTP → choose 'Update Aadhaar Online' or 'Document Update' → upload supporting proof → pay any applicable fee → note the SRN/URN.",
      },
    ],
    tips: [
      "Link a mobile number to your Aadhaar – nearly every online update and e-Aadhaar download needs an OTP.",
      "Use the 'Lock/Unlock Biometrics' option on myAadhaar for extra security.",
      "Only pay official UIDAI fees and insist on a receipt; report overcharging on 1947.",
    ],
    faqs: [
      {
        q: "Can I update my mobile number online?",
        a: "No. Mobile number updates require visiting an Aadhaar Seva Kendra or a booked appointment for biometric authentication.",
      },
      {
        q: "Is the downloaded e-Aadhaar valid?",
        a: "Yes. e-Aadhaar (password-protected PDF) has the same legal validity as a physical Aadhaar card.",
      },
      {
        q: "What is the e-Aadhaar PDF password?",
        a: "The first four letters of your name in CAPITAL letters followed by your year of birth (YYYY).",
      },
    ],
  },
  {
    slug: "pan-card",
    name: "PAN Card – Apply for a New PAN",
    category: "identity",
    icon: "💳",
    department: "Income Tax Department (via NSDL / UTIITSL)",
    summary:
      "Apply for a Permanent Account Number, or get an instant e-PAN using Aadhaar.",
    popular: true,
    mode: "Online",
    fee: "Instant e-PAN is free; physical PAN card around ₹107 (Indian address)",
    time: "Instant e-PAN (a few minutes to hours); physical card 15–20 working days",
    officialUrl: "https://www.incometax.gov.in",
    helpline: "1800 180 1961 (Income Tax e-filing helpdesk)",
    eligibility: [
      "Any Indian citizen, including minors (applied through a guardian)",
      "Instant e-PAN: you must have an Aadhaar linked to an active mobile number and no existing PAN",
    ],
    documents: [
      "Aadhaar card (for e-KYC / e-sign)",
      "Proof of Date of Birth",
      "Passport-size photograph and signature (for the non-instant route)",
    ],
    steps: [
      {
        title: "Open the e-filing portal",
        detail: "Go to incometax.gov.in → 'Instant E-PAN' under Quick Links.",
      },
      {
        title: "Click 'Get New e-PAN'",
        detail:
          "Enter your 12-digit Aadhaar number and accept the consent declaration.",
      },
      {
        title: "Verify with OTP",
        detail: "Enter the OTP sent to the mobile number linked with Aadhaar.",
      },
      {
        title: "Review details and submit",
        detail:
          "Check the details auto-filled from Aadhaar, add an email address, and submit.",
      },
      {
        title: "Download your e-PAN",
        detail:
          "Note the acknowledgement number. Use 'Check Status / Download PAN' with Aadhaar to download the PDF e-PAN.",
      },
      {
        title: "Alternate: Form 49A on NSDL/UTIITSL",
        detail:
          "If you cannot get instant e-PAN, apply via Form 49A on an authorized PAN portal (such as Protean/NSDL or UTIITSL), pay the fee, and complete e-sign or document submission.",
      },
    ],
    tips: [
      "Hold only one PAN – having duplicate PANs can attract penalties under income tax rules.",
      "Keep your PAN linked with Aadhaar as required so your PAN remains operative.",
      "Beware of unofficial websites that charge extra fees for instant e-PAN.",
    ],
    faqs: [
      {
        q: "Is e-PAN valid as proof?",
        a: "Yes, a digitally signed e-PAN is valid for tax, banking, and KYC purposes.",
      },
      {
        q: "How do I correct details on my PAN?",
        a: "Use 'Change/Correction in PAN data' on the authorized NSDL (Protean) or UTIITSL portal with supporting documents.",
      },
    ],
  },
  {
    slug: "passport",
    name: "Indian Passport – Apply & Renew",
    category: "identity",
    icon: "🛂",
    department: "Ministry of External Affairs – Passport Seva",
    summary:
      "Apply for a fresh passport or renew an existing one through Passport Seva.",
    popular: true,
    mode: "Online + Offline",
    fee: "Approx. ₹1,500 (36 pages, normal, 10 yrs); Tatkal adds approx. ₹2,000. Check the Passport Seva fee calculator for current rates",
    time: "Normal: ~30–45 days incl. police verification; Tatkal: a few days",
    officialUrl: "https://www.passportindia.gov.in",
    helpline: "1800-258-1800",
    eligibility: [
      "Any Indian citizen can apply, including minors",
      "Minors need consent of both parents/guardian",
    ],
    documents: [
      "Proof of address: Aadhaar, electricity/water bill, bank passbook, rent agreement",
      "Proof of date of birth: Birth certificate, school leaving or 10th marksheet, or Aadhaar/PAN as accepted",
      "For renewal: old passport (original + photocopies of first and last pages)",
      "Annexures as applicable (e.g. Annexure F for minors)",
    ],
    steps: [
      {
        title: "Register on Passport Seva",
        detail:
          "Go to passportindia.gov.in (or mPassport Seva) → 'Register Now'. Select your Passport Office and create a user ID.",
      },
      {
        title: "Log in and fill the application",
        detail:
          "Choose 'Apply for Fresh Passport / Re-issue'. Fill in the e-form carefully and submit it online to generate an ARN.",
      },
      {
        title: "Pay the fee and book an appointment",
        detail:
          "Click 'Pay and Schedule Appointment', select the nearest Passport Seva Kendra (PSK) or POPSK within the validity window, and pay online.",
      },
      {
        title: "Save/print your appointment details",
        detail:
          "Keep your ARN and appointment confirmation/SMS handy (check current PSK instructions regarding SMS vs. printed receipt).",
      },
      {
        title: "Visit the PSK with original documents",
        detail:
          "Arrive before your slot with original documents, complete document/biometric verification (for e-Passport/passport issuance), and granting officer review.",
      },
      {
        title: "Police verification",
        detail:
          "For fresh passports, local police verification follows (often processed digitally via mPassport Police App). Many renewals skip police verification.",
      },
      {
        title: "Track and receive your passport",
        detail:
          "Track status using your file number on Passport Seva. The passport is dispatched by Speed Post to your address.",
      },
    ],
    tips: [
      "Make sure your name and date of birth match across all documents.",
      "Apply for renewal 6–9 months before expiry.",
      "Only apply through passportindia.gov.in – avoid paid middlemen/agents.",
    ],
    faqs: [
      {
        q: "What is Tatkal?",
        a: "An expedited scheme for urgent travel with a higher fee. Police verification may take place after issuance.",
      },
      {
        q: "Can I apply for a passport without police verification?",
        a: "Fresh passports normally undergo police verification, while certain eligible renewals or specific categories may be exempt.",
      },
    ],
  },
  {
    slug: "voter-id",
    name: "Voter ID (EPIC) – Register & Download",
    category: "identity",
    icon: "🗳️",
    department: "Election Commission of India",
    summary:
      "Register as a new voter (Form 6), correct your details (Form 8), and download e-EPIC.",
    popular: true,
    mode: "Online + Offline",
    fee: "Free",
    time: "About 2–4 weeks for verification",
    officialUrl: "https://voters.eci.gov.in",
    helpline: "1950",
    eligibility: [
      "Indian citizen aged 18 or above on the qualifying date (1 January, and also 1 April, 1 July, 1 October)",
      "Ordinarily resident in the constituency where you apply",
    ],
    documents: [
      "Passport-size photograph",
      "Age proof: Birth certificate, 10th marksheet, Passport, or Aadhaar",
      "Address proof: Aadhaar, bank passbook, utility bill, rent agreement, or passport",
    ],
    steps: [
      {
        title: "Open the Voters' Service Portal",
        detail:
          "Visit voters.eci.gov.in or use the official Voter Helpline app.",
      },
      {
        title: "Sign up / log in",
        detail:
          "Create an account or log in with your mobile number/EPIC and OTP.",
      },
      {
        title: "Fill Form 6",
        detail:
          "Select 'Fill Form 6' for new voter registration. Enter your state, district, assembly constituency, and personal details.",
      },
      {
        title: "Upload documents",
        detail:
          "Upload a recent photograph along with age and address proof documents.",
      },
      {
        title: "Submit and note the reference ID",
        detail:
          "A Booth Level Officer (BLO) may verify your details. Track your application on voters.eci.gov.in with the reference ID.",
      },
      {
        title: "Download e-EPIC",
        detail:
          "Once approved and linked with your mobile number, download your digital e-EPIC from the portal.",
      },
    ],
    tips: [
      "Use Form 8 to update address, shift constituency, correct details, or request a replacement EPIC.",
      "Check your name in the electoral roll on the ECI portal before elections.",
    ],
    faqs: [
      {
        q: "Is Aadhaar mandatory for Voter ID?",
        a: "No. Aadhaar submission/linking is voluntary; you can use other accepted identity/address/age proofs.",
      },
      {
        q: "I moved to a new city. What should I do?",
        a: "Submit Form 8 for shifting of residence so your voter registration moves to your new constituency.",
      },
    ],
  },
  {
    slug: "ration-card",
    name: "Ration Card – Apply for a New Card",
    category: "identity",
    icon: "🍚",
    department: "State Food & Civil Supplies Departments (under NFSA)",
    summary:
      "Apply for a ration card to get subsidised food grains under the National Food Security Act.",
    mode: "Online + Offline",
    fee: "Free or a small nominal fee, varies by state",
    time: "Typically 15–45 days (varies by state)",
    officialUrl: "https://nfsa.gov.in",
    helpline: "14445 (Mera Ration / NFSA helpline in many states)",
    eligibility: [
      "Resident of the state applying; eligibility depends on household income and priority/AAY category",
      "Should not hold an active ration card in another state",
    ],
    documents: [
      "Aadhaar cards of all family members",
      "Proof of residence",
      "Passport-size photographs of the head of the family",
      "Income certificate (where required)",
      "Bank account details / gas connection details (where applicable by state)",
    ],
    steps: [
      {
        title: "Find your state food portal",
        detail:
          "Open nfsa.gov.in and select your state under Ration Card → State Portals, or visit your state's Food & Civil Supplies portal.",
      },
      {
        title: "Register and fill the application",
        detail:
          "Select 'Apply for New Ration Card' and enter head-of-family and family member details.",
      },
      {
        title: "Upload documents",
        detail:
          "Upload clear copies of identity, address, and income documents as required by your state.",
      },
      {
        title: "Submit and note the application number",
        detail:
          "Save/print the acknowledgement slip and track status on your state portal.",
      },
      {
        title: "Verification and issue",
        detail:
          "Complete field/document verification if requested. Once approved, download or collect your ration card.",
      },
      {
        title: "Use across states via ONORC",
        detail:
          "Under One Nation One Ration Card (ONORC), use the Mera Ration app and Aadhaar-authenticated ePoS to access entitlements.",
      },
    ],
    tips: [
      "Complete e-KYC for every family member so benefits continue smoothly.",
      "Update household members promptly when a family member moves or passes away.",
    ],
    faqs: [
      {
        q: "Can I use my ration card in another state?",
        a: "Yes, under One Nation One Ration Card (ONORC) where enabled, using Aadhaar-seeded verification at fair price shops.",
      },
    ],
  },
];
