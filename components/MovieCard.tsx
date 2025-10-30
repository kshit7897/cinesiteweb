
import React from 'react';
import { Link } from 'react-router-dom';
import type { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <svg className={`w-5 h-5 ${filled ? 'text-yellow-400' : 'text-gray-500'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.959a1 1 0 00.95.69h4.168c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.959c.3.921-.755 1.688-1.539 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.959a1 1 0 00-.364-1.118L2.053 9.386c-.783-.57-.38-1.81.588-1.81h4.168a1 1 0 00.95-.69L9.049 2.927z" />
    </svg>
);


const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const renderStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(<StarIcon key={i} filled={i <= Math.round(movie.rating)} />);
    }
    return stars;
  };

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
      <Link to={`/movie/${movie.id}`} className="block">
        <img src={movie.posterUrl} alt={movie.title} className="w-full h-96 object-cover" />
      </Link>
      <div className="p-4">
        <h3 className="text-xl font-bold text-white truncate">{movie.title}</h3>
        <p className="text-gray-400 text-sm mt-1">{movie.genre}</p>
        <div className="flex items-center my-2">
          {renderStars()}
          <span className="text-gray-300 ml-2">{movie.rating.toFixed(1)}</span>
        </div>
        <Link 
          to={movie.isUpcoming ? '#' : `/movie/${movie.id}`}
          className={`w-full text-center block mt-4 px-4 py-2 rounded-lg font-semibold transition-colors ${
            movie.isUpcoming 
            ? 'bg-gray-500 cursor-not-allowed'
            : 'bg-red-600 hover:bg-red-700 text-white'
          }`}
        >
          {movie.isUpcoming ? 'Coming Soon' : 'Book Now'}
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
