import { CurrentYear } from "./CurrentYear";

export const CinemaFooter = () => {
  return (
    <footer>
      <div className="mx-auto mt-20 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t px-6 py-8 text-xs text-muted-foreground">
        <p>
          © <CurrentYear /> Box Office. Made for the big screen.
        </p>
      </div>
    </footer>
  )
}
