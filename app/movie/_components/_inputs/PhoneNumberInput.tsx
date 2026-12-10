import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Control, useController } from "react-hook-form";
import type { BookingValues } from "@/schema/register.schema";

export const PhoneNumberInput = ({ control }: { control: Control<BookingValues> }) => {
  const { field, fieldState } = useController({ control, name: "phoneNumber" });
  const hasError = !!fieldState.error?.message;
  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel className="text-primary font-bold" htmlFor="phoneNumber">
        Phone number <span className="text-primary dark:text-stone-200">*</span>
      </FieldLabel>
      <Input autoComplete="off" {...field} id="phoneNumber" inputMode="numeric" maxLength={8} className="h-11 focus-visible:ring-0" placeholder="99112233" aria-invalid={fieldState.invalid} />
      <FieldError className={`text-xs text-muted-foreground ${hasError ? "text-primary text-xs font-bold" : ""}`}>
        {hasError ? "Enter exactly 8 digits, e.g. 99112233." : "Enter your 8-digit phone number."}
      </FieldError>
    </Field>
  );
};
