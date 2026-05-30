import { useSpecies } from "@/contexts/SpeciesContext";
import type { Species } from "@/types";
import { cn } from "@/lib/utils";

const options: { value: Species; label: string; emoji: string }[] = [
  { value: "dog", label: "Dog", emoji: "🐕" },
  { value: "cat", label: "Cat", emoji: "🐈" },
  { value: "horse", label: "Horse", emoji: "🐴" },
];

export function SpeciesToggle({ className }: { className?: string }) {
  const { species, setSpecies } = useSpecies();

  return (
    <div
      className={cn(
        "inline-flex rounded-full border border-border bg-muted p-1 gap-1",
        className
      )}
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => setSpecies(opt.value)}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold transition-all",
            species === opt.value
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <span>{opt.emoji}</span>
          <span className="hidden sm:inline">{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
