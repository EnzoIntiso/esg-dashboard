import { Factory, Users, TrendingDown, ShieldCheck } from "lucide-vue-next";

export const KPI_CARDS_CONFIG = {
  totalEmissions: {
    key: "totalEmissions",
    label: "Total Emissions",
    unit: "tCO₂e",
    icon: Factory,
    iconBg: "bg-accent-light",
    iconColor: "text-accent",
  },
  perEmployee: {
    key: "perEmployee",
    label: "Per Employee",
    unit: "tCO₂e/emp",
    icon: Users,
    iconBg: "bg-scope-1-light",
    iconColor: "text-scope-1",
  },
  perEuroMRevenue: {
    key: "perEuroMRevenue",
    label: "Per €M Revenue",
    unit: "tCO₂e/€M",
    icon: TrendingDown,
    iconBg: "bg-scope-2-light",
    iconColor: "text-scope-2",
  },
  dataQuality: {
    key: "dataQuality",
    label: "Data Quality",
    unit: "%",
    icon: ShieldCheck,
    iconBg: "bg-scope-3-light",
    iconColor: "text-scope-3",
  }
} as const;