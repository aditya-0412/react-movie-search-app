import React, { useCallback } from "react";

const SearchBar = React.memo(({ query, setQuery, onSearch }) => {
  const handleKeyPress = useCallback(
    (e) => {
      if (e.key === "Enter" && query.trim()) {
        onSearch();
      }
    },
    [query, onSearch]
  );

  const handleInputChange = useCallback(
    (e) => {
      setQuery(e.target.value);
    },
    [setQuery]
  );

  return (
    <div className="flex justify-center mb-12 px-4">
      <div className="relative w-full max-w-3xl">
        <div className="relative group">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Search for movies, series, episodes..."
            className="w-full pl-14 pr-32 py-5 text-lg bg-white/80 backdrop-blur-sm border-2 border-white/50 rounded-3xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-300 shadow-xl hover:shadow-2xl placeholder-gray-500"
            autoComplete="off"
          />

          {/* Search Icon */}
          <div className="absolute left-5 top-1/2 transform -translate-y-1/2">
            <svg
              className="w-6 h-6 text-gray-400 group-focus-within:text-blue-500 transition-colors duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Search Button */}
          <button
            onClick={onSearch}
            disabled={!query.trim()}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white px-8 py-3 rounded-2xl hover:from-blue-700 hover:via-blue-800 hover:to-purple-800 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all duration-300 font-bold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl disabled:hover:shadow-lg"
          >
            Search
          </button>
        </div>

        {/* Decorative elements */}
        <div className="absolute -top-2 -left-2 w-4 h-4 bg-blue-400 rounded-full opacity-60 animate-pulse"></div>
        <div
          className="absolute -bottom-2 -right-2 w-3 h-3 bg-purple-400 rounded-full opacity-60 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>
    </div>
  );
});

SearchBar.displayName = "SearchBar";
export default SearchBar;
