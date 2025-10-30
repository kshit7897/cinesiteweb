import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Seat from '../components/Seat';
import { SEAT_PRICE } from '../constants';
import type { Movie, Theatre } from '../types';

const SeatSelectionPage: React.FC = () => {
  const { movieId, theatreId, time } = useParams<{ movieId: string; theatreId: string; time: string }>();
  const navigate = useNavigate();

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [theatre, setTheatre] = useState<Theatre | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
        if (!movieId || !theatreId) {
            setLoading(false);
            return;
        }
        setLoading(true);
        try {
            const [moviesResponse, theatresResponse] = await Promise.all([
                fetch('./data/movies.json'),
                fetch('./data/theatres.json')
            ]);
            const moviesData: Movie[] = await moviesResponse.json();
            const theatresData: Theatre[] = await theatresResponse.json();
            
            setMovie(moviesData.find(m => m.id === parseInt(movieId)) || null);
            setTheatre(theatresData.find(t => t.id === parseInt(theatreId)) || null);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            setMovie(null);
            setTheatre(null);
        } finally {
            setLoading(false);
        }
    };
    fetchData();
  }, [movieId, theatreId]);
  
  const bookedSeats = useMemo(() => {
     // In a real app, this would come from a database.
     // For now, let's randomly mark some seats as booked.
     const randomBooked = new Set<string>();
     const rows = ['A', 'B', 'C', 'D', 'E', 'F'];
     const seatsPerRow = 10;
     for(let i = 0; i < 10; i++) {
        const row = rows[Math.floor(Math.random() * rows.length)];
        const seat = Math.floor(Math.random() * seatsPerRow) + 1;
        randomBooked.add(`${row}${seat}`);
     }
     return randomBooked;
  }, []);

  const handleSeatSelect = (seatId: string) => {
    setSelectedSeats(prev =>
      prev.includes(seatId)
        ? prev.filter(s => s !== seatId)
        : [...prev, seatId]
    );
  };
  
  const totalPrice = selectedSeats.length * SEAT_PRICE;

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat.');
      return;
    }
    navigate('/payment', {
      state: {
        movieId,
        theatreId,
        time: decodeURIComponent(time || ''),
        seats: selectedSeats,
        totalPrice,
        posterUrl: movie?.posterUrl
      }
    });
  };

  const seatLayout = {
    rows: ['A', 'B', 'C', 'D', 'E', 'F'],
    seatsPerRow: 10,
  };

  if (loading) {
    return <div className="text-center py-20">Loading seat map...</div>;
  }

  if (!movie || !theatre) {
    return <div className="text-center py-20">Movie or Theatre details could not be loaded.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-slate-800 p-6 rounded-lg shadow-lg mb-8">
        <h1 className="text-3xl font-bold">{movie?.title}</h1>
        <p className="text-gray-400">{theatre?.name} - {decodeURIComponent(time || '')}</p>
      </div>

      <div className="bg-slate-800 p-6 rounded-lg shadow-lg">
        <div className="flex flex-col items-center">
            <div className="w-full bg-gray-500 h-2 rounded-t-full mb-4 max-w-lg"></div>
            <p className="text-gray-400 mb-8">SCREEN</p>

            <div className="grid grid-cols-10 gap-2 md:gap-4 w-full max-w-lg">
                {seatLayout.rows.flatMap(row =>
                    Array.from({ length: seatLayout.seatsPerRow }, (_, i) => i + 1).map(seatNum => {
                        const seatId = `${row}${seatNum}`;
                        return (
                            <Seat
                                key={seatId}
                                id={seatId}
                                isSelected={selectedSeats.includes(seatId)}
                                isBooked={bookedSeats.has(seatId)}
                                onSelect={handleSeatSelect}
                            />
                        );
                    })
                )}
            </div>
            <div className="flex justify-center space-x-6 mt-8">
                <div className="flex items-center space-x-2"><div className="w-4 h-4 bg-slate-700 rounded-sm"></div><span>Available</span></div>
                <div className="flex items-center space-x-2"><div className="w-4 h-4 bg-red-600 rounded-sm"></div><span>Selected</span></div>
                <div className="flex items-center space-x-2"><div className="w-4 h-4 bg-gray-600 rounded-sm"></div><span>Booked</span></div>
            </div>
        </div>
      </div>
      
      {selectedSeats.length > 0 && (
         <div className="sticky bottom-0 left-0 right-0 mt-8 bg-slate-800 p-4 border-t-2 border-red-500 shadow-2xl flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold">{selectedSeats.length} Seat(s) Selected</p>
              <p className="text-2xl font-bold text-red-500">Total: ₹{totalPrice}</p>
            </div>
            <button
              onClick={handleProceed}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 text-lg"
            >
              Proceed to Payment
            </button>
        </div>
      )}
    </div>
  );
};

export default SeatSelectionPage;