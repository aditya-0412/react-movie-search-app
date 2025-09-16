import React from "react";

const Loader = React.memo(() => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative mb-6">
        {/* Outer ring */}
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin"></div>
        {/* Inner ring */}
        <div
          className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0"
          style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
        ></div>
        {/* Center dot */}
        <div className="w-2 h-2 bg-blue-600 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>
      <div className="text-center">
        <h3 className="text-xl font-bold text-gray-800 mb-2">Loading Movies</h3>
        <p className="text-gray-600 animate-pulse">
          Fetching the best entertainment for you...
        </p>
      </div>
    </div>
  );
});

Loader.displayName = "Loader";
export default Loader;
