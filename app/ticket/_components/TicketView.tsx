"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Film } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import type { Booking } from "@/lib/booking-storage";
import { TicketButton } from "./TicketButton";

const maskPhone = (phone: string) => "•".repeat(Math.max(phone.length - 2, 0)) + phone.slice(-2);

type TicketViewProps = { booking: Booking; title?: string };

export const TicketView = ({ booking, title = "Booking confirmed" }: TicketViewProps) => {
  const [origin, setOrigin] = useState("");
  useEffect(() => setOrigin(window.location.origin), []);

  const details = [
    ["Showtime", booking.time],
    ["Hall", booking.hall],
  ];

  return (
    <section className="mx-auto max-w-sm px-4 py-6 sm:py-8">
      <h1 className="mb-5 text-lg font-semibold tracking-tight sm:text-xl">{title}</h1>

      <div id="ticket-card" className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm">
        <div className="flex items-center justify-between gap-3 bg-primary px-4 py-2 text-sm text-primary-foreground">
          <span className="inline-flex items-center gap-2 font-semibold">
            <Film className="size-4" /> Box Office
          </span>
          <span className="font-mono text-xs uppercase tracking-wider">Admit {booking.seatItems.length}</span>
        </div>

        <div className="flex items-center gap-4 p-4">
          <div className="relative aspect-2/3 w-20 shrink-0 overflow-hidden rounded bg-muted ring-1 ring-border">
            {booking.poster_path && <img src={`https://image.tmdb.org/t/p/w500${booking.poster_path}`} alt="" className="absolute inset-0 size-full object-cover" />}
          </div>
          <div className="min-w-0">
            <h2 className="mb-2 wrap-break-word text-lg font-semibold leading-tight">{booking.title}</h2>
            <p className="text-sm text-muted-foreground">{format(new Date(booking.date), "EEEE, MMMM d, yyyy")}</p>
          </div>
        </div>

        <dl className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border px-4 py-3">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="text-lg font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
          <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">Seats</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {booking.seatItems.map(({ seat }) => (
                <span key={seat} className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-sm">
                  {seat}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-3 border-t border-dashed border-border bg-muted/50 p-4">
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Ticket holder</p>
            <p className="wrap-break-word text-base font-semibold">{booking.name}</p>
            <p className="font-mono text-sm text-muted-foreground">{maskPhone(booking.phoneNumber)}</p>
            <p className="mt-2 text-sm">
              Total <strong className="ml-2">₮ {booking.total.toLocaleString()}</strong>
            </p>
            <p className="mt-2 break-all font-mono text-xs text-muted-foreground">{booking.id}</p>
          </div>

          <figure className="flex flex-col items-center border-t border-border pt-3 text-center">
            <div className="min-h-41 bg-white p-3">{origin && <QRCodeSVG value={`${origin}/ticket/${booking.id}?qr=1`} size={140} />}</div>
            <figcaption className="mt-1 text-xs font-medium">Scan at the entrance</figcaption>
          </figure>
        </div>
      </div>

      <TicketButton targetId="ticket-card" fileName={`ticket-${booking.id.slice(0, 8)}`} title={booking.title} />
    </section>
  );
};
