"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { MovieSummaryDetails, type SummaryDetailsProps } from "./MovieSummaryDetails";

type Props = { details: SummaryDetailsProps; onContinue: () => void };

export const MovieMobileSummary = ({ details, onContinue }: Props) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const count = details.seatItems.length;
  const seatLabel = count === 1 ? "seat" : "seats";

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 space-y-3 border-t bg-background/95 p-4 backdrop-blur lg:hidden">
        <div>
          <p className="text-sm">₮ {details.total.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground">
            {count} {seatLabel} selected
          </p>
        </div>
        <Button onClick={() => setSheetOpen(true)} className="h-12 w-full">
          Review seats <ArrowRight className="size-4" />
        </Button>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl p-6">
          <SheetHeader className="p-0">
            <SheetTitle className="text-lg">Your movie night</SheetTitle>
            <SheetDescription className="sr-only">Review your selected seats and continue to booking.</SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-5">
            <MovieSummaryDetails {...details} />
            <Button
              disabled={count === 0}
              onClick={() => {
                setSheetOpen(false);
                onContinue();
              }}
              className="h-12 w-full"
            >
              Continue <ArrowRight className="size-4" />
            </Button>
            <p className="text-center text-xs text-muted-foreground">Seats are reserved when you confirm your booking.</p>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};