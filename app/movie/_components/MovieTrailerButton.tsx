"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type TrailerButtonProps = {
  videoKey: string;
  title: string;
};

export const TrailerButton = ({ videoKey, title }: TrailerButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="button" onClick={() => setOpen(true)} className="pl-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white">
        <Play className="size-4" /> Watch trailer
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-4 rounded-xl border border-white/10 bg-popover p-4 text-popover-foreground sm:max-w-5xl">
          <DialogHeader>
            <DialogTitle className="pr-8 text-left text-base font-semibold">{title} · Official trailer</DialogTitle>
          </DialogHeader>
          <iframe
            className="aspect-video w-full rounded-lg"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}?autoplay=1&rel=0`}
            title={`${title} trailer`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </DialogContent>
      </Dialog>
    </>
  );
};
