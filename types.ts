
export interface Movie {
  id: number;
  title: string;
  posterUrl: string;
  genre: string;
  rating: number;
  duration: string;
  description: string;
  isUpcoming: boolean;
}

export interface Theatre {
  id: number;
  name: string;
  location: string;
  showtimes: string[];
}

export interface Booking {
  bookingId: string;
  movieTitle: string;
  theatreName: string;
  showtime: string;
  seats: string[];
  totalPrice: number;
  bookingDate: string;
  posterUrl: string;
}
