import React, { useState } from "react";
import { Link } from "react-router-dom";

const MovieThumbnail = React.memo(({ src, alt, title, year, type }) => {
  const [imageError, setImageError] = useState(false);

  const FallbackThumbnail = () => (
    <div className="w-full h-64 sm:h-72 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Film strip pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-2 bg-white absolute left-2"></div>
        <div className="h-full w-2 bg-white absolute left-6"></div>
        <div className="h-full w-2 bg-white absolute right-2"></div>
        <div className="h-full w-2 bg-white absolute right-6"></div>
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="w-full h-2 bg-white absolute"
            style={{ top: `${i * 12.5 + 6.25}%` }}
          ></div>
        ))}
      </div>

      {/* Movie icon */}
      <div className="relative z-10 text-center">
        <svg
          className="w-16 h-16 text-gray-400 mb-3 mx-auto"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm3 2h6v4H7V5zm8 8v2h1v-2h-1zm-2-2H7v4h6v-4zm2 0h1V9h-1v2zM5 9H4v2h1V9zm0 4H4v2h1v-2zM7 3H5v2h2V3zm8 0h-2v2h2V3z"
            clipRule="evenodd"
          />
        </svg>
        <p className="text-gray-300 text-sm font-medium px-4 leading-tight">
          {title}
        </p>
        <p className="text-gray-400 text-xs mt-1">{year}</p>
        <div className="bg-gray-600 text-gray-300 px-2 py-1 rounded text-xs font-medium mt-2">
          {type?.toUpperCase() || "MOVIE"}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {!imageError && src && src !== "N/A" ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-64 sm:h-72 object-cover transition-transform duration-300 group-hover:scale-110"
          onError={() => setImageError(true)}
          loading="lazy"
        />
      ) : (
        <FallbackThumbnail />
      )}
    </>
  );
});

MovieThumbnail.displayName = "MovieThumbnail";

const MovieCard = React.memo(({ movie }) => {
  return (
    <Link
      to={`/movie/${movie.imdbID}`}
      className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden border border-gray-100 hover:border-blue-200"
      style={{ willChange: "transform" }}
    >
      <div className="relative overflow-hidden rounded-t-2xl">
        <MovieThumbnail
          src={movie.Poster}
          alt={movie.Title}
          title={movie.Title}
          year={movie.Year}
          type={movie.Type}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Year badge */}
        <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold border border-white/20">
          {movie.Year}
        </div>

        {/* Hover info */}
        <div className="absolute bottom-3 left-3 right-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
          <p className="text-xs font-medium mb-1">Click to view details</p>
        </div>
      </div>

      {/* Card content */}
      <div className="p-5">
        <h3 className="font-bold text-gray-900 text-base line-clamp-2 mb-3 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
          {movie.Title}
        </h3>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-2 py-1 rounded-lg text-xs font-semibold">
              {movie.Type?.toUpperCase() || "MOVIE"}
            </span>
          </div>
          <svg
            className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors duration-300 group-hover:translate-x-1 transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
});

MovieCard.displayName = "MovieCard";
export default MovieCard;
