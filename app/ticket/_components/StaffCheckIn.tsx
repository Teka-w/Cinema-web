"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { checkInTicket } from "../_actions/checkIn";

type Props = { ticketId: string; checkedIn: boolean };

export const StaffCheckIn = ({ ticketId, checkedIn }: Props) => {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [done, setDone] = useState(checkedIn);
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const submit = () =>
    startTransition(async () => {
      const result = await checkInTicket(ticketId, pin);
      if (result.ok) {
        setDone(true);
        setError("");
        setRedirecting(true);
        setTimeout(() => router.replace("/scan"), 1500);
      } else {
        setError(result.error);
      }
    });

  return (
    <section className="mx-auto max-w-sm px-4 pb-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="rounded-xl border border-border p-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">Staff admission</h2>
          <span className="text-xs text-muted-foreground">{done ? "Checked in" : "Awaiting check-in"}</span>
        </div>

        <label htmlFor="pin" className="mt-5 block text-xs text-muted-foreground">
          Staff PIN
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <Input id="pin" type="password" inputMode="numeric" value={pin} onChange={(e) => setPin(e.target.value)} disabled={done} className="h-10" />
          <Button type="submit" disabled={done || pending || pin === ""} className="h-10">
            {done ? "Checked in" : pending ? "Checking in…" : "Check in ticket"}
          </Button>
        </div>

        {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
        <p className="mt-3 text-xs text-muted-foreground">
          Checking in admits everyone on this ticket.
          {redirecting && " Returning to the scanner…"}
        </p>
      </form>
    </section>
  );
};