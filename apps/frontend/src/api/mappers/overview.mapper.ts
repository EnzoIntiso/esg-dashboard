/**
 * Maps the raw overview DTO to a UI-ready OverviewSummary.
 *
 * Key transformations:
 * - snake_case → camelCase field names
 * - data_quality_score (0-1 float) → dataQualityPercent (0-100 integer)
 * - last_updated_at (ISO string) → lastUpdated (Date object)
 * - Adds a fixed emissionUnit label for display consistency
 */
import type { OverviewDTO } from "@/api/dto/overview.dto";
import type { OverviewSummary } from "@/domain/emissions/models/overview.model";

export function mapOverview(dto: OverviewDTO): OverviewSummary {
  return {
    companyName: dto.company_name,
    reportingYear: dto.reporting_year,
    totalEmissions: dto.total_emissions_tco2e,
    emissionUnit: "tCO₂e",
    intensityPerEmployee: dto.emission_intensity_per_employee,
    intensityPerRevenue: dto.emission_intensity_per_revenue_million,
    revenueEurMillion: dto.revenue_eur_million,
    employees: dto.employees,
    dataQualityPercent: dto.data_quality_score !== null && dto.data_quality_score !== undefined ? Math.round(dto.data_quality_score * 100) : null, // needed for later validation
    lastUpdated: dto.last_updated_at ? new Date(dto.last_updated_at) : null, // needed for later validation
  };
}
