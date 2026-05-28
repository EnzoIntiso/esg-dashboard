import { describe, it, expect } from "vitest";
import { mapOverview } from "@/api/mappers/overview.mapper";
import type { OverviewDTO } from "@/api/dto/overview.dto";

const mockDTO: OverviewDTO = {
  company_name: "Acme Manufacturing Group",
  reporting_year: 2025,
  total_emissions_tco2e: 18420,
  emission_intensity_per_employee: 12.4,
  emission_intensity_per_revenue_million: 38.2,
  revenue_eur_million: 482.2,
  employees: 1485,
  data_quality_score: 0.82,
  last_updated_at: "2026-01-15T10:15:00Z",
};

describe("mapOverview", () => {
  it("maps all fields from snake_case to camelCase", () => {
    const result = mapOverview(mockDTO);
    expect(result.companyName).toBe("Acme Manufacturing Group");
    expect(result.reportingYear).toBe(2025);
    expect(result.totalEmissions).toBe(18420);
    expect(result.intensityPerEmployee).toBe(12.4);
    expect(result.intensityPerRevenue).toBe(38.2);
  });

  it("converts data_quality_score from 0-1 to 0-100 percentage", () => {
    const result = mapOverview(mockDTO);
    expect(result.dataQualityPercent).toBe(82);
  });

  it("rounds data quality percentage to nearest integer when present", () => {
    const dto = { ...mockDTO, data_quality_score: 0.756 };
    expect(mapOverview(dto).dataQualityPercent).toBe(76);
  });

  it("returns null for data quality percentage when score is null or undefined", () => {
    const nullScoreDTO: OverviewDTO = { 
      ...mockDTO, 
      data_quality_score: null as unknown as number 
    };
    expect(mapOverview(nullScoreDTO).dataQualityPercent).toBeNull();

    const undefinedScoreDTO: OverviewDTO = { 
      ...mockDTO, 
      data_quality_score: undefined as unknown as number 
    };
    expect(mapOverview(undefinedScoreDTO).dataQualityPercent).toBeNull();
  });

  it("parses last_updated_at into a Date object when present", () => {
    const result = mapOverview(mockDTO);
    expect(result.lastUpdated).toBeInstanceOf(Date);
    expect(result.lastUpdated?.toISOString()).toBe("2026-01-15T10:15:00.000Z");
  });

  it("parses last_updated_at into null object when not present", () => {
    const nullDateDTO: OverviewDTO = { 
      ...mockDTO, 
      last_updated_at: null as unknown as string
    };
    const result = mapOverview(nullDateDTO);
    expect(result.lastUpdated).toBeNull();
  });

  it("always sets emissionUnit to tCO₂e", () => {
    expect(mapOverview(mockDTO).emissionUnit).toBe("tCO₂e");
  });
});
