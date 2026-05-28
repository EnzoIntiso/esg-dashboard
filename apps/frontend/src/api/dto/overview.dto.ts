/**
 * Data Transfer Object for the /api/overview endpoint.
 */
export interface OverviewDTO {
  company_name: string
  reporting_year: number
  total_emissions_tco2e: number
  emission_intensity_per_employee: number
  emission_intensity_per_revenue_million: number
  revenue_eur_million: number
  employees: number
  data_quality_score: number | null
  last_updated_at: string | null
}
