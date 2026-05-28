import { describe, it, expect } from "vitest";
import { mapTrend } from "@/api/mappers/trend.mapper";
import type { TrendDTO } from "@/api/dto/trend.dto";

describe("mapTrend", () => {
  it("sorts data chronologically regardless of input order", () => {
    const dtos: TrendDTO[] = [
      { month: "2025-03", emissions_tco2e: 1490 },
      { month: "2025-01", emissions_tco2e: 1680 },
      { month: "2025-02", emissions_tco2e: 1540 },
    ];
    const result = mapTrend(dtos);
    expect(result[0].monthKey).toBe("2025-01");
    expect(result[1].monthKey).toBe("2025-02");
    expect(result[2].monthKey).toBe("2025-03");
  });

  it("generates short month labels", () => {
    const dtos: TrendDTO[] = [
      { month: "2025-01", emissions_tco2e: 1680 },
      { month: "2025-12", emissions_tco2e: 1510 },
    ];
    const result = mapTrend(dtos);
    expect(result[0].monthLabel).toBe("Jan");
    expect(result[1].monthLabel).toBe("Dec");
  });

  it("preserves emission values accurately", () => {
    const dtos: TrendDTO[] = [{ month: "2025-06", emissions_tco2e: 1470 }];
    const result = mapTrend(dtos);
    expect(result[0].emissions).toBe(1470);
  });

  it("returns empty array for empty input", () => {
    expect(mapTrend([])).toEqual([]);
  });

  it("does not mutate the input array", () => {
    const dtos: TrendDTO[] = [
      { month: "2025-02", emissions_tco2e: 100 },
      { month: "2025-01", emissions_tco2e: 200 },
    ];
    const originalFirst = dtos[0].month;
    mapTrend(dtos);
    expect(dtos[0].month).toBe(originalFirst); // Input unchanged
  });
});
