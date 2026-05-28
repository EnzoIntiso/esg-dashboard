/**
 * Domain model for a company site location.
 * Used by SitesTable component.
 */
export interface SiteInfo {
  id: string
  name: string
  /** Full country name */
  country: string
  /** Country flag emoji for visual identification */
  countryFlag: string
  emissions: number
  employees: number
  /** Derived metric: emissions / employees */
  intensityPerEmployee: number
}
