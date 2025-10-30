import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { generateBookingId } from '../utils';
import type { Booking, Movie, Theatre } from '../types';
import ConfirmationModal from '../components/ConfirmationModal';

const PaymentPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [paymentMode, setPaymentMode] = useState('upi');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingId, setBookingId] = useState('');
  
  const [movie, setMovie] = useState<Movie | null>(null);
  const [theatre, setTheatre] = useState<Theatre | null>(null);
  const [loading, setLoading] = useState(true);

  const { movieId, theatreId, time, seats, totalPrice, posterUrl } = location.state || {};

  useEffect(() => {
    if (!movieId || !theatreId) {
      setLoading(false);
      return;
    }
    const fetchData = async () => {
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
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [movieId, theatreId]);

  if (!movieId || !seats || seats.length === 0) {
    return <Navigate to="/" />;
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Please fill in your name and email.');
      return;
    }

    const newBookingId = generateBookingId();
    const newBooking: Booking = {
      bookingId: newBookingId,
      movieTitle: movie?.title || 'Unknown Movie',
      theatreName: theatre?.name || 'Unknown Theatre',
      showtime: time,
      seats,
      totalPrice,
      bookingDate: new Date().toISOString(),
      posterUrl,
    };
    
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]') as Booking[];
    localStorage.setItem('bookings', JSON.stringify([...existingBookings, newBooking]));
    
    setBookingId(newBookingId);
    setShowConfirmation(true);
  };
  
  if (loading) {
      return <div className="text-center py-20">Loading payment details...</div>;
  }

  return (
    <>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Booking Summary */}
        <div className="bg-slate-800 p-8 rounded-lg order-2 md:order-1">
          <h2 className="text-2xl font-bold mb-6 border-b-2 border-slate-700 pb-2">Booking Summary</h2>
          <div className="flex gap-4">
            <img src={posterUrl} alt={movie?.title} className="w-24 h-36 rounded-md object-cover" />
            <div>
              <h3 className="text-xl font-semibold">{movie?.title}</h3>
              <p className="text-gray-400">{theatre?.name}</p>
              <p className="text-gray-400">{time}</p>
            </div>
          </div>
          <div className="my-6 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">Seats ({seats.length})</span>
              <span className="font-semibold">{seats.join(', ')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Ticket Price</span>
              <span className="font-semibold">₹{totalPrice}</span>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-4 flex justify-between text-xl font-bold">
            <span>Total Amount</span>
            <span className="text-red-500">₹{totalPrice}</span>
          </div>
        </div>

        {/* Payment Form */}
        <div className="order-1 md:order-2">
          <h2 className="text-3xl font-bold mb-6">Payment Details</h2>
          <form onSubmit={handlePayment} className="space-y-6 bg-slate-800 p-8 rounded-lg">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
              <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full bg-slate-700 border-transparent rounded-md py-2 px-3 focus:ring-red-500 focus:border-red-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
              <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full bg-slate-700 border-transparent rounded-md py-2 px-3 focus:ring-red-500 focus:border-red-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300">Payment Mode</label>
              <div className="mt-2 space-y-2">
                {['upi', 'card', 'wallet'].map(mode => (
                  <label key={mode} className="flex items-center p-3 bg-slate-700 rounded-md">
                    <input type="radio" name="paymentMode" value={mode} checked={paymentMode === mode} onChange={() => setPaymentMode(mode)} className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-500" />
                    <span className="ml-3 text-white capitalize">{mode}</span>
                  </label>
                ))}
              </div>
            </div>
            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg text-lg transition-colors">
              Pay Now (₹{totalPrice})
            </button>
          </form>
        </div>
      </div>
      {showConfirmation && <ConfirmationModal bookingId={bookingId} onClose={() => setShowConfirmation(false)} />}
    </>
  );
};

export default PaymentPage;