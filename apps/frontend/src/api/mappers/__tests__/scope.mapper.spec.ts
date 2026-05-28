import { describe, it, expect } from "vitest";
import { mapScopes } from "@/api/mappers/scope.mapper";
import type { ScopeDTO } from "@/api/dto/scope.dto";

const mockDTOs: ScopeDTO[] = [
  { scope_code: "scope_1", emissions_tco2e: 3520 },
  { scope_code: "scope_2", emissions_tco2e: 2410 },
  { scope_code: "scope_3", emissions_tco2e: 12490 },
];

describe("mapScopes", () => {
  it("maps known scope codes to labels and colors", () => {
    const result = mapScopes(mockDTOs);
    expect(result[0].label).toBe("Scope 1 · Direct");
    expect(result[0].color).toBe("#059669");
    expect(result[1].label).toBe("Scope 2 · Energy");
    expect(result[2].label).toBe("Scope 3 · Value Chain");
  });

  it("calculates correct percentages", () => {
    const result = mapScopes(mockDTOs);
    const total = 3520 + 2410 + 12490; // 18420
    expect(result[0].percentage).toBeCloseTo((3520 / total) * 100, 1);
    expect(result[1].percentage).toBeCloseTo((2410 / total) * 100, 1);
    expect(result[2].percentage).toBeCloseTo((12490 / total) * 100, 1);
  });

  it("percentages sum to approximately 100", () => {
    const result = mapScopes(mockDTOs);
    const sum = result.reduce((acc, s) => acc + s.percentage, 0);
    expect(sum).toBeCloseTo(100, 0);
  });

  it("handles unknown scope codes with fallback values", () => {
    const dtos: ScopeDTO[] = [{ scope_code: "scope_99", emissions_tco2e: 500 }];
    const result = mapScopes(dtos);
    expect(result[0].scope).toBe(0);
    expect(result[0].label).toBe("scope_99");
    expect(result[0].color).toBe("#6b7280");
    expect(result[0].percentage).toBe(100);
  });

  it("returns empty array for empty input", () => {
    expect(mapScopes([])).toEqual([]);
  });

  it("handles single scope correctly (100%)", () => {
    const dtos: ScopeDTO[] = [{ scope_code: "scope_1", emissions_tco2e: 1000 }];
    const result = mapScopes(dtos);
    expect(result[0].percentage).toBe(100);
  });
});
