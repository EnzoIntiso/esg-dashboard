/**
 * Domain model for a single emission activity category.
 * Used by CategoryBarChart and CategorySection components.
 */
export interface CategoryItem {
  // Original snake_case code
  code: string
  label: string
  emissions: number
  percentage: number
  /** Numeric GHG Protocol scope (1, 2, or 3); 0 for unknown */
  scope: number
}
