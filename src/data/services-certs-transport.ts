import type { Service } from "./types";

export const certsAndTransportServices: Service[] = [
  {
    slug: "driving-licence",
    name: "Driving Licence (LL & DL) – Apply & Renew",
    category: "transport",
    icon: "🚗",
    department: "Ministry of Road Transport & Highways (Parivahan Sewa)",
    summary:
      "Apply for a Learner Licence (LL), permanent Driving Licence (DL), or DL renewal/address change via Parivahan.",
    popular: true,
    mode: "Online + Offline (RTO test)",
    fee: "Statutory RTO fees vary by licence class and service (LL, DL test, renewal, or smart card/print); check fee payment screen on Parivahan",
    time: "LL slot/test quickly after application; DL issuance typically takes 1–4 weeks after passing the driving test",
    officialUrl: "https://sarathi.parivahan.gov.in",
    helpline: "0120-2459169 / Parivahan helpdesk (via parivahan.gov.in)",
    eligibility: [
      "16+ years (with parent/guardian consent) for gearless two-wheelers up to 50cc / specified EVs where permitted",
      "18+ years for standard geared two-wheelers and light motor vehicles (LMV)",
      "Must hold a valid Learner Licence (typically for at least 30 days) before taking the permanent DL driving test",
    ],
    documents: [
      "Age proof (Birth certificate, 10th marksheet, Passport, or accepted age proof)",
      "Address proof (Aadhaar, Passport, utility bill, voter/ration/bank proof as accepted by RTO)",
      "Passport-size photograph and signature upload",
      "Form 1 (self-declaration of physical fitness) or Form 1A (medical certificate signed by registered medical practitioner where applicable by age/category)",
    ],
    steps: [
      {
        title: "Open Parivahan Sarathi for your state",
        detail:
          "Visit sarathi.parivahan.gov.in and select your State from the dropdown.",
      },
      {
        title: "Choose Learner Licence, DL, or Renewal",
        detail:
          "Click 'Apply for Learner Licence' (for a new LL) or 'Services on Driving Licence' (for DL renewal, duplicate DL, address change, or endorsement), read instructions, and continue.",
      },
      {
        title: "Fill the application and upload documents",
        detail:
          "Enter personal, address, and vehicle class details, note your Application Number, and upload required documents, photo, and signature.",
      },
      {
        title: "Pay fees and book a slot",
        detail:
          "Pay the applicable RTO fee online and book your slot for the Learner Licence test (online/RTO) or permanent DL driving skill test.",
      },
      {
        title: "Complete the test and get your licence",
        detail:
          "Appear at the RTO/testing track on your slot date with original documents. Once approved, download your LL/DL and link it in DigiLocker or the mParivahan app.",
      },
    ],
    tips: [
      "Digital copies of your DL and RC in DigiLocker or the official mParivahan app are accepted during traffic checks under MoRTH rules.",
      "Double-check your name, DOB, and vehicle class before paying RTO fees—corrections later can require extra steps.",
    ],
    faqs: [
      {
        q: "Can I take the Learner Licence test from home?",
        a: "Availability of online/proctored LL tests depends on your state RTO's Sarathi configuration; otherwise you take the test at the designated RTO/centre.",
      },
      {
        q: "Do I need to carry a physical DL if I have DigiLocker or mParivahan?",
        a: "Digital documents verified via DigiLocker or mParivahan are recognized across India, though carrying a backup or keeping your mobile charged is practical.",
      },
    ],
  },
  {
    slug: "rc-transfer-vehicle",
    name: "Vehicle RC – Ownership Transfer, Hypothecation & Details",
    category: "transport",
    icon: "🚘",
    department: "Ministry of Road Transport & Highways (Vahan / Parivahan)",
    summary:
      "Transfer vehicle Registration Certificate (RC) ownership, remove loan hypothecation, or check/update vehicle details.",
    popular: false,
    mode: "Online + Offline (RTO verification where required)",
    fee: "Statutory transfer/hypothecation/smart card fees vary by vehicle category and state rules",
    time: "Typically 15–30 days after document verification and approval by the registering authority",
    officialUrl: "https://vahan.parivahan.gov.in",
    helpline: "Parivahan helpdesk (via parivahan.gov.in)",
    eligibility: [
      "Registered vehicle owner (seller) and buyer for ownership transfer",
      "Vehicle must have valid registration, insurance, and applicable PUC/tax compliance",
    ],
    documents: [
      "Original Registration Certificate (RC) or digital RC reference",
      "Valid motor insurance policy and Pollution Under Control (PUC) certificate",
      "Form 29 and Form 30 (for ownership transfer), or Form 35 + bank NOC (for hypothecation termination)",
      "Identity and address proofs of buyer/seller and NOC from the previous RTO if moving states",
    ],
    steps: [
      {
        title: "Open Parivahan Vahan services",
        detail:
          "Visit parivahan.gov.in / vahan.parivahan.gov.in and select your vehicle's state and registration details.",
      },
      {
        title: "Select the required RC service",
        detail:
          "Choose 'Transfer of Ownership', 'Hypothecation Termination', or other applicable Vahan services and enter your Registration Number and Chassis/Engine details.",
      },
      {
        title: "Complete form, fee payment, and document upload",
        detail:
          "Fill required details, upload supporting forms/certificates/NOC, and pay the applicable fee online.",
      },
      {
        title: "Complete RTO verification and receive updated RC",
        detail:
          "Submit physical originals at the RTO if required by your state/case type. Once approved, track status on Vahan and access your updated RC in mParivahan / DigiLocker.",
      },
    ],
    tips: [
      "Apply for ownership transfer promptly after buying or selling a used vehicle to avoid legal and challan liability issues.",
      "Keep your vehicle's insurance and PUC active throughout the transfer process.",
    ],
    faqs: [
      {
        q: "How do I remove a car/bike loan bank entry from my RC?",
        a: "Get the loan closure NOC and signed Form 35 from your lender, then apply for hypothecation termination via Vahan/RTO.",
      },
    ],
  },
  {
    slug: "birth-death-certificate",
    name: "Birth & Death Certificate – Apply & Download",
    category: "certificates",
    icon: "📜",
    department: "Registrar General of India (CRS) & State / Municipal Authorities",
    summary:
      "Register a birth or death, get a certified extract, or download certificates through your state or Civil Registration System portal.",
    popular: true,
    mode: "Online + Municipal / Hospital / Registrar Office",
    fee: "Free within the statutory registration window (typically 21 days); nominal delayed/copy fees may apply as per state rules",
    time: "Often a few days to 2–3 weeks depending on municipal/hospital reporting and verification",
    officialUrl: "https://dc.crsorgi.gov.in",
    helpline: "Local Municipal Corporation / Panchayat / State Civil Registration helpline",
    eligibility: [
      "Parents/family members or authorized applicants for a birth or death occurring within the jurisdiction",
      "Hospitals/institutions also report births and deaths occurring on premises to local registrars",
    ],
    documents: [
      "Hospital discharge/birth/death report or institutional intimation slip (where applicable)",
      "Parents' / applicant's identity and address proof (such as Aadhaar)",
      "Supporting affidavits/orders if registration is delayed beyond statutory timelines",
    ],
    steps: [
      {
        title: "Check your state or CRS portal",
        detail:
          "Visit dc.crsorgi.gov.in or your state's municipal / e-District / Panchayat portal for birth and death registration and certificate download.",
      },
      {
        title: "Submit registration or certificate request",
        detail:
          "Fill in the event details (date, place, hospital/home, child/deceased details, and parent/informant details) and upload supporting records.",
      },
      {
        title: "Get verification by the local registrar",
        detail:
          "The local Sub-Registrar / Municipal authority verifies hospital or field records and approves the entry.",
      },
      {
        title: "Download or collect the certificate",
        detail:
          "Once approved, download the digitally signed certificate from the portal or collect a certified copy from the local municipal/registrar office.",
      },
    ],
    tips: [
      "Register births and deaths promptly within 21 days to avoid late-registration formalities and extra fees.",
      "Verify spelling of names and dates carefully as soon as the certificate is issued.",
    ],
    faqs: [
      {
        q: "Where can I download a birth or death certificate online?",
        a: "Depending on your state or urban local body, check dc.crsorgi.gov.in or your state's municipal/e-District portal using your registration or application details.",
      },
    ],
  },
  {
    slug: "income-caste-domicile-certificate",
    name: "Income, Caste & Domicile Certificates",
    category: "certificates",
    icon: "🏛️",
    department: "State Revenue / e-District Departments",
    summary:
      "Apply online for Income, Caste, or Residence/Domicile certificates via your state e-District or citizen service portal.",
    popular: false,
    mode: "Online + CSC / Tehsil / MeeSeva / e-District verification",
    fee: "Free or nominal portal/service fee depending on state and CSC/citizen channel",
    time: "Typically 7–21 working days depending on state SLA and field/revenue verification",
    officialUrl: "https://services.india.gov.in",
    helpline: "State e-District / Citizen Helpline or local CSC / Revenue office",
    eligibility: [
      "Permanent or ordinarily resident citizen of the respective state applying for income, caste/category, or domicile proof",
      "Must meet state-specific documentary and category requirements",
    ],
    documents: [
      "Identity proof and address proof (Aadhaar, Voter ID, Ration Card, etc.)",
      "Passport-size photograph",
      "Income proof (salary slip, ITR/form, bank/employer certificate, or self-declaration as accepted by state)",
      "Caste/community proof (family certificate, school/revenue records, or prescribed affidavit as required by state rules)",
    ],
    steps: [
      {
        title: "Open your state e-District or citizen portal",
        detail:
          "Visit your state's e-District / citizen portal (or browse via services.india.gov.in) and sign in with your citizen ID or mobile OTP.",
      },
      {
        title: "Select the certificate service",
        detail:
          "Choose Income Certificate, Caste Certificate, or Domicile/Residence Certificate and fill out the applicant details.",
      },
      {
        title: "Upload documents and submit",
        detail:
          "Upload clear scanned copies of identity, address, and supporting records, submit the form, and save your Application/Acknowledgement ID.",
      },
      {
        title: "Track approval and download certificate",
        detail:
          "Track verification status on the portal using your application ID and download the digitally signed certificate once issued.",
      },
    ],
    tips: [
      "Check validity rules in your state—income certificates often have a validity window (such as 1 year in many states) for scholarships and admissions.",
      "Keep your acknowledgement number handy to follow up if verification takes longer than the stated timeline.",
    ],
    faqs: [
      {
        q: "Is there one single website for all states' certificates?",
        a: "Each state runs its own e-District or citizen service portal, though services.india.gov.in and DigiLocker help you locate official services and store digital copies.",
      },
    ],
  },
];
