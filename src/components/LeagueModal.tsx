import { FiX, FiImage, FiCalendar } from "react-icons/fi";
import { useSeasonBadge } from "../hooks/useSeasonBadge";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";
import type { League, SeasonsResponse } from "../types/league";

interface LeagueModalProps {
  league: League | null;
  onClose: () => void;
}

interface SeasonBadgeSectionProps {
  league: League;
  data: SeasonsResponse | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

const SeasonBadgeSection = ({
  league,
  data,
  isLoading,
  error,
  refetch,
}: SeasonBadgeSectionProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-56 bg-gray-50 rounded-xl">
        <LoadingSpinner message="Loading badge..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-56 bg-red-50 rounded-xl">
        <ErrorMessage message="Failed to load badge" onRetry={refetch} />
      </div>
    );
  }

  const season = data?.seasons?.[0];
  const badgeUrl = season?.strBadge ?? null;

  return (
    <>
      {badgeUrl ? (
        <div className="bg-gray-50 rounded-xl p-4 flex items-center justify-center min-h-56 min-w-full">
          <img
            src={badgeUrl}
            alt={`${league.strLeague} Season Badge`}
            className="max-h-48 object-contain"
          />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-56 bg-gray-50 rounded-xl">
          <FiImage className="h-12 w-12 text-gray-300 mb-2" />
          <p className="text-gray-400 text-sm">No badge available</p>
        </div>
      )}
      {season?.strSeason && (
        <p className="text-center text-sm text-gray-500 mt-2">
          Season: {season.strSeason}
        </p>
      )}
    </>
  );
};

const LeagueModal = ({ league, onClose }: LeagueModalProps) => {
  const { data, isLoading, error, refetch } = useSeasonBadge(
    league?.idLeague ?? null,
  );

  if (!league) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 z-10"
          aria-label="Close modal"
        >
          <FiX className="h-5 w-5 text-gray-500" />
        </button>

        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 pr-8">
            {league.strLeague}
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {league.strSport}
            </span>
            {league.strLeagueAlternate && (
              <span className="ml-2 text-gray-400">
                ({league.strLeagueAlternate})
              </span>
            )}
          </p>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <FiCalendar className="h-4 w-4" />
              Season Badge
            </h3>
            <SeasonBadgeSection
              league={league}
              data={data}
              isLoading={isLoading}
              error={error}
              refetch={refetch}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeagueModal;
