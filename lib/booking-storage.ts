export type Booking = {
  id: string;
  movieId: number; 
  name: string;
  phoneNumber: string;
  title: string;
  hall: string;
  poster_path: string | null;
  date: string;
  time: string;
  seatItems: { seat: string; price: number }[];
  total: number;
};