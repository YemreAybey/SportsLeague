import { useQuery } from "@tanstack/react-query";
import { fetchSeasonBadge } from "../api/leagueApi";

export const useSeasonBadge = (leagueId: string | null) => {
  return useQuery({
    queryKey: ["seasonBadge", leagueId],
    queryFn: () => fetchSeasonBadge(leagueId!),
    enabled: !!leagueId,
    staleTime: 1000 * 60 * 10,
  });
};
