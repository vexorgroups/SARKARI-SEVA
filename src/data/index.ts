import { identityServices } from "./services-identity";
import { certsAndTransportServices as certTransportServices } from "./services-certs-transport";
import { financeAndWelfareServices as financeWelfareServices } from "./services-finance-welfare";
import { miscServices } from "./services-misc";
import type { Service, ServiceSummary } from "./types";

export const services: Service[] = [
  ...identityServices,
  ...certTransportServices,
  ...financeWelfareServices,
  ...miscServices,
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function toSummary(s: Service): ServiceSummary {
  return {
    slug: s.slug,
    name: s.name,
    category: s.category,
    icon: s.icon,
    department: s.department,
    summary: s.summary,
    mode: s.mode,
    fee: s.fee,
    time: s.time,
    popular: s.popular,
    lastUpdated: s.lastUpdated,
  };
}

export const summaries: ServiceSummary[] = services.map(toSummary);

export * from "./categories";
export type * from "./types";
