import { FiChevronDown, FiFilter } from "react-icons/fi";

interface SportFilterProps {
  sports: string[];
  selectedSport: string;
  onChange: (sport: string) => void;
}

const SportFilter = ({ sports, selectedSport, onChange }: SportFilterProps) => {
  return (
    <div className="relative w-full sm:w-52">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <FiFilter className="h-4 w-4 text-gray-400" />
      </div>
      <select
        value={selectedSport}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-9 pr-10 py-3 border border-gray-300 rounded-xl 
                   focus:ring-2 focus:ring-blue-500 focus:border-transparent
                   bg-white shadow-sm transition-all duration-200
                   appearance-none cursor-pointer text-gray-700 min-w-48"
      >
        <option value="">All Sports</option>
        {sports.map((sport) => (
          <option key={sport} value={sport}>
            {sport}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
        <FiChevronDown className="h-5 w-5 text-gray-400" />
      </div>
    </div>
  );
};

export default SportFilter;
