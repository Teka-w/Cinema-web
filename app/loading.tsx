import { Skeleton } from "@/components/ui/skeleton";

const dark = "bg-zinc-800!"; 

export default function Loading() {
  return (
    <div>
      <section className="bg-zinc-950">
        <div className="mx-auto flex min-h-105 max-w-7xl flex-col justify-end gap-4 px-5 py-12 sm:min-h-130 sm:px-8">
          <Skeleton className={`h-5 w-20 rounded-full! ${dark}`} />
          <Skeleton className={`h-12 w-3/4 max-w-xl sm:h-16 ${dark}`} />
          <Skeleton className={`h-4 w-1/2 max-w-sm ${dark}`} />
          <div className="max-w-2xl space-y-2">
            <Skeleton className={`h-4 w-full ${dark}`} />
            <Skeleton className={`h-4 w-5/6 ${dark}`} />
          </div>
          <div className="flex gap-3 pt-2">
            <Skeleton className={`h-11 w-36 rounded-lg! ${dark}`} />
            <Skeleton className={`h-11 w-32 rounded-lg! ${dark}`} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <Skeleton className="mb-6 h-8 w-48" />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-8 w-14 rounded-full!" />
            ))}
          </div>
          <Skeleton className="h-10 w-full max-w-xs rounded-lg!" />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-2/3 w-full rounded-xl!" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}