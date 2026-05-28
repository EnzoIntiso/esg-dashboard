import { describe, it, expect } from "vitest";
import {
  formatCO2,
  formatCompactNumber,
  formatPercentage,
  formatIntensityPerEmployee,
  formatIntensityPerRevenue,
  formatDataQualityPercent,
  formatCurrencyEurMillion,
  formatEmployeesNumber,
  formatOrdinal,
} from "@/utils/formatters";

describe("Formatters - Nullable behavior", () => {
  const nullableFormatters = [
    { name: "formatCO2", fn: formatCO2 },
    { name: "formatIntensityPerEmployee", fn: formatIntensityPerEmployee },
    { name: "formatIntensityPerRevenue", fn: formatIntensityPerRevenue },
    { name: "formatEmployeesNumber", fn: formatEmployeesNumber },
    { name: "formatCurrencyEurMillion", fn: formatCurrencyEurMillion },
    { name: "formatDataQualityPercent", fn: formatDataQualityPercent },
  ];

  it.each(nullableFormatters)("formatter $name returns '—' for null or undefined", ({ fn }) => {
    expect(fn(null)).toBe("—");
    expect(fn(undefined)).toBe("—");
  });
});

describe("formatEmployeesNumber", () => {
  it("returns the number as a string without decimal padding", () => {
    expect(formatEmployeesNumber(1485)).toBe("1485");
  });

  it("handles zero correctly", () => {
    expect(formatEmployeesNumber(0)).toBe("0");
  });

  it("does not round or modify the input value", () => {
    expect(formatEmployeesNumber(1485.5)).toBe("1485.5");
  });
});

describe("formatCurrencyEurMillion", () => {
  it("formats with Euro prefix and M suffix with one decimal", () => {
    expect(formatCurrencyEurMillion(482.23)).toBe("€482.2M");
  });

  it("forces one decimal even for integers", () => {
    expect(formatCurrencyEurMillion(500)).toBe("€500.0M");
  });
});

describe("formatIntensityPerEmployee", () => {
  it("rounds to one decimal place", () => {
    expect(formatIntensityPerEmployee(12.456)).toBe("12.5");
  });

  it("always shows one decimal place", () => {
    expect(formatIntensityPerEmployee(12)).toBe("12.0");
  });
});

describe("formatCompactNumber", () => {
  it("formats large numbers using en-US compact notation", () => {
    expect(formatCompactNumber(18420)).toBe("18.4K");
    expect(formatCompactNumber(1500000)).toBe("1.5M");
  });
});

describe("formatPercentage", () => {
  it("formats with a percent sign and default decimals", () => {
    expect(formatPercentage(67.89)).toBe("67.9%");
  });
});

describe("formatOrdinal", () => {
  it("handles single-digit ordinals", () => {
    expect(formatOrdinal(1)).toBe("1st");
    expect(formatOrdinal(2)).toBe("2nd");
    expect(formatOrdinal(3)).toBe("3rd");
    expect(formatOrdinal(4)).toBe("4th");
  });

  it("applies English -th exception for 11, 12, 13", () => {
    expect(formatOrdinal(11)).toBe("11th");
    expect(formatOrdinal(12)).toBe("12th");
    expect(formatOrdinal(13)).toBe("13th");
  });

  it("handles numbers in the 20s correctly", () => {
    expect(formatOrdinal(21)).toBe("21st");
    expect(formatOrdinal(22)).toBe("22nd");
    expect(formatOrdinal(23)).toBe("23rd");
  });

  it("handles 101 with correct -st suffix", () => {
    expect(formatOrdinal(101)).toBe("101st");
  });

  it("handles zero as 0th", () => {
    expect(formatOrdinal(0)).toBe("0th");
  });
});