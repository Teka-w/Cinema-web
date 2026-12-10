"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, type BookingValues } from "@/schema/register.schema";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { format } from "date-fns";
import { MovieBookingForm } from "./MovieBookingForm";
import { useRouter } from "next/navigation";
import { saveBooking } from "@/lib/booking-storage";

type MovieBookingProps = {
  movie: ScreeningMovie;
  date: Date;
  seatItems: { seat: string; price: number }[];
  total: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const MovieBooking = ({ open, onOpenChange, movie, date, seatItems, total }: MovieBookingProps) => {
  const router = useRouter();
  const form = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { name: "", phoneNumber: "" },
  });
  const onSubmit = (values: BookingValues) => {
    const id = crypto.randomUUID();

    saveBooking({
      id,
      name: values.name,
      phoneNumber: values.phoneNumber,
      title: movie.title,
      hall: movie.hall,
      poster_path: movie.poster_path,
      date: format(date, "EEEE, MMMM, d, yyyy"),
      time: movie.time,
      seatItems,
      total,
    });
    console.log(saveBooking);
    
    onOpenChange(false);
    router.push(`/ticket/${id}`);
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-9/10 overflow-y-auto sm:max-w-lg">
        <DialogHeader className="flex flex-col gap-2">
          <DialogTitle className="font-bold text-2xl">You’re almost there.</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">Add your details to reserve these seats. No payment is collected in this learning app.</DialogDescription>
        </DialogHeader>
        <div className="rounded-xl border bg-[#F5F5F5] dark:bg-[#262626] p-4">
          <p className="font-semibold">{movie.title}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {format(date, "EEE, MMM d, yyyy")} · {movie.time} · Seats {seatItems.map((item) => item.seat).join(", ")}
          </p>
          <div className="mt-4 flex justify-between border-t pt-3 text-sm">
            <span>{seatItems.length} tickets</span>
            <strong>₮ {total.toLocaleString()}</strong>
          </div>
        </div>
        <MovieBookingForm total={total} form={form} onSubmit={onSubmit} />
      </DialogContent>
    </Dialog>
  );
};
