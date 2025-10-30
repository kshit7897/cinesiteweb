
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-gray-400 py-6">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {new Date().getFullYear()} CineSeat. All Rights Reserved.</p>
        <p>Built with React & Tailwind CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;
