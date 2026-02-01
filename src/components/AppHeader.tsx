import { FiGlobe } from "react-icons/fi";
import SearchBar from "./SearchBar";
import SportFilter from "./SportFilter";

interface AppHeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  sports: string[];
  selectedSport: string;
  onSportChange: (sport: string) => void;
}

const AppHeader = ({
  searchValue,
  onSearchChange,
  sports,
  selectedSport,
  onSportChange,
}: AppHeaderProps) => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl">
              <FiGlobe className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Sports Leagues
              </h1>
              <p className="text-sm text-gray-500">
                Discover leagues from around the world
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <SearchBar value={searchValue} onChange={onSearchChange} />
            <SportFilter
              sports={sports}
              selectedSport={selectedSport}
              onChange={onSportChange}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
