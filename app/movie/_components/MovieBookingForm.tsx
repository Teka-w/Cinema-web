import { PhoneNumberInput } from "./_inputs/PhoneNumberInput";
import { NameInput } from "./_inputs/NameInput";
import { Button } from "@/components/ui/button";
import { ShieldCheck } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { BookingValues } from "@/schema/register.schema";

type Props = { total: number; form: UseFormReturn<BookingValues>; onSubmit: (values: BookingValues) => void | Promise<void> };

export const MovieBookingForm = ({ total, form, onSubmit }: Props) => {
  const { isSubmitting, errors } = form.formState;

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <NameInput control={form.control} />
      <PhoneNumberInput control={form.control} />

      {errors.root && <p className="text-sm text-destructive">{errors.root.message}</p>}

      <Button type="submit" disabled={isSubmitting} className="pl-2 h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90">
        <ShieldCheck className="size-4" /> {isSubmitting ? "Booking…" : `Confirm booking · ₮ ${total.toLocaleString()}`}
      </Button>
      <p className="text-center text-xs text-muted-foreground">Keep your ticket link private. Your QR code is your entry pass.</p>
    </form>
  );
};