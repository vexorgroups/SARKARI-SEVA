import type { Category } from "./types";

export const categories: Category[] = [
  {
    id: "identity",
    name: "Identity & Cards",
    icon: "🆔",
    description:
      "Aadhaar, PAN, Passport, Voter ID, Ration Card, and DigiLocker guides.",
  },
  {
    id: "certificates",
    name: "Certificates",
    icon: "📜",
    description:
      "Birth, death, income, caste, and domicile certificate steps and portals.",
  },
  {
    id: "tax-finance",
    name: "Tax, EPF & Finance",
    icon: "🧾",
    description:
      "Income Tax Return (AY 2026-27), EPF/PF claims, and financial portals.",
  },
  {
    id: "transport",
    name: "Transport & Driving",
    icon: "🚗",
    description:
      "Learner/Driving Licence, Vehicle RC transfer, and Parivahan services.",
  },
  {
    id: "welfare",
    name: "Welfare & Schemes",
    icon: "🏥",
    description:
      "Ayushman Bharat PM-JAY, PM-KISAN, UMANG, and citizen benefit guides.",
  },
  {
    id: "business",
    name: "Business & Licensing",
    icon: "🏢",
    description:
      "Registrations, compliance, and business service workflows.",
  },
  {
    id: "education",
    name: "Education & Scholarships",
    icon: "🎓",
    description:
      "Student records, certificates, and scholarship portal guidance.",
  },
  {
    id: "legal",
    name: "Legal & Grievances",
    icon: "⚖️",
    description:
      "Public grievances, official portals, and citizen help resources.",
  },
];

export function categoryById(id: Category["id"]): Category | undefined {
  return categories.find((category) => category.id === id);
}
