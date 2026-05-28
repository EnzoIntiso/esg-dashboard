/**
 * Data Transfer Object for a single site from /api/sites.
 */
export interface SiteDTO {
  site_id: string
  site_name: string
  country_code: string
  emissions_tco2e: number
  employees: number
}
