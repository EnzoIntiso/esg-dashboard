/**
 * Data Transfer Object for a single category item from /api/emissions/by-category.
 * The endpoint returns an array of these objects (one per activity category).
 */
export interface CategoryDTO {
  /** Snake_case identifier, e.g., "purchased_goods", "fuel_combustion" */
  category_code: string
  /** GHG Protocol scope identifier, e.g., "scope_1", "scope_2", "scope_3" */
  scope_code?: string
  emissions_tco2e: number
}
