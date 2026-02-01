import { FiChevronRight } from "react-icons/fi";
import type { League } from "../types/league";

interface LeagueCardProps {
  league: League;
  onClick: (league: League) => void;
}

const sportColors: Record<string, string> = {
  Soccer: "from-green-500 to-emerald-600",
  Basketball: "from-orange-500 to-red-600",
  Motorsport: "from-gray-700 to-gray-900",
  Baseball: "from-red-500 to-red-700",
  Football: "from-amber-600 to-amber-800",
  Hockey: "from-blue-600 to-blue-800",
  Tennis: "from-lime-500 to-green-600",
  Golf: "from-green-600 to-green-800",
  Fighting: "from-red-600 to-red-900",
  Boxing: "from-red-700 to-red-900",
  MMA: "from-red-600 to-black",
  Rugby: "from-emerald-600 to-emerald-800",
  Cricket: "from-green-700 to-green-900",
  Cycling: "from-yellow-500 to-orange-600",
  default: "from-indigo-500 to-purple-600",
};

const getGradient = (sport: string): string => {
  return sportColors[sport] || sportColors.default;
};

const LeagueCard = ({ league, onClick }: LeagueCardProps) => {
  const gradient = getGradient(league.strSport);

  return (
    <div
      onClick={() => onClick(league)}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-md 
                 hover:shadow-xl transition-all duration-300 cursor-pointer
                 transform hover:-translate-y-1"
    >
      <div className={`h-2 bg-gradient-to-r ${gradient}`} />
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3
            className="text-lg font-bold text-gray-900 group-hover:text-blue-600 
                         transition-colors duration-200 line-clamp-2 flex-1"
          >
            {league.strLeague}
          </h3>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs 
                            font-medium bg-gradient-to-r ${gradient} text-white`}
            >
              {league.strSport}
            </span>
          </div>

          {league.strLeagueAlternate && (
            <p className="text-sm text-gray-500 line-clamp-1">
              Also known as: {league.strLeagueAlternate}
            </p>
          )}
        </div>

        <div
          className="mt-4 flex items-center text-sm text-blue-600 font-medium 
                        opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <span>View Season Badge</span>
          <FiChevronRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  );
};

export default LeagueCard;
