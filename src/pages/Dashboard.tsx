import { Link } from "react-router-dom";
import { AlertTriangle, Activity, Phone, ShoppingBag } from "lucide-react";
import { useSpecies } from "@/contexts/SpeciesContext";

const speciesLabels = { dog: "dog", cat: "cat", horse: "horse" };
const speciesEmoji = { dog: "🐕", cat: "🐈", horse: "🐴" };

const quickCards = [
  {
    to: "/emergency",
    icon: AlertTriangle,
    label: "Emergency Guide",
    desc: "Step-by-step first aid",
    color: "bg-destructive/10 text-destructive border-destructive/20",
    iconColor: "text-destructive",
  },
  {
    to: "/vitals",
    icon: Activity,
    label: "Vitals Tracker",
    desc: "Record & compare readings",
    color: "bg-secondary/10 text-secondary border-secondary/20",
    iconColor: "text-secondary",
  },
  {
    to: "/contacts",
    icon: Phone,
    label: "Emergency Contacts",
    desc: "Vet Align & Westvets",
    color: "bg-primary/10 text-primary border-primary/20",
    iconColor: "text-primary",
  },
  {
    to: "/shop",
    icon: ShoppingBag,
    label: "First Aid Kits",
    desc: "Coming soon",
    color: "bg-warning/10 text-warning border-warning/20",
    iconColor: "text-warning",
  },
];

export function Dashboard() {
  const { species } = useSpecies();
  const label = speciesLabels[species];
  const emoji = speciesEmoji[species];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
        <p className="text-primary-foreground/70 text-sm font-medium mb-1">
          Animal Ready {emoji}
        </p>
        <h1 className="font-heading text-3xl font-bold mb-2">
          {emoji} {label.charAt(0).toUpperCase() + label.slice(1)} First Aid
        </h1>
        <p className="text-primary-foreground/80 text-sm">
          Vet-authored emergency guides for Australian {label} owners.
          <br />
          By Dr Shaan Mocke — Vet Align, SE Queensland.
        </p>
        <div className="mt-4 flex gap-3">
          <Link
            to="/emergency"
            className="inline-flex items-center gap-2 rounded-lg bg-white/15 hover:bg-white/25 px-4 py-2 text-sm font-semibold transition-colors"
          >
            <AlertTriangle className="w-4 h-4" />
            View Emergencies
          </Link>
          <a
            href="tel:0437805220"
            className="inline-flex items-center gap-2 rounded-lg bg-white/15 hover:bg-white/25 px-4 py-2 text-sm font-semibold transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Vet Align
          </a>
        </div>
      </div>

      {/* Quick access */}
      <div>
        <h2 className="font-heading text-xl font-bold mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickCards.map(({ to, icon: Icon, label, desc, color, iconColor }) => (
            <Link
              key={to}
              to={to}
              className={`rounded-xl border p-4 flex flex-col gap-2 hover:shadow-md transition-shadow ${color}`}
            >
              <Icon className={`w-6 h-6 ${iconColor}`} />
              <div>
                <p className="font-semibold text-sm">{label}</p>
                <p className="text-xs opacity-70">{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Emergency CTA */}
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <p className="font-semibold text-destructive">
            24hr Emergency Vet — Westvets Anstead
          </p>
          <p className="text-sm text-muted-foreground">
            After-hours emergencies — SE Queensland
          </p>
        </div>
        <a
          href="tel:0732018788"
          className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-destructive text-white px-4 py-2 text-sm font-semibold hover:bg-destructive/90 transition-colors"
        >
          <Phone className="w-4 h-4" />
          07 3201 8788
        </a>
      </div>

      {/* Credit */}
      <p className="text-xs text-muted-foreground text-center">
        All content authored by Dr Shaan Mocke, BVSc, MANZCVS, Grad Dip ABM —{" "}
        <a
          href="https://vetalign.com.au"
          className="underline hover:text-foreground"
          target="_blank"
          rel="noopener noreferrer"
        >
          vetalign.com.au
        </a>
      </p>
    </div>
  );
}
