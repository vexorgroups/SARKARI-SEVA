export type CategoryId =
  | "identity"
  | "certificates"
  | "tax-finance"
  | "transport"
  | "welfare"
  | "business"
  | "education"
  | "legal";

export type Category = {
  id: CategoryId;
  name: string;
  icon: string;
  description: string;
};

export type Step = {
  title: string;
  detail: string;
};

export type Faq = {
  q: string;
  a: string;
};

export type ServiceMode = "Online" | "Offline" | "Online + Offline";

export type Service = {
  slug: string;
  name: string;
  category: CategoryId;
  icon: string;
  department: string;
  summary: string;
  popular?: boolean;
  mode: ServiceMode;
  fee: string;
  time: string;
  officialUrl: string;
  helpline?: string;
  lastUpdated?: string;
  eligibility: string[];
  documents: string[];
  steps: Step[];
  tips: string[];
  faqs: Faq[];
};

export type ServiceSummary = Pick<
  Service,
  | "slug"
  | "name"
  | "category"
  | "icon"
  | "department"
  | "summary"
  | "mode"
  | "fee"
  | "time"
  | "popular"
  | "lastUpdated"
>;
