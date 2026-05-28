import { useQuery } from "@tanstack/vue-query";
import { apiGet } from "@/api/client";
import type { SiteDTO } from "@/api/dto/site.dto";
import { mapSites } from "@/api/mappers/site.mapper";
import { DEFAULT_STALE_TIME } from "@/constants/query";
import { API_SITES } from "@/api/endpoints";

export function useSites() {
  return useQuery({
    queryKey: ["sites"],
    queryFn: () => apiGet<SiteDTO[]>(API_SITES),
    select: mapSites,
    staleTime: DEFAULT_STALE_TIME
  });
}
