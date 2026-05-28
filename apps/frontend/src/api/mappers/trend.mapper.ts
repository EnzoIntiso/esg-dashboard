/**
 * Maps raw trend DTOs into chronologically sorted TrendPoint models.
 *
 * Key transformations:
 * - Parses "YYYY-MM" strings into Date objects for formatting
 * - Generates short month labels for chart axes
 * - Ensures chronological sorting regardless of input order
 * - Maps per-scope emission fields
 */
import type { TrendDTO } from "@/api/dto/trend.dto";
import type { TrendPoint } from "@/domain/emissions/models/trend.model";
import { format, parse } from "date-fns";

export function mapTrend(dtos: TrendDTO[]): TrendPoint[] {
  return [...dtos]
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((dto) => {
      const date = parse(dto.month, "yyyy-MM", new Date());
      return {
        monthKey: dto.month,
        monthLabel: format(date, "MMM"),
        emissions: dto.emissions_tco2e,
        scope1Emissions: dto.scope_1_tco2e ?? 0,
        scope2Emissions: dto.scope_2_tco2e ?? 0,
        scope3Emissions: dto.scope_3_tco2e ?? 0,
      };
    });
}
