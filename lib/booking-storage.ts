export type Booking = {
  id: string;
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

const keyOf = (id: string) => `booking:${id}`;

export const saveBooking = (booking: Booking) => {
  try {
    localStorage.setItem(keyOf(booking.id), JSON.stringify(booking));
  } catch {}
};

export const loadBooking = (id: string): Booking | null => {
  try {
    const raw = localStorage.getItem(keyOf(id));
    return raw ? (JSON.parse(raw) as Booking) : null;
  } catch {
    return null;
  }
};
