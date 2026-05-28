import { useQuery } from "@tanstack/vue-query";
import { apiGet } from "@/api/client";
import type { OverviewDTO } from "@/api/dto/overview.dto";
import { mapOverview } from "@/api/mappers/overview.mapper";
import { DEFAULT_STALE_TIME } from "@/constants/query";
import { API_OVERVIEW } from "@/api/endpoints";

export function useOverview() {
  return useQuery({
    queryKey: ["overview"],
    queryFn: () => apiGet<OverviewDTO>(API_OVERVIEW),
    select: mapOverview,
    staleTime: DEFAULT_STALE_TIME
  });
}
