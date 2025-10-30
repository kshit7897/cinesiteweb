
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ConfirmationModalProps {
  bookingId: string;
  onClose: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ bookingId, onClose }) => {
  const navigate = useNavigate();

  const handleViewBookings = () => {
    onClose();
    navigate('/bookings');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-lg p-8 shadow-xl text-center max-w-sm w-full transform transition-all animate-fade-in-up">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
        <p className="text-gray-400 mb-4">Your tickets have been successfully booked.</p>
        <div className="bg-slate-700 p-3 rounded-lg my-4">
          <p className="text-sm text-gray-300">Booking ID</p>
          <p className="text-lg font-mono font-bold tracking-wider">{bookingId}</p>
        </div>
        <div className="flex justify-center space-x-4 mt-6">
          <button
            onClick={handleViewBookings}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
          >
            View Bookings
          </button>
          <button
            onClick={() => navigate('/')}
            className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-300"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
