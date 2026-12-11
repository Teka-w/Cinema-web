export const showingPrefix = (movieId: number, date: string, time: string) =>
  `seats/${movieId}/${date}/${time.replace(":", "")}/`;

export const seatPath = (movieId: number, date: string, time: string, seat: string) =>
  `${showingPrefix(movieId, date, time)}${seat}.json`;

export const isValidShowing = (date: string, time: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(date) && /^\d{2}:\d{2}$/.test(time);

export const isValidSeat = (seat: string) => /^[A-Z]\d{1,2}$/.test(seat);