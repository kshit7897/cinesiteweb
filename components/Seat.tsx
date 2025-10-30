
import React from 'react';

interface SeatProps {
  id: string;
  isBooked?: boolean;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const Seat: React.FC<SeatProps> = ({ id, isBooked = false, isSelected, onSelect }) => {
  const getSeatClasses = () => {
    if (isBooked) {
      return 'bg-gray-600 cursor-not-allowed';
    }
    if (isSelected) {
      return 'bg-red-600 text-white';
    }
    return 'bg-slate-700 hover:bg-slate-600 cursor-pointer';
  };

  return (
    <div
      onClick={() => !isBooked && onSelect(id)}
      className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-md text-sm font-semibold transition-colors duration-200 ${getSeatClasses()}`}
    >
      {id.substring(1)}
    </div>
  );
};

export default Seat;
