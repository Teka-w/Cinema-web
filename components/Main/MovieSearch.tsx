"use client";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type MovieSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export const MovieSearch = ({ value, onChange }: MovieSearchProps) => (
  <div className="relative w-full sm:w-72">
    <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
    <Input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Find your next movie..."
      aria-label="Search movies"
      className="h-11 rounded-full bg-muted/40 pl-10 [&::-webkit-search-cancel-button]:appearance-none"
    />
  </div>
);  
