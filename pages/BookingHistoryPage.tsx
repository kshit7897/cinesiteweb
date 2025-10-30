import React, { useState, useEffect } from 'react';
import type { Booking } from '../types';

const BookingHistoryPage: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]') as Booking[];
    // Sort by most recent first
    storedBookings.sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime());
    setBookings(storedBookings);
  }, []);

  const handleCancelBooking = (bookingId: string) => {
    // Get the current list of bookings directly from the source of truth
    const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]') as Booking[];
    
    // Filter out the booking to be cancelled
    const updatedBookings = storedBookings.filter(booking => booking.bookingId !== bookingId);
    
    // Save the updated list back to localStorage
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    
    // Update the component's state to reflect the change on the UI, maintaining sort order
    updatedBookings.sort((a, b) => new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime());
    setBookings(updatedBookings);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 border-l-4 border-red-500 pl-4">My Bookings</h1>
      {bookings.length > 0 ? (
        <div className="space-y-6">
          {bookings.map(booking => (
            <div key={booking.bookingId} className="bg-slate-800 rounded-lg p-6 shadow-md flex flex-col md:flex-row gap-6">
              <img src={booking.posterUrl} alt={booking.movieTitle} className="w-full md:w-32 h-48 rounded-md object-cover" />
              <div className="flex-grow">
                <h2 className="text-2xl font-semibold">{booking.movieTitle}</h2>
                <p className="text-gray-400">{booking.theatreName}</p>
                <p className="text-gray-400">{booking.showtime}</p>
                <div className="my-3 text-sm">
                  <span className="font-semibold text-gray-300">Seats:</span> {booking.seats.join(', ')}
                </div>
                 <div className="text-sm">
                  <span className="font-semibold text-gray-300">Booking ID:</span> <span className="font-mono">{booking.bookingId}</span>
                </div>
              </div>
              <div className="flex flex-col justify-between items-start md:items-end">
                <div className="text-lg font-bold text-red-500">₹{booking.totalPrice}</div>
                <button
                  onClick={() => handleCancelBooking(booking.bookingId)}
                  className="mt-4 md:mt-0 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Cancel Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-800 rounded-lg">
          <h2 className="text-2xl font-semibold">No Bookings Found</h2>
          <p className="text-gray-400 mt-2">You haven't booked any tickets yet.</p>
        </div>
      )}
    </div>
  );
};

export default BookingHistoryPage;