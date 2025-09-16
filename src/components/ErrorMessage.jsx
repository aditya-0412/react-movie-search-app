import React from "react";

const ErrorMessage = React.memo(({ message }) => {
  return (
    <div className="flex items-center justify-center p-8 mx-4">
      <div className="bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl p-6 shadow-lg max-w-md">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <svg
              className="w-6 h-6 text-red-500"
              fill="currentColor"
              viewBox="0 0 20 20"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-4">
            <p className="text-red-800 font-semibold text-lg">
              Oops! Something went wrong
            </p>
            <p className="text-red-600 text-sm mt-1">{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
});

ErrorMessage.displayName = "ErrorMessage";
export default ErrorMessage;
