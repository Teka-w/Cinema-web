import { TicketView } from "../_components/TicketView";

const TicketPage = async ({ params }: PageProps<"/ticket/[ticketId]">) => {
  const { ticketId } = await params;

  return <TicketView ticketId={ticketId} />;
};

export default TicketPage;