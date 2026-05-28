/**
 * Maps raw scope DTOs into chart-ready ScopeItem models.
 *
 * Key transformations:
 * - Enriches each scope with display metadata (label, description, colors)
 * - Calculates each scope's percentage of total emissions
 * - Handles unknown scope codes defensively with fallback values
 *
 * GHG Protocol Scope definitions:
 * - Scope 1: Direct emissions from owned/controlled sources
 * - Scope 2: Indirect emissions from purchased energy
 * - Scope 3: All other indirect emissions in the value chain
 */
import type { ScopeDTO } from "@/api/dto/scope.dto";
import type { ScopeItem } from "@/domain/emissions/models/scope.model";
import {
  SCOPE_1_COLOR,
  SCOPE_2_COLOR,
  SCOPE_3_COLOR,
  UNKNOWN_SCOPE_COLOR,
} from "@/constants/colors";

const SCOPE_META: Record<
  string,
  { scope: number; label: string; description: string; color: string }
> = {
  scope_1: {
    scope: 1,
    label: "Scope 1 · Direct",
    description:
      "Direct emissions from owned or controlled sources, such as company vehicles and on-site fuel combustion.",
    color: SCOPE_1_COLOR,
  },
  scope_2: {
    scope: 2,
    label: "Scope 2 · Energy",
    description:
      "Indirect emissions from the generation of purchased electricity, steam, heating, and cooling.",
    color: SCOPE_2_COLOR,
  },
  scope_3: {
    scope: 3,
    label: "Scope 3 · Value Chain",
    description:
      "All other indirect emissions occurring in the upstream and downstream value chain.",
    color: SCOPE_3_COLOR,
  },
};

export function mapScopes(dtos: ScopeDTO[]): ScopeItem[] {
  const total = dtos.reduce((sum, d) => sum + d.emissions_tco2e, 0);

  return dtos.map((dto) => {
    const meta = SCOPE_META[dto.scope_code];

    if (!meta) {
      return {
        scope: 0,
        label: dto.scope_code,
        description: "",
        emissions: dto.emissions_tco2e,
        percentage: total > 0 ? (dto.emissions_tco2e / total) * 100 : 0,
        color: UNKNOWN_SCOPE_COLOR,
      };
    }

    return {
      ...meta,
      emissions: dto.emissions_tco2e,
      percentage: total > 0 ? (dto.emissions_tco2e / total) * 100 : 0,
    };
  });
}
