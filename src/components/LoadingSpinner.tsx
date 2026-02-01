import { FiLoader } from "react-icons/fi";

interface LoadingSpinnerProps {
  /** Optional message shown below the spinner. Default: "Loading leagues..." */
  message?: string;
}

const LoadingSpinner = ({
  message = "Loading leagues...",
}: LoadingSpinnerProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="h-16 w-16 rounded-full border-4 border-gray-200" />
        <div
          className="absolute top-0 left-0 h-16 w-16 rounded-full border-4 
                       border-blue-600 border-t-transparent animate-spin"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <FiLoader className="h-6 w-6 text-blue-600 animate-pulse" />
        </div>
      </div>
      <p className="mt-4 text-gray-600 font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
