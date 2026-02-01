import { FiRefreshCw, FiX } from "react-icons/fi";
import LeagueCard from "./LeagueCard";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import EmptyState from "./EmptyState";
import type { League } from "../types/league";

interface LeaguesContentProps {
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
  filteredLeagues: League[];
  totalCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  onLeagueClick: (league: League) => void;
}

const MainContentLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {children}
    </main>
  );
};

const LeaguesContent = ({
  isLoading,
  error,
  refetch,
  filteredLeagues,
  totalCount,
  hasActiveFilters,
  onClearFilters,
  onLeagueClick,
}: LeaguesContentProps) => {
  if (isLoading) {
    return (
      <MainContentLayout>
        <LoadingSpinner />
      </MainContentLayout>
    );
  }

  if (error) {
    return (
      <MainContentLayout>
        <ErrorMessage
          message="Failed to load leagues. Please try again."
          onRetry={refetch}
        />
      </MainContentLayout>
    );
  }

  if (filteredLeagues.length === 0) {
    return (
      <MainContentLayout>
        <EmptyState
          hasActiveFilters={hasActiveFilters}
          onClearFilters={onClearFilters}
        />
      </MainContentLayout>
    );
  }

  return (
    <MainContentLayout>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-gray-600">
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredLeagues.length}
          </span>{" "}
          {filteredLeagues.length === 1 ? "league" : "leagues"}
          {hasActiveFilters && (
            <span className="text-gray-400"> (filtered from {totalCount})</span>
          )}
        </p>
        <div className="flex items-center gap-3">
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm 
                             text-red-600 hover:text-red-700 hover:bg-red-50 
                             rounded-lg transition-colors font-medium"
            >
              <FiX className="h-4 w-4" />
              Clear filters
            </button>
          )}
          <button
            onClick={refetch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm 
                           text-blue-600 hover:text-blue-700 hover:bg-blue-50 
                           rounded-lg transition-colors font-medium"
            title="Refresh data"
          >
            <FiRefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredLeagues.map((league) => (
          <LeagueCard
            key={league.idLeague}
            league={league}
            onClick={onLeagueClick}
          />
        ))}
      </div>
    </MainContentLayout>
  );
};

export default LeaguesContent;
