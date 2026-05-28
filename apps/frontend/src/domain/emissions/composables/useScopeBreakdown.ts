import { useQuery } from "@tanstack/vue-query";
import { apiGet } from "@/api/client";
import type { ScopeDTO } from "@/api/dto/scope.dto";
import { mapScopes } from "@/api/mappers/scope.mapper";
import { DEFAULT_STALE_TIME } from "@/constants/query";
import { API_BY_SCOPE } from "@/api/endpoints";

export function useScopeBreakdown() {
  return useQuery({
    queryKey: ["emissions", "by-scope"],
    queryFn: () => apiGet<ScopeDTO[]>(API_BY_SCOPE),
    select: mapScopes,
    staleTime: DEFAULT_STALE_TIME
  });
}
