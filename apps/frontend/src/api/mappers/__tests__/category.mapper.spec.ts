import { describe, it, expect } from "vitest";
import { mapCategories } from "@/api/mappers/category.mapper";
import type { CategoryDTO } from "@/api/dto/category.dto";

const mockDTOs: CategoryDTO[] = [
  { category_code: "purchased_goods", emissions_tco2e: 6620 },
  { category_code: "logistics", emissions_tco2e: 2180 },
  { category_code: "waste", emissions_tco2e: 340 },
];

describe("mapCategories", () => {
  it("humanizes snake_case codes to Title Case", () => {
    const result = mapCategories(mockDTOs);
    expect(result.find((c) => c.code === "purchased_goods")?.label).toBe("Purchased Goods");
    expect(result.find((c) => c.code === "logistics")?.label).toBe("Logistics");
    expect(result.find((c) => c.code === "waste")?.label).toBe("Waste");
  });

  it("sorts categories by emissions descending", () => {
    const result = mapCategories(mockDTOs);
    expect(result[0].code).toBe("purchased_goods"); // 6620
    expect(result[1].code).toBe("logistics");       // 2180
    expect(result[2].code).toBe("waste");           // 340
  });

  it("calculates correct percentages", () => {
    const result = mapCategories(mockDTOs);
    const total = 6620 + 2180 + 340; // 9140
    expect(result[0].percentage).toBeCloseTo((6620 / total) * 100, 1);
  });

  it("returns empty array for empty input", () => {
    expect(mapCategories([])).toEqual([]);
  });
});
