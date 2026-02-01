import { useState } from "react";
import { useLeagues } from "./hooks/useLeagues";
import { useFilterParams } from "./hooks/useFilterParams";
import AppHeader from "./components/AppHeader";
import LeaguesContent from "./components/LeaguesContent";
import LeagueModal from "./components/LeagueModal";
import type { League } from "./types/league";
import { sports } from "./data/sports";
import { useDebounce } from "./hooks/useDebounce";

const SPORTS = sports.map((sport) => sport.name);

const getFilteredLeagues = (
  leagues: League[],
  search: string,
  sport: string,
) => {
  if (!leagues) return [];

  return leagues.filter((league) => {
    const matchesSearch =
      search === "" ||
      league.strLeague.toLowerCase().includes(search.toLowerCase()) ||
      (league.strLeagueAlternate &&
        league.strLeagueAlternate.toLowerCase().includes(search.toLowerCase()));

    const matchesSport = sport === "" || league.strSport === sport;

    return matchesSearch && matchesSport;
  });
};

function App() {
  const { filters, setSearch, setSport, clearFilters, hasActiveFilters } =
    useFilterParams();
  const [selectedLeague, setSelectedLeague] = useState<League | null>(null);

  const { data, isLoading, error, refetch, isFetching } = useLeagues();

  const debouncedSearch = useDebounce(filters.search);

  const filteredLeagues = getFilteredLeagues(
    data?.leagues ?? [],
    debouncedSearch,
    filters.sport,
  );

  const handleCardClick = (league: League) => {
    setSelectedLeague(league);
  };

  const handleCloseModal = () => {
    setSelectedLeague(null);
  };

  return (
    <div
      className={`h-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 ${
        selectedLeague ? "overflow-hidden" : "overflow-y-auto"
      }`}
    >
      <AppHeader
        searchValue={filters.search}
        onSearchChange={setSearch}
        sports={SPORTS}
        selectedSport={filters.sport}
        onSportChange={setSport}
      />

      <LeaguesContent
        isLoading={isLoading || isFetching}
        error={error}
        refetch={refetch}
        filteredLeagues={filteredLeagues}
        totalCount={data?.leagues?.length ?? 0}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
        onLeagueClick={handleCardClick}
      />

      <LeagueModal league={selectedLeague} onClose={handleCloseModal} />
    </div>
  );
}

export default App;
