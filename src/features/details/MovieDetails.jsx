import React, { useState } from "react";

const MoviePoster = React.memo(({ src, alt, title }) => {
  const [imageError, setImageError] = useState(false);

  const FallbackPoster = () => (
    <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-black flex flex-col items-center justify-center relative overflow-hidden rounded-2xl">
      {/* Cinematic elements */}
      <div className="absolute inset-0 opacity-20">
        {/* Film reel pattern */}
        <div className="absolute top-4 left-4 w-8 h-8 border-4 border-white rounded-full"></div>
        <div className="absolute top-4 right-4 w-8 h-8 border-4 border-white rounded-full"></div>
        <div className="absolute bottom-4 left-4 w-8 h-8 border-4 border-white rounded-full"></div>
        <div className="absolute bottom-4 right-4 w-8 h-8 border-4 border-white rounded-full"></div>
      </div>

      <div className="relative z-10 text-center p-8">
        <svg
          className="w-24 h-24 text-gray-400 mb-6 mx-auto"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zM5 9H4v2h1V9zm0 4H4v2h1v-2zM7 3H5v2h2V3zm8 0h-2v2h2V3z"
            clipRule="evenodd"
          />
        </svg>
        <h3 className="text-white text-xl font-bold mb-2 leading-tight">
          {title}
        </h3>
        <p className="text-gray-400 text-sm">Movie Poster</p>
      </div>
    </div>
  );

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl">
      {!imageError && src && src !== "N/A" ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
          loading="lazy"
        />
      ) : (
        <FallbackPoster />
      )}
    </div>
  );
});

MoviePoster.displayName = "MoviePoster";

const MovieDetails = React.memo(({ movie }) => {
  if (!movie) return null;

  const getRatingColor = (rating) => {
    const numRating = parseFloat(rating);
    if (numRating >= 8) return "text-green-700 bg-green-100 border-green-300";
    if (numRating >= 6)
      return "text-yellow-700 bg-yellow-100 border-yellow-300";
    return "text-red-700 bg-red-100 border-red-300";
  };

  const InfoCard = ({ title, content, icon }) => (
    <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 p-2 bg-blue-100 rounded-lg">{icon}</div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-2">
            {title}
          </h4>
          <p className="text-gray-700 leading-relaxed">{content}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        {/* Main Content Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 p-1">
            <div className="bg-white rounded-3xl overflow-hidden">
              <div className="flex flex-col xl:flex-row">
                {/* Poster Section */}
                <div className="xl:w-2/5 relative">
                  <div className="aspect-[2/3] xl:h-[600px] m-6 xl:m-8">
                    <MoviePoster
                      src={movie.Poster}
                      alt={movie.Title}
                      title={movie.Title}
                    />
                  </div>
                </div>

                {/* Details Section */}
                <div className="xl:w-3/5 p-6 xl:p-10">
                  {/* Title and Rating */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div>
                      <h1 className="text-3xl xl:text-5xl font-bold text-gray-900 leading-tight mb-2">
                        {movie.Title}
                      </h1>
                      {movie.Type && (
                        <span className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide">
                          {movie.Type}
                        </span>
                      )}
                    </div>
                    {movie.imdbRating !== "N/A" && (
                      <div
                        className={`px-4 py-3 rounded-2xl border-2 font-bold text-lg ${getRatingColor(
                          movie.imdbRating
                        )}`}
                      >
                        ⭐ {movie.imdbRating}/10
                      </div>
                    )}
                  </div>

                  {/* Meta Information */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                    {movie.Year !== "N/A" && (
                      <div className="text-center p-4 bg-gray-50 rounded-xl">
                        <svg
                          className="w-6 h-6 mx-auto mb-2 text-blue-600"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <p className="font-bold text-gray-900">{movie.Year}</p>
                        <p className="text-xs text-gray-500 uppercase">Year</p>
                      </div>
                    )}
                    {movie.Runtime !== "N/A" && (
                      <div className="text-center p-4 bg-gray-50 rounded-xl">
                        <svg
                          className="w-6 h-6 mx-auto mb-2 text-blue-600"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <p className="font-bold text-gray-900">
                          {movie.Runtime}
                        </p>
                        <p className="text-xs text-gray-500 uppercase">
                          Duration
                        </p>
                      </div>
                    )}
                    {movie.Rated !== "N/A" && (
                      <div className="text-center p-4 bg-gray-50 rounded-xl">
                        <svg
                          className="w-6 h-6 mx-auto mb-2 text-blue-600"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <p className="font-bold text-gray-900">{movie.Rated}</p>
                        <p className="text-xs text-gray-500 uppercase">Rated</p>
                      </div>
                    )}
                    {movie.Language !== "N/A" && (
                      <div className="text-center p-4 bg-gray-50 rounded-xl">
                        <svg
                          className="w-6 h-6 mx-auto mb-2 text-blue-600"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <p className="font-bold text-gray-900 text-xs">
                          {movie.Language.split(",")[0]}
                        </p>
                        <p className="text-xs text-gray-500 uppercase">
                          Language
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Genre Tags */}
                  {movie.Genre !== "N/A" && (
                    <div className="mb-8">
                      <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-3">
                        Genres
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {movie.Genre.split(", ").map((genre, index) => (
                          <span
                            key={index}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:from-blue-700 hover:to-purple-700 transition-colors duration-200"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Plot */}
                  {movie.Plot !== "N/A" && (
                    <div className="mb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Synopsis
                      </h3>
                      <p className="text-gray-700 leading-relaxed text-lg bg-gray-50 p-6 rounded-xl border border-gray-200">
                        {movie.Plot}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Cast & Crew Section */}
          <div className="p-6 xl:p-10 bg-gray-50">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Cast & Crew
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {movie.Director !== "N/A" && (
                <InfoCard
                  title="Director"
                  content={movie.Director}
                  icon={
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zM5 9H4v2h1V9zm0 4H4v2h1v-2zM7 3H5v2h2V3zm8 0h-2v2h2V3z"
                        clipRule="evenodd"
                      />
                    </svg>
                  }
                />
              )}
              {movie.Writer !== "N/A" && (
                <InfoCard
                  title="Writer"
                  content={movie.Writer}
                  icon={
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                  }
                />
              )}
              {movie.Actors !== "N/A" && (
                <InfoCard
                  title="Cast"
                  content={movie.Actors}
                  icon={
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                        clipRule="evenodd"
                      />
                    </svg>
                  }
                />
              )}
            </div>

            {/* Additional Information */}
            {(movie.Country !== "N/A" ||
              movie.Awards !== "N/A" ||
              movie.BoxOffice !== "N/A") && (
              <div className="mt-10 pt-8 border-t border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                  Additional Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {movie.Country !== "N/A" && (
                    <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                      <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-2">
                        Country
                      </h4>
                      <p className="text-gray-700">{movie.Country}</p>
                    </div>
                  )}
                  {movie.Awards !== "N/A" && (
                    <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                      <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-2">
                        Awards
                      </h4>
                      <p className="text-gray-700">{movie.Awards}</p>
                    </div>
                  )}
                  {movie.BoxOffice !== "N/A" && (
                    <div className="text-center p-6 bg-white rounded-xl shadow-sm">
                      <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-2">
                        Box Office
                      </h4>
                      <p className="text-gray-700">{movie.BoxOffice}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

MovieDetails.displayName = "MovieDetails";
export default MovieDetails;
