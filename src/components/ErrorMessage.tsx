import { FiAlertTriangle, FiRefreshCw } from 'react-icons/fi';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

const ErrorMessage = ({ message, onRetry }: ErrorMessageProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="bg-red-100 rounded-full p-4 mb-4">
        <FiAlertTriangle className="h-8 w-8 text-red-600" />
      </div>
      <p className="text-red-600 font-medium mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white 
                     rounded-lg hover:bg-red-700 transition-colors duration-200"
        >
          <FiRefreshCw className="h-4 w-4" />
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
