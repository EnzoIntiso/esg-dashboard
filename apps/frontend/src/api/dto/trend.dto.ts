/**
 * Data Transfer Object for a single monthly data point from /api/emissions/trend.
 * Scope fields are optional to maintain backward compatibility with consumers
 * that don't yet supply per-scope data.
 */
export interface TrendDTO {
  month: string
  emissions_tco2e: number
  scope_1_tco2e?: number
  scope_2_tco2e?: number
  scope_3_tco2e?: number
}
