/**
 * Domain model for a single point in the monthly emission time series.
 * Used by TrendLineChart and TrendSection components.
 */
export interface TrendPoint {
  /** "YYYY-MM" key for sorting and grouping */
  monthKey: string
  /** Short month name for chart axis labels */
  monthLabel: string
  /** Aggregate emissions across all scopes */
  emissions: number
  scope1Emissions: number
  scope2Emissions: number
  scope3Emissions: number
}
