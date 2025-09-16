import React from "react";
import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { getMovieDetails } from "../api/omdb";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import MovieDetails from "../features/details/MovieDetails";

const DetailsPage = React.memo(() => {
  const { id } = useParams();
  const {
    data: movie,
    loading,
    error,
  } = useFetch(() => getMovieDetails(id), [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="min-h-screen">
      {/* Floating Back Button */}
      <div className="fixed top-6 left-6 z-50">
        <Link
          to="/"
          className="group inline-flex items-center bg-white/90 backdrop-blur-sm hover:bg-white text-gray-700 hover:text-blue-600 font-semibold py-3 px-5 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-300"
        >
          <svg
            className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform duration-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Search
        </Link>
      </div>

      <MovieDetails movie={movie} />
    </div>
  );
});

DetailsPage.displayName = "DetailsPage";
export default DetailsPage;
