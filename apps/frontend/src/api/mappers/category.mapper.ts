/**
 * Maps raw category DTOs into sorted, enriched CategoryItem models.
 *
 * Key transformations:
 * - Humanizes snake_case codes into Title Case labels
 * - Calculates each category's percentage of total emissions
 * - Maps scope_code string to numeric scope identifier
 * - Sorts categories by emissions descending (largest first)
 */
import type { CategoryDTO } from "@/api/dto/category.dto";
import type { CategoryItem } from "@/domain/emissions/models/category.model";

function getLabel(code: string): string {
  return code
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function parseScope(code: string): number {
  if (code === "scope_1") {
    return 1;
  }

  if (code === "scope_2") {
    return 2;
  }

  if (code === "scope_3") {
    return 3;
  }

  return 0;
}

export function mapCategories(dtos: CategoryDTO[]): CategoryItem[] {
  const total = dtos.reduce((sum, d) => sum + d.emissions_tco2e, 0);

  return dtos
    .map((dto) => ({
      code: dto.category_code,
      label: getLabel(dto.category_code),
      emissions: dto.emissions_tco2e,
      percentage: total > 0 ? (dto.emissions_tco2e / total) * 100 : 0,
      scope: parseScope(dto.scope_code ?? ""),
    }))
    .sort((a, b) => b.emissions - a.emissions);
}
