/**
 * Data Transfer Object for a single scope item from /api/emissions/by-scope.
 */
export interface ScopeDTO {
  scope_code: string
  emissions_tco2e: number
}
