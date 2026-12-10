import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";

export const TicketButton = () => {
  return (
    <div className="mt-4">
      <p className="text-sm leading-relaxed text-muted-foreground">
        <strong className="block text-foreground">Save your ticket before you leave.</strong>
        Download it or take a screenshot with the QR code visible.
      </p>
      <div className="mt-3 flex shrink-0 gap-2">
        <Button variant="default" className="pl-2 h-12 flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
          <Download className="size-4"/> Download ticket
        </Button>
        <Button variant="outline" className="pl-2 h-12">
            <Share2 className="size-4"/> Share
        </Button>
      </div>
    </div>
  );
};
