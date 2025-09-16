import React from "react";
import MovieCard from "../../components/MovieCard";

const SearchResults = React.memo(({ movies }) => {
  if (!movies || movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="text-center max-w-md">
          {/* No results illustration */}
          <div className="mb-8 relative">
            <svg
              className="w-32 h-32 text-gray-300 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
            {/* Film strip decoration */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-2 bg-gray-200 rounded opacity-50"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {Array.from({ length: 8 }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-6 bg-gray-300 rounded-sm"
                  style={{ left: `${i * 5 - 17.5}px`, top: "-12px" }}
                ></div>
              ))}
            </div>
          </div>

          <h3 className="text-2xl font-bold text-gray-700 mb-4">
            No Movies Found
          </h3>
          <p className="text-gray-500 leading-relaxed mb-6">
            We couldn't find any movies matching your search. Try different
            keywords or check your spelling.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-blue-700 text-sm font-medium">
              💡 <strong>Search Tips:</strong> Try movie titles, actor names, or
              genres like "action", "comedy", "drama"
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 pb-12">
      {/* Results Header */}
      <div className="mb-8 text-center">
        <div className="inline-flex items-center bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl px-6 py-3 shadow-lg">
          <svg
            className="w-5 h-5 text-green-600 mr-2"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-gray-700 font-semibold">
            Found{" "}
            <span className="text-blue-600 font-bold">{movies.length}</span>{" "}
            result{movies.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Movie Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 md:gap-8">
        {movies.map((movie, index) => (
          <div
            key={movie.imdbID}
            className="transform transition-all duration-300"
            style={{
              animationDelay: `${index * 100}ms`,
              animation: "fadeInUp 0.6s ease-out forwards",
              opacity: 0,
            }}
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>

      {/* Bottom decoration */}
      <div className="flex justify-center mt-12">
        <div className="flex space-x-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
          <div
            className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.1s" }}
          ></div>
          <div
            className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></div>
        </div>
      </div>
    </div>
  );
});

SearchResults.displayName = "SearchResults";
export default SearchResults;
