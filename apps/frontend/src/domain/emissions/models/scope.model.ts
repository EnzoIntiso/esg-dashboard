/**
 * Domain model for a single GHG Protocol scope item.
 * Used by ScopeDonutChart and ScopeSection components.
 */
export interface ScopeItem {
  scope: number
  label: string
  // For the tooltip
  description: string
  emissions: number
  percentage: number
  // Hex format for charts
  color: string
}
