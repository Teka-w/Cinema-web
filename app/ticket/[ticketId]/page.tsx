import { notFound } from "next/navigation";
import { getBooking, getCheckIn } from "@/lib/booking";
import { TicketView } from "../_components/TicketView";
import { StaffCheckIn } from "../_components/StaffCheckIn";

const TicketPage = async ({ params, searchParams }: PageProps<"/ticket/[ticketId]">) => {
  const { ticketId } = await params;
  const { qr } = await searchParams;
  const [booking, checkIn] = await Promise.all([getBooking(ticketId), getCheckIn(ticketId)]);

  if (!booking) notFound();

  const staffView = qr === "1";

  return (
    <>
      <TicketView booking={booking} title={staffView ? "Ticket check-in" : "Booking confirmed"} />
      {staffView && <StaffCheckIn ticketId={ticketId} checkedIn={checkIn !== null} />}
    </>
  );
};

export default TicketPage;