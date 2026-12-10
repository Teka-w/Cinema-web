import { Control, useController } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { BookingValues } from "@/schema/register.schema";

export const NameInput = ({ control }: { control: Control<BookingValues> }) => {
  const { field, fieldState } = useController({ control, name: "name" });

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel className="text-primary font-bold" htmlFor="name">
        Full Name <span className="text-primary dark:text-stone-200">*</span>
      </FieldLabel>
      <Input autoComplete="off" {...field} id="name" className="h-11 focus-visible:ring-0" placeholder="Your full name" aria-invalid={fieldState.invalid} />
      <FieldError className="text-primary text-xs font-bold">{fieldState.error?.message}</FieldError>
    </Field>
  );
};