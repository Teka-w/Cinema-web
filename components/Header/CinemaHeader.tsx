import Link from "next/link";
import { Clapperboard, ScanLine } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/Header/ThemeToggle";

export const Header = () => (
  <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
    <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
      <Link href="/" className="flex items-center gap-2 text-2xl font-black tracking-tight">
        <span className="rounded-lg bg-[#9F0712] p-2 text-white">
          <Clapperboard className="size-5.5" />
        </span>
        <span className="text-2xl font-extrabold tracking-tight">Box Office</span>
      </Link>

      <nav className="flex items-center gap-1 sm:gap-4">
        <Link href="/#now-showing" className="hidden text-sm tracking-tight sm:block text-primary dark:text-stone-200">
          Now showing
        </Link>
        <Link href="/scan" aria-label="Scan tickets" className={buttonVariants({ variant: "ghost", size: "icon" })}>
          <ScanLine className="size-4" />
        </Link>
        <ThemeToggle />
      </nav>
    </div>
  </header>
);