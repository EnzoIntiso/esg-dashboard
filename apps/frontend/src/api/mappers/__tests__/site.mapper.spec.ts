import { describe, it, expect } from "vitest";
import { mapSites } from "@/api/mappers/site.mapper";
import type { SiteDTO } from "@/api/dto/site.dto";

const mockDTOs: SiteDTO[] = [
  { site_id: "de-muc-01", site_name: "Munich HQ", country_code: "DE", emissions_tco2e: 4760, employees: 410 },
  { site_id: "pl-wro-01", site_name: "Wroclaw Plant", country_code: "PL", emissions_tco2e: 5920, employees: 530 },
];

describe("mapSites", () => {
  it("resolves country codes to full names", () => {
    const result = mapSites(mockDTOs);
    expect(result.find(s => s.id === "de-muc-01")?.country).toBe("Germany");
    expect(result.find(s => s.id === "pl-wro-01")?.country).toBe("Poland");
  });

  it("adds country flag emojis", () => {
    const result = mapSites(mockDTOs);
    expect(result.find(s => s.id === "de-muc-01")?.countryFlag).toBe("🇩🇪");
  });

  it("computes intensity per employee correctly", () => {
    const result = mapSites(mockDTOs);
    const munich = result.find(s => s.id === "de-muc-01");
    // 4760 / 410 = 11.609... → rounded to 11.6
    expect(munich?.intensityPerEmployee).toBe(11.6);
  });

  it("handles zero employees without division error", () => {
    const dtos: SiteDTO[] = [
      { site_id: "test", site_name: "Test", country_code: "XX", emissions_tco2e: 1000, employees: 0 },
    ];
    const result = mapSites(dtos);
    expect(result[0].intensityPerEmployee).toBe(0);
  });

  it("sorts by emissions descending", () => {
    const result = mapSites(mockDTOs);
    expect(result[0].id).toBe("pl-wro-01"); // 5920 > 4760
    expect(result[1].id).toBe("de-muc-01");
  });

  it("handles unknown country codes with fallback", () => {
    const dtos: SiteDTO[] = [
      { site_id: "xx-01", site_name: "Unknown", country_code: "XX", emissions_tco2e: 100, employees: 10 },
    ];
    const result = mapSites(dtos);
    expect(result[0].country).toBe("XX");
    expect(result[0].countryFlag).toBe("🏳️");
  });

  it("returns empty array for empty input", () => {
    expect(mapSites([])).toEqual([]);
  });
});
