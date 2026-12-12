import type { Service } from "./types";

export const financeAndWelfareServices: Service[] = [
  {
    slug: "income-tax-itr",
    name: "Income Tax Return (ITR) – File Online (AY 2026-27)",
    category: "tax-finance",
    icon: "🧾",
    department: "Income Tax Department, Government of India",
    summary:
      "E-file your Income Tax Return for AY 2026-27 (FY 2025-26), verify TDS/AIS, and e-verify your return.",
    popular: true,
    mode: "Online",
    fee: "Free to file on the e-filing portal (late fee under Sec 234F if filed after due date: up to ₹5,000, or ₹1,000 if total income is up to ₹5 lakh)",
    time: "15–30 minutes to file; refund/processing typically takes a few weeks after e-verification",
    officialUrl: "https://www.incometax.gov.in",
    helpline: "1800 103 0025 / 1800 419 0025",
    eligibility: [
      "Individuals/entities whose total income exceeds the basic exemption limit, or who meet mandatory return-filing criteria",
      "Also useful to file if you want to claim a tax refund or carry forward eligible losses",
    ],
    documents: [
      "PAN and Aadhaar (Aadhaar must be linked with PAN)",
      "Form 16 from employer(s), salary slips, and pension/interest certificates",
      "Annual Information Statement (AIS), Taxpayer Information Summary (TIS), and Form 26AS from the portal",
      "Bank account details (IFSC & account number, pre-validated for refunds) and investment/deduction proofs if opting for Old Regime",
    ],
    steps: [
      {
        title: "Log in to the e-Filing portal",
        detail:
          "Visit incometax.gov.in and sign in using your PAN (User ID), password, and captcha.",
      },
      {
        title: "Check AIS, TIS, and Form 26AS",
        detail:
          "Under 'Services' or 'e-File', review your pre-filled income, TDS/TCS, and high-value transactions so your return matches portal records.",
      },
      {
        title: "Start ITR filing for AY 2026-27",
        detail:
          "Go to 'e-File' → 'Income Tax Returns' → 'File Income Tax Return', select Assessment Year '2026-27' (for FY 2025-26 income), choose 'Individual', and pick the applicable ITR form (such as ITR-1, ITR-2, ITR-3, or ITR-4).",
      },
      {
        title: "Select tax regime and review pre-filled data",
        detail:
          "New Tax Regime is the default (slabs: up to ₹4,00,000 Nil; ₹4,00,001–₹8,00,000 at 5%; ₹8,00,001–₹12,00,000 at 10%; ₹12,00,001–₹16,00,000 at 15%; ₹16,00,001–₹20,00,000 at 20%; ₹20,00,001–₹24,00,000 at 25%; above ₹24,00,000 at 30%, with ₹75,000 standard deduction for salaried/pensioners and Section 87A rebate up to ₹12 lakh taxable income subject to rules). Compare with Old Regime if claiming deductions.",
      },
      {
        title: "Compute tax, pay balance (if any), and submit",
        detail:
          "Verify tax computation, pay any self-assessment tax via e-Pay Tax if due, preview the return, and submit.",
      },
      {
        title: "E-verify your return within 30 days",
        detail:
          "Complete e-verification within 30 days of filing using Aadhaar OTP, net banking, bank/demat EVC, or by sending a signed ITR-V to CPC, Bengaluru—an unverified ITR is not treated as validly filed.",
      },
    ],
    tips: [
      "Non-audit individual due date is generally 31 July (belated/revised filing windows apply with late fees/rules—check the portal for current dates).",
      "Keep all bank accounts linked to PAN and pre-validated so tax refunds are credited smoothly.",
      "File only on incometax.gov.in and never share login passwords or OTPs.",
    ],
    faqs: [
      {
        q: "Which ITR form should a salaried individual use?",
        a: "Salaried individuals with total income up to ₹50 lakh, one house property, and no capital gains or foreign assets typically use ITR-1; capital gains or more complex income generally requires ITR-2 or ITR-3.",
      },
      {
        q: "What happens if I forget to e-verify?",
        a: "Your return will not be processed unless e-verified within the permitted 30-day window (or a condonation request is approved where applicable).",
      },
    ],
  },
  {
    slug: "epf-pf-withdrawal",
    name: "EPF / PF – Claim, Transfer & Passbook Check",
    category: "tax-finance",
    icon: "🏦",
    department: "EPFO (Employees' Provident Fund Organisation)",
    summary:
      "Check your PF passbook, update KYC, transfer PF across jobs, or apply for PF withdrawal/advance online.",
    popular: true,
    mode: "Online",
    fee: "Free",
    time: "Typically a few working days to ~20 days depending on claim type and auto/office processing",
    officialUrl: "https://unifiedportal-mem.epfindia.gov.in",
    helpline: "1800 118 005 (EPFiGMS / EPFO toll-free)",
    eligibility: [
      "Employees with an active UAN (Universal Account Number) covered under EPFO",
      "Online claims generally require Aadhaar-seeded UAN with active mobile OTP and approved bank/KYC details",
    ],
    documents: [
      "UAN and EPFO member portal password",
      "Aadhaar linked to UAN and active mobile number for OTP",
      "Verified bank account details (with IFSC) and PAN where applicable",
    ],
    steps: [
      {
        title: "Log in to the EPFO Member Portal",
        detail:
          "Go to unifiedportal-mem.epfindia.gov.in and sign in with your 12-digit UAN, password, and captcha.",
      },
      {
        title: "Check profile and KYC status",
        detail:
          "Verify that your Aadhaar, bank account, and date of exit (if leaving a job) are updated accurately.",
      },
      {
        title: "Open Online Services",
        detail:
          "Click 'Online Services' → choose 'Claim (Form-31, 19, 10C & 10D)' for withdrawal/advance or 'One Member - One EPF Account (Transfer Request)' to merge old and new PF accounts.",
      },
      {
        title: "Verify bank account and submit claim",
        detail:
          "Enter the last 4 digits of your linked bank account, accept terms, and request Aadhaar OTP on your registered mobile.",
      },
      {
        title: "Track claim or passbook status",
        detail:
          "Check status under 'Online Services → Track Claim Status' and view balances on the EPFO Passbook portal.",
      },
    ],
    tips: [
      "Transfer your PF balance whenever you switch employers so your service history and interest stay continuous.",
      "Keep your mobile number linked to Aadhaar active so OTP verification doesn't fail.",
    ],
    faqs: [
      {
        q: "Can I withdraw full PF while still employed?",
        a: "Full final settlement (Form 19) is for retirement or after unemployment criteria are met; partial advances (Form 31) are permitted for specific needs under EPFO rules.",
      },
    ],
  },
  {
    slug: "ayushman-bharat-pmjay",
    name: "Ayushman Bharat (PM-JAY) – Check Eligibility & Card",
    category: "welfare",
    icon: "🏥",
    department: "National Health Authority (NHA), Ministry of Health & Family Welfare",
    summary:
      "Check PM-JAY health cover eligibility, verify e-KYC, and download your Ayushman card for cashless hospital treatment.",
    popular: true,
    mode: "Online + Offline",
    fee: "Free",
    time: "Often instant e-KYC/card download if already listed; hospital/CSC verification if needed",
    officialUrl: "https://beneficiary.nha.gov.in",
    helpline: "14555 (National toll-free Ayushman helpline)",
    eligibility: [
      "Eligible households identified under SECC/NFSA/state-aligned criteria and senior citizens aged 70 years and above under Ayushman Vay Vandana coverage as notified",
      "Valid at empanelled public and private hospitals across participating states/UTs",
    ],
    documents: [
      "Aadhaar card and mobile number linked for OTP / e-KYC",
      "Ration card or family ID / PM-JAY details (where required to search eligibility)",
    ],
    steps: [
      {
        title: "Open the Beneficiary Portal or Ayushman App",
        detail:
          "Visit beneficiary.nha.gov.in (or use the official Ayushman App) and enter your mobile number to verify via OTP.",
      },
      {
        title: "Search for your name / family",
        detail:
          "Select your State, Scheme (PM-JAY), and search method (Aadhaar, Ration Card, Family ID, or Location) to check eligibility status.",
      },
      {
        title: "Complete e-KYC",
        detail:
          "For unverified family members, complete e-KYC using Aadhaar OTP (or biometric/assisted verification at a CSC/empanelled hospital).",
      },
      {
        title: "Approve and download the Ayushman Card",
        detail:
          "Once e-KYC is approved, download the Ayushman card PDF and carry it along with Aadhaar when visiting an empanelled hospital.",
      },
    ],
    tips: [
      "Confirm whether your specific hospital and treatment package are covered under PM-JAY at the Ayushman Mitra desk before admission.",
      "Always verify card generation on official NHA portals or apps—never pay unauthorized agents.",
    ],
    faqs: [
      {
        q: "How much health cover does PM-JAY provide?",
        a: "PM-JAY provides cashless hospitalization coverage of up to ₹5 lakh per eligible family per year for secondary and tertiary care packages (with separate provisions for senior citizens aged 70+).",
      },
    ],
  },
  {
    slug: "pm-kisan",
    name: "PM-KISAN – Registration, e-KYC & Status Check",
    category: "welfare",
    icon: "🌾",
    department: "Ministry of Agriculture & Farmers' Welfare",
    summary:
      "Check PM-KISAN beneficiary status, complete mandatory e-KYC, and understand how to register or track instalments.",
    popular: false,
    mode: "Online + Offline",
    fee: "Free",
    time: "Status check is instant; new registration verification depends on state/district authorities",
    officialUrl: "https://pmkisan.gov.in",
    helpline: "155261 / 011-24300606",
    eligibility: [
      "Landholding farmer families with cultivable land registered in their name as per state land records, subject to scheme exclusions (such as institutional landholders, certain higher-income/taxpayer categories, and specified government posts)",
      "Mandatory e-KYC, Aadhaar-bank seeding (NPCI/DBT enabled), and land record seeding are required to receive instalments",
    ],
    documents: [
      "Aadhaar card and Aadhaar-linked mobile number",
      "Land ownership / revenue records (Khatauni / RoR as applicable by state)",
      "Bank account seeded with Aadhaar via NPCI",
    ],
    steps: [
      {
        title: "Visit the official PM-KISAN portal",
        detail:
          "Go to pmkisan.gov.in and check 'Beneficiary Status' or 'Know Your Status' using your registration number and captcha.",
      },
      {
        title: "Complete e-KYC",
        detail:
          "Click 'e-KYC' on the portal and complete verification via Aadhaar OTP (or visit a CSC for biometric e-KYC).",
      },
      {
        title: "Verify Aadhaar seeding and land records",
        detail:
          "Ensure your bank account is Aadhaar-seeded for DBT and your land details are updated in state/portal records.",
      },
      {
        title: "Register or update through official channels",
        detail:
          "Use 'New Farmer Registration' on pmkisan.gov.in or approach your local agriculture office / CSC with land and identity documents.",
      },
    ],
    tips: [
      "If instalments are on hold, check 'Beneficiary Status' for flags on e-KYC, land seeding, or Aadhaar-bank seeding.",
      "Only use pmkisan.gov.in and official state/CSC channels.",
    ],
    faqs: [
      {
        q: "How much financial benefit is given under PM-KISAN?",
        a: "Eligible farmer families receive ₹6,000 per year in three equal instalments of ₹2,000 each via Direct Benefit Transfer (DBT).",
      },
    ],
  },
];
