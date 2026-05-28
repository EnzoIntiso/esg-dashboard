/**
 * Domain model for the company-level overview KPI data.
 * Used by DashboardHeader and OverviewSection components.
 */
export interface OverviewSummary {
  companyName: string
  reportingYear: number
  totalEmissions: number
  emissionUnit: string
  intensityPerEmployee: number
  intensityPerRevenue: number
  revenueEurMillion: number
  employees: number
  // Data quality in percentage, converted from API's 0-1 float
  dataQualityPercent: number | null
  lastUpdated: Date | null
}
