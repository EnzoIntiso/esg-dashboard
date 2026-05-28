import { useQuery } from "@tanstack/vue-query";
import { apiGet } from "@/api/client";
import type { TrendDTO } from "@/api/dto/trend.dto";
import { mapTrend } from "@/api/mappers/trend.mapper";
import { DEFAULT_STALE_TIME } from "@/constants/query";
import { API_TREND } from "@/api/endpoints";

export function useTrend() {
  return useQuery({
    queryKey: ["emissions", "trend"],
    queryFn: () => apiGet<TrendDTO[]>(API_TREND),
    select: mapTrend,
    staleTime: DEFAULT_STALE_TIME
  });
}
