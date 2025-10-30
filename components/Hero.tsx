
import React from 'react';

interface HeroProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const Hero: React.FC<HeroProps> = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative h-96 rounded-lg overflow-hidden flex items-center justify-center text-center p-4 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/hero/1200/400')" }}>
      <div className="absolute inset-0 bg-black opacity-60"></div>
      <div className="relative z-10 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Book Your Movie Tickets Instantly 🍿
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Find movies, check showtimes, and book your seats with ease.
        </p>
        <div className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search for a movie or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 rounded-full bg-slate-800 bg-opacity-75 text-white placeholder-gray-400 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
