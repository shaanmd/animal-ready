import { Link } from "react-router-dom";
import { AlertTriangle, ChevronRight } from "lucide-react";
import { useSpecies } from "@/contexts/SpeciesContext";
import { getEmergenciesBySpecies } from "@/data/emergencies";
import { cn } from "@/lib/utils";
import type { Severity } from "@/types";

const severityConfig: Record<Severity, { label: string; className: string }> = {
  critical: { label: "CRITICAL", className: "bg-destructive text-destructive-foreground" },
  urgent: { label: "URGENT", className: "bg-warning text-warning-foreground" },
  monitor: { label: "MONITOR", className: "bg-secondary text-secondary-foreground" },
};

const speciesEmoji = { dog: "🐕", cat: "🐈", horse: "🐴" };

export function Emergency() {
  const { species } = useSpecies();
  const emergencies = getEmergenciesBySpecies(species);
  const emoji = speciesEmoji[species];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">
          {emoji} Emergency Guide
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {emergencies.length} emergencies — tap any to see symptoms and first aid steps.
        </p>
      </div>

      {/* Emergency CTA bar */}
      <div className="flex gap-2">
        <a
          href="tel:0437805220"
          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-semibold"
        >
          <AlertTriangle className="w-4 h-4" />
          Call Vet Align
        </a>
        <a
          href="tel:0732018788"
          className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-destructive text-destructive-foreground py-2.5 text-sm font-semibold"
        >
          <AlertTriangle className="w-4 h-4" />
          Westvets 24hr
        </a>
      </div>

      {/* Scenario list */}
      <div className="space-y-2">
        {emergencies.map((e) => {
          const sev = severityConfig[e.severity];
          return (
            <Link
              key={e.id}
              to={`/emergency/${e.id}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:shadow-md transition-shadow group"
            >
              <span
                className={cn(
                  "shrink-0 rounded-md px-2 py-1 text-[10px] font-bold tracking-wide",
                  sev.className
                )}
              >
                {sev.label}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{e.title}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {e.description}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:text-foreground transition-colors" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
