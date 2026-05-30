import { useParams, Link } from "react-router-dom";
import { ArrowLeft, AlertTriangle, Phone, XCircle, CheckCircle2 } from "lucide-react";
import { allEmergencies } from "@/data/emergencies";
import { cn } from "@/lib/utils";
import type { Severity } from "@/types";

const severityConfig: Record<Severity, { label: string; className: string; bg: string }> = {
  critical: {
    label: "CRITICAL",
    className: "bg-destructive text-destructive-foreground",
    bg: "bg-destructive/5 border-destructive/20",
  },
  urgent: {
    label: "URGENT",
    className: "bg-warning text-warning-foreground",
    bg: "bg-warning/5 border-warning/20",
  },
  monitor: {
    label: "MONITOR",
    className: "bg-secondary text-secondary-foreground",
    bg: "bg-secondary/5 border-secondary/20",
  },
};

export function EmergencyDetail() {
  const { id } = useParams<{ id: string }>();
  const scenario = allEmergencies.find((e) => e.id === id);

  if (!scenario) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Emergency not found.</p>
        <Link to="/emergency" className="text-primary underline mt-2 block">
          Back to emergency guide
        </Link>
      </div>
    );
  }

  const sev = severityConfig[scenario.severity];

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Back */}
      <Link
        to="/emergency"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Emergency Guide
      </Link>

      {/* Header */}
      <div className={cn("rounded-xl border p-5", sev.bg)}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <h1 className="font-heading text-2xl font-bold">{scenario.title}</h1>
          <span className={cn("shrink-0 rounded-md px-2 py-1 text-xs font-bold tracking-wide", sev.className)}>
            {sev.label}
          </span>
        </div>
        <p className="text-muted-foreground text-sm">{scenario.description}</p>
        {scenario.credit && (
          <p className="text-xs text-muted-foreground mt-2 italic">{scenario.credit}</p>
        )}
      </div>

      {/* Call to action */}
      <div className="grid grid-cols-2 gap-3">
        <a
          href="tel:0437805220"
          className="flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground py-3 text-sm font-semibold"
        >
          <Phone className="w-4 h-4" />
          Call Vet Align
        </a>
        <a
          href="tel:0732018788"
          className="flex items-center justify-center gap-2 rounded-lg bg-destructive text-destructive-foreground py-3 text-sm font-semibold"
        >
          <AlertTriangle className="w-4 h-4" />
          Westvets 24hr
        </a>
      </div>

      {/* Symptoms */}
      <section>
        <h2 className="font-heading text-lg font-bold mb-3 flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-warning/20 text-warning flex items-center justify-center text-xs">!</span>
          Signs to watch for
        </h2>
        <ul className="space-y-2">
          {scenario.symptoms.map((s, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm">
              <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-warning/15 text-warning flex items-center justify-center text-xs font-bold">
                {i + 1}
              </span>
              {s}
            </li>
          ))}
        </ul>
      </section>

      {/* Immediate actions */}
      <section>
        <h2 className="font-heading text-lg font-bold mb-3 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-secondary" />
          Immediate actions
        </h2>
        <ol className="space-y-3">
          {scenario.immediateActions.map((action, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="shrink-0 w-7 h-7 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                {i + 1}
              </span>
              <p className="text-sm pt-1">{action}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* When to call vet */}
      <section className="rounded-xl border border-primary/20 bg-primary/5 p-4">
        <h2 className="font-heading text-lg font-bold mb-3 text-primary">
          When to call your vet
        </h2>
        <ul className="space-y-2">
          {scenario.whenToCallVet.map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <Phone className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Do NOT do */}
      {scenario.doNotDo && scenario.doNotDo.length > 0 && (
        <section className="rounded-xl border border-destructive/20 bg-destructive/5 p-4">
          <h2 className="font-heading text-lg font-bold mb-3 text-destructive flex items-center gap-2">
            <XCircle className="w-5 h-5" />
            Do NOT do
          </h2>
          <ul className="space-y-2">
            {scenario.doNotDo.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Bottom call buttons */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        <a
          href="tel:0437805220"
          className="flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground py-3 text-sm font-semibold"
        >
          <Phone className="w-4 h-4" />
          Call Vet Align
        </a>
        <a
          href="tel:0732018788"
          className="flex items-center justify-center gap-2 rounded-lg bg-destructive text-destructive-foreground py-3 text-sm font-semibold"
        >
          <AlertTriangle className="w-4 h-4" />
          Westvets 24hr
        </a>
      </div>
    </div>
  );
}
