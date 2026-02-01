import { useQuery } from "@tanstack/react-query";
import { fetchAllLeagues } from "../api/leagueApi";

export const useLeagues = () => {
  return useQuery({
    queryKey: ["leagues"],
    queryFn: fetchAllLeagues,
    staleTime: 1000 * 60 * 10,
  });
};
