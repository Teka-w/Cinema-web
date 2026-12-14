"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useZxing } from "react-zxing";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScanLine, Camera } from "lucide-react";

export const ScanCard = () => {
  const router = useRouter();
  const [scanning, setScanning] = useState(false);

  const { ref } = useZxing({
    paused: !scanning,
    onDecodeResult(result) {
      setScanning(false);
      router.push(new URL(result.rawValue).pathname + "?qr=1");
    },
  });

  return (
    <div>
      <Card className="p-6 gap-1">
        <div className="relative min-h-72 overflow-hidden rounded-xl bg-black">
          <video ref={ref} muted playsInline className="absolute inset-0 size-full object-cover" />
          {!scanning && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black text-zinc-500">
              <ScanLine className="size-15 stroke-1" />
              <p className="text-xs">Position the ticket QR inside the frame</p>
            </div>
          )}
        </div>
        <Button onClick={() => setScanning(true)} className="pl-2 mt-5 h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90">
          <Camera className="size-4.25" />
          Enable camera
        </Button>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.</p>
      </Card>
    </div>
  );
};
