import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Movie, Theatre } from '../types';

const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [theatres, setTheatres] = useState<Theatre[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [moviesResponse, theatresResponse] = await Promise.all([
          fetch('./data/movies.json'),
          fetch('./data/theatres.json')
        ]);
        const moviesData: Movie[] = await moviesResponse.json();
        const theatresData: Theatre[] = await theatresResponse.json();
        
        const currentMovie = moviesData.find(m => m.id === parseInt(id || ''));
        setMovie(currentMovie || null);
        setTheatres(theatresData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
        fetchData();
    } else {
        setLoading(false);
    }
  }, [id]);

  if (loading) {
    return <div className="text-center py-20">Loading movie details...</div>;
  }
  
  if (!movie) {
    return <div className="text-center py-20">Movie not found.</div>;
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-full md:w-1/3 flex-shrink-0">
          <img src={movie.posterUrl} alt={movie.title} className="rounded-lg shadow-lg w-full" />
        </div>
        <div className="w-full md:w-2/3">
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <div className="flex items-center space-x-4 text-gray-400 mb-4">
            <span>{movie.duration}</span>
            <span>&bull;</span>
            <span>{movie.genre}</span>
            <span>&bull;</span>
            <span className="flex items-center">
              <svg className="w-5 h-5 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.959a1 1 0 00.95.69h4.168c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.959c.3.921-.755 1.688-1.539 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.959a1 1 0 00-.364-1.118L2.053 9.386c-.783-.57-.38-1.81.588-1.81h4.168a1 1 0 00.95-.69L9.049 2.927z" />
              </svg>
              {movie.rating}
            </span>
          </div>
          <p className="text-gray-300 leading-relaxed">{movie.description}</p>
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-6 border-l-4 border-red-500 pl-4">Available Cinemas</h2>
        <div className="space-y-6">
          {theatres.map((theatre: Theatre) => (
            <div key={theatre.id} className="bg-slate-800 p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold">{theatre.name}</h3>
              <p className="text-gray-400 mb-4">{theatre.location}</p>
              <div className="flex flex-wrap gap-3">
                {theatre.showtimes.map(time => (
                  <Link
                    key={time}
                    to={`/book/${movie.id}/${theatre.id}/${encodeURIComponent(time)}`}
                    className="bg-slate-700 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors duration-200"
                  >
                    {time}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;