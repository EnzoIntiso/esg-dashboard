import { useQuery } from "@tanstack/vue-query";
import { apiGet } from "@/api/client";
import type { CategoryDTO } from "@/api/dto/category.dto";
import { mapCategories } from "@/api/mappers/category.mapper";
import { DEFAULT_STALE_TIME } from "@/constants/query";
import { API_BY_CATEGORY } from "@/api/endpoints";

export function useCategoryBreakdown() {
  return useQuery({
    queryKey: ["emissions", "by-category"],
    queryFn: () => apiGet<CategoryDTO[]>(API_BY_CATEGORY),
    select: mapCategories,
    staleTime: DEFAULT_STALE_TIME
  });
}
