import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <section className="mx-auto max-w-sm px-4 py-6 sm:py-8">
      <Skeleton className="mb-5 h-6 w-44" />

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between px-4 py-2">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-4 w-14" />
        </div>
        <div className="flex items-center gap-4 p-4">
          <Skeleton className="aspect-2/3 w-20 shrink-0 rounded!" />
          <div className="w-full space-y-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
        <div className="flex gap-5 border-t border-border px-4 py-3">
          <div className="space-y-2">
            <Skeleton className="h-3 w-14" />
            <Skeleton className="h-6 w-12" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-8" />
            <Skeleton className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3 w-10" />
            <div className="flex gap-1.5">
              <Skeleton className="h-6 w-9" />
              <Skeleton className="h-6 w-9" />
            </div>
          </div>
        </div>
        <div className="space-y-3 border-t border-dashed border-border bg-muted/50 p-4">
          <div className="space-y-2">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-3 h-4 w-32" />
            <Skeleton className="h-3 w-full" />
          </div>
          <div className="flex flex-col items-center gap-2 border-t border-border pt-3">
            <Skeleton className="size-41 rounded-none!" />
            <Skeleton className="h-3 w-32" />
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        <Skeleton className="h-4 w-48" />
        <div className="flex gap-2">
          <Skeleton className="h-12 flex-1 rounded-lg!" />
          <Skeleton className="h-12 w-24 rounded-lg!" />
        </div>
      </div>
    </section>
  );
}