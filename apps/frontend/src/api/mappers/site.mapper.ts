/**
 * Maps raw site DTOs into enriched SiteInfo models.
 *
 * Key transformations:
 * - Resolves country codes to full names and flag emojis
 * - Computes emission intensity per employee (derived metric)
 * - Sorts sites by total emissions descending
 */
import type { SiteDTO } from "@/api/dto/site.dto";
import type { SiteInfo } from "@/domain/emissions/models/site.model";

/**
 * The hardcoded mapping for matadata does not scale. 
 * If data can't be provided by the backend, then a helper function could be implemented or 
 * or, even better, metadata could be moved in a dedicated JSON file.
 */
const COUNTRY_NAMES: Record<string, string> = {
  DE: "Germany",
  PL: "Poland",
  ES: "Spain",
  US: "United States",
};

const COUNTRY_FLAGS: Record<string, string> = {
  DE: "🇩🇪",
  PL: "🇵🇱",
  ES: "🇪🇸",
  US: "🇺🇸",
};

export function mapSites(dtos: SiteDTO[]): SiteInfo[] {
  return dtos
    .map((dto) => ({
      id: dto.site_id,
      name: dto.site_name,
      country: COUNTRY_NAMES[dto.country_code] ?? dto.country_code,
      countryFlag: COUNTRY_FLAGS[dto.country_code] ?? "🏳️",
      emissions: dto.emissions_tco2e,
      employees: dto.employees,
      intensityPerEmployee:
        dto.employees > 0
          ? Math.round((dto.emissions_tco2e / dto.employees) * 10) / 10
          : 0,
    }))
    .sort((a, b) => b.emissions - a.emissions);
}
