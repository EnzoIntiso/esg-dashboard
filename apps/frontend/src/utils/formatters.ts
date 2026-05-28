/*
 * Number formatting follows the US convention.
 * Validations that concatenate text are good as long as we don't need to localize the text.
 */

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatCO2(value: number | null | undefined, decimals = 0): string {
  if (value === null || value === undefined) {
    return "—";
  }

  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatIntensityPerEmployee(value: number | null | undefined): string {
  if (value === null || value === undefined) {
    return "—";
  }

  return value.toFixed(1);
}

export function formatIntensityPerRevenue(value: number | null | undefined): string {
  if (value === null || value === undefined) {
    return "—";
  }

  return value.toFixed(1);
}

export function formatEmployeesNumber(value: number | null | undefined): string {
  if (value === null || value === undefined) {
    return "—";
  }

  return value.toString();
}
  
export function formatCurrencyEurMillion(value: number | null | undefined): string {
  if (value === null || value === undefined) {
    return "—";
  }

  return `€${value.toFixed(1)}M`;
}

export function formatDataQualityPercent(value: number | null | undefined): string {
  if (value === null || value === undefined) {
    return "—";
  }

  return Math.round(value).toString();
}

export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatOrdinal(n: number): string {
  const mod100 = Math.abs(n) % 100;
  const mod10 = Math.abs(n) % 10;

  if (mod100 >= 11 && mod100 <= 13) {
return `${n}th`;
}

  if (mod10 === 1) {
return `${n}st`;
}

  if (mod10 === 2) {
return `${n}nd`;
}

  if (mod10 === 3) {
return `${n}rd`;
}

  return `${n}th`;
}
