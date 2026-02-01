import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

interface FilterParams {
  search: string;
  sport: string;
}

interface UseFilterParamsReturn {
  filters: FilterParams;
  setSearch: (value: string) => void;
  setSport: (value: string) => void;
  clearFilters: () => void;
  hasActiveFilters: boolean;
}

export const useFilterParams = (): UseFilterParamsReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<FilterParams>(
    () => ({
      search: searchParams.get("search") ?? "",
      sport: searchParams.get("sport") ?? "",
    }),
    [searchParams],
  );

  const setSearch = (value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) {
          next.set("search", value);
        } else {
          next.delete("search");
        }
        return next;
      },
      { replace: true },
    );
  };

  const setSport = (value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) {
          next.set("sport", value);
        } else {
          next.delete("sport");
        }
        return next;
      },
      { replace: true },
    );
  };

  const clearFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const hasActiveFilters = !!filters.search || !!filters.sport;

  return {
    filters,
    setSearch,
    setSport,
    clearFilters,
    hasActiveFilters,
  };
};
