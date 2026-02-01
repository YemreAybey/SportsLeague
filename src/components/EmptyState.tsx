import { FiFrown, FiX } from 'react-icons/fi';

interface EmptyStateProps {
  hasActiveFilters?: boolean;
  onClearFilters?: () => void;
}

const EmptyState = ({ hasActiveFilters = false, onClearFilters }: EmptyStateProps) => {
  return (
    <div className="text-center py-20">
      <div className="inline-flex items-center justify-center w-16 h-16 
                     bg-gray-100 rounded-full mb-4">
        <FiFrown className="h-8 w-8 text-gray-400" />
      </div>
      <p className="text-gray-500 text-lg">No leagues found matching your criteria</p>
      <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter</p>
      {hasActiveFilters && onClearFilters && (
        <button
          onClick={onClearFilters}
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 
                     bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                     transition-colors font-medium text-sm"
        >
          <FiX className="h-4 w-4" />
          Clear all filters
        </button>
      )}
    </div>
  );
};

export default EmptyState;
