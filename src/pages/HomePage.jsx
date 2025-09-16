import React, { useState, useCallback } from "react";
import { searchMovies } from "../api/omdb";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import SearchBar from "../features/search/SearchBar";
import SearchResults from "../features/search/SearchResults";

const HomePage = React.memo(() => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback(async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const data = await searchMovies(query.trim());
      setMovies(data || []);
    } catch (err) {
      setError(
        "Failed to fetch movies. Please check your connection and try again.",
        err
      );
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, [query]);

  const WelcomeSection = () => (
    <div className="text-center py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="group bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-blue-200 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-8 h-8 text-white"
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
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Smart Search
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Find any movie, TV series, or episode with our intelligent search
              powered by OMDB
            </p>
          </div>

          <div className="group bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-purple-200 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Rich Details
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Get comprehensive information including cast, crew, ratings, and
              plot summaries
            </p>
          </div>

          <div className="group bg-white/70 backdrop-blur-sm p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 hover:border-green-200 transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Discover</h3>
            <p className="text-gray-600 leading-relaxed">
              Explore new favorites and rediscover classics with our beautiful
              interface
            </p>
          </div>
        </div>

        {/* Popular Searches Suggestions */}
        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 border border-white/50">
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            Popular Searches
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "The Dark Knight",
              "Inception",
              "Avengers",
              "Star Wars",
              "Titanic",
              "The Matrix",
              "Pulp Fiction",
              "The Godfather",
              "Breaking Bad",
              "Game of Thrones",
            ].map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setQuery(suggestion);
                  setTimeout(() => handleSearch(), 100);
                }}
                className="bg-gradient-to-r from-gray-100 to-gray-200 hover:from-blue-100 hover:to-blue-200 text-gray-700 hover:text-blue-700 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:shadow-md"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10">
        {/* Hero Header */}
        <div className="text-center pt-16 pb-8 px-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl mb-8 shadow-2xl">
            <svg
              className="w-10 h-10 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zM5 9H4v2h1V9zm0 4H4v2h1v-2zM7 3H5v2h2V3zm8 0h-2v2h2V3z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              CineSearch
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 font-medium max-w-3xl mx-auto mb-4 leading-relaxed">
            Your gateway to the world of cinema
          </p>

          <p className="text-gray-600 max-w-2xl mx-auto mb-12 text-lg">
            Search through millions of movies, TV shows, and episodes. Get
            detailed information, ratings, cast details, and more.
          </p>

          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
          />
        </div>

        {/* Content Area */}
        <main className="container mx-auto">
          {loading && <Loader />}

          {error && <ErrorMessage message={error} />}

          {!loading && !error && (
            <>
              {hasSearched ? (
                <SearchResults movies={movies} />
              ) : (
                <WelcomeSection />
              )}
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center py-12 px-4 mt-16">
          <div className="text-gray-500 text-sm">
            <p className="mb-2">
              Powered by OMDB API • Built with React & Tailwind CSS
            </p>
            <div className="flex justify-center space-x-4 text-xs">
              <span>© 2024 CineSearch</span>
              <span>•</span>
              <span>Movie Database</span>
              <span>•</span>
              <span>Entertainment Hub</span>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
});

HomePage.displayName = "HomePage";
export default HomePage;
