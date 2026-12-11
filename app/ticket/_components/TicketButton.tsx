"use client";

import { useState } from "react";
import { toPng } from "html-to-image";
import { Button } from "@/components/ui/button";
import { Check, Download, Share2 } from "lucide-react";

type TicketButtonProps = {
  targetId: string;
  fileName: string;
  title: string;
};

export const TicketButton = ({ targetId, fileName, title }: TicketButtonProps) => {
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  const download = async () => {
    const node = document.getElementById(targetId);
    if (!node) return;

    setSaving(true);
    try {
      const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${fileName}.png`;
      link.click();
    } finally {
      setSaving(false);
    }
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {}
      return;
    }

    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-4">
      <p className="text-sm leading-relaxed text-muted-foreground">
        <strong className="block text-foreground">Save your ticket before you leave.</strong>
        Download it or take a screenshot with the QR code visible.
      </p>
      <div className="mt-3 flex shrink-0 gap-2">
        <Button onClick={download} disabled={saving} variant="default" className="pl-2 h-12 flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
          <Download className="size-4" /> {saving ? "Saving…" : "Download ticket"}
        </Button>
        <Button onClick={share} variant="outline" className="pl-2 h-12">
          {copied ? <Check className="size-4" /> : <Share2 className="size-4" />}
          {copied ? "Link copied" : "Share"}
        </Button>
      </div>
    </div>
  );
};
