import type { Category } from "./types";

export const categories: Category[] = [
  { id: "identity", name: "Identity & ID Cards", icon: "🪪", description: "Aadhaar, PAN, Passport, Voter ID and more" },
  { id: "certificates", name: "Certificates", icon: "📜", description: "Birth, death, caste, income and marriage certificates" },
  { id: "tax-finance", name: "Tax, Banking & Finance", icon: "💰", description: "Income tax, GST, EPF and bank accounts" },
  { id: "transport", name: "Transport", icon: "🚗", description: "Driving licence and vehicle services" },
  { id: "welfare", name: "Welfare Schemes", icon: "🤝", description: "Health, farmers, food and housing schemes" },
  { id: "business", name: "Business & MSME", icon: "🏭", description: "Registrations for small businesses and startups" },
  { id: "education", name: "Education & Digital", icon: "🎓", description: "Scholarships and digital document services" },
  { id: "legal", name: "Legal & Rights", icon: "⚖️", description: "RTI, consumer complaints and citizen rights" },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<
  Category["id"],
  Category
>;
