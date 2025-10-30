import React, { useState, useEffect, useMemo } from 'react';
import MovieCard from '../components/MovieCard';
import Hero from '../components/Hero';
import type { Movie } from '../types';

enum MovieCategory {
  NowShowing = 'nowShowing',
  Upcoming = 'upcoming',
}

const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<MovieCategory>(MovieCategory.NowShowing);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await fetch('./data/movies.json');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setMovies(data);
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => 
      movie.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      movie.isUpcoming === (activeTab === MovieCategory.Upcoming)
    );
  }, [searchTerm, activeTab, movies]);

  return (
    <div className="space-y-12">
      <Hero searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <div>
        <div className="flex justify-center border-b border-slate-700 mb-8">
          <button
            onClick={() => setActiveTab(MovieCategory.NowShowing)}
            className={`px-6 py-3 text-lg font-semibold transition-colors ${
              activeTab === MovieCategory.NowShowing 
              ? 'text-red-500 border-b-2 border-red-500' 
              : 'text-gray-400 hover:text-white'
            }`}
          >
            Now Showing
          </button>
          <button
            onClick={() => setActiveTab(MovieCategory.Upcoming)}
            className={`px-6 py-3 text-lg font-semibold transition-colors ${
              activeTab === MovieCategory.Upcoming
              ? 'text-red-500 border-b-2 border-red-500' 
              : 'text-gray-400 hover:text-white'
            }`}
          >
            Coming Soon
          </button>
        </div>
        
        {loading ? (
          <div className="text-center py-16 text-gray-400">Loading movies...</div>
        ) : filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 py-16">
            <h2 className="text-2xl">No movies found.</h2>
            <p>Try adjusting your search or check the other category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;