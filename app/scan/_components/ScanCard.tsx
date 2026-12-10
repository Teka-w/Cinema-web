import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScanLine, Camera } from "lucide-react"

export const ScanCard = () => {
  return (
    <div>
        <Card className="p-6 gap-1">
        <div className="relative min-h-72 overflow-hidden rounded-xl bg-black">
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-zinc-500">
            <ScanLine className="size-15 stroke-1" />
            <p className="text-xs">Position the ticket QR inside the frame</p>
          </div>
        </div>
        <Button className="pl-2 mt-5 h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90">
          <Camera className="size-4.25" />
          Enable camera
        </Button>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">
            Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.
        </p>
      </Card>
    </div>
  )
}
