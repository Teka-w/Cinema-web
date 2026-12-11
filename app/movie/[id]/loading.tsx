import { Skeleton } from "@/components/ui/skeleton";

const dark = "bg-zinc-800!";

export default function Loading() {
  return (
    <div>
      <section className="bg-zinc-950">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <Skeleton className={`mb-8 h-4 w-32 ${dark}`} />
          <div className="flex items-end gap-6 sm:gap-10">
            <Skeleton className={`hidden aspect-2/3 w-44 shrink-0 rounded-xl! sm:block ${dark}`} />
            <div className="w-full max-w-2xl space-y-4 py-3">
              <Skeleton className={`h-5 w-16 rounded-full! ${dark}`} />
              <Skeleton className={`h-12 w-3/4 ${dark}`} />
              <Skeleton className={`h-4 w-1/2 ${dark}`} />
              <div className="space-y-2">
                <Skeleton className={`h-4 w-full ${dark}`} />
                <Skeleton className={`h-4 w-full ${dark}`} />
                <Skeleton className={`h-4 w-2/3 ${dark}`} />
              </div>
              <Skeleton className={`h-9 w-36 rounded-lg! ${dark}`} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <Skeleton className="mb-6 h-8 w-56" />
        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: 7 }, (_, i) => (
            <Skeleton key={i} className="h-16 w-24 shrink-0 rounded-xl!" />
          ))}
        </div>
      </div>
    </div>
  );
}