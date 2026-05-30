import { BookOpen, Download, Clock } from "lucide-react";
import { useSpecies } from "@/contexts/SpeciesContext";
import type { Species } from "@/types";

const speciesEmoji = { dog: "🐕", cat: "🐈", horse: "🐴" };

interface Resource {
  id: string;
  title: string;
  description: string;
  species: Species[]; // empty = all species
  available: boolean;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
}

const resources: Resource[] = [
  {
    id: "equine-poster",
    title: "Equine Emergency Poster",
    description: "Quick-reference A4 poster — vital signs, emergency contacts, and first aid steps for horses.",
    species: ["horse"],
    available: true,
    href: "/resources/equine-emergency-guide.pdf",
    icon: Download,
  },
  {
    id: "dog-guide",
    title: "Dog First Aid Guide",
    description: "Printable quick-reference guide for dog emergencies — coming soon.",
    species: ["dog"],
    available: false,
    icon: BookOpen,
  },
  {
    id: "cat-guide",
    title: "Cat First Aid Guide",
    description: "Printable quick-reference guide for cat emergencies — coming soon.",
    species: ["cat"],
    available: false,
    icon: BookOpen,
  },
  {
    id: "toxins",
    title: "Australian Toxins Reference",
    description: "Common household, garden, and native toxins that are dangerous to dogs, cats, and horses.",
    species: [],
    available: false,
    icon: BookOpen,
  },
];

const pillars = [
  {
    emoji: "📋",
    title: "Know the normals",
    desc: "Learn your animal's baseline vitals so you can spot when something is wrong.",
  },
  {
    emoji: "🩺",
    title: "Have a plan",
    desc: "Know your nearest 24hr emergency vet before you need it. Save the number now.",
  },
  {
    emoji: "🧰",
    title: "Be equipped",
    desc: "A species-appropriate first aid kit means you can act immediately while help is on the way.",
  },
];

export function Resources() {
  const { species } = useSpecies();
  const emoji = speciesEmoji[species];

  const filtered = resources.filter(
    (r) => r.species.length === 0 || r.species.includes(species)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold">
          {emoji} Resources
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Guides, posters, and reference materials for {species} owners.
        </p>
      </div>

      {/* 3 Pillars */}
      <div>
        <h2 className="font-heading text-lg font-bold mb-4">3 Pillars of Emergency Readiness</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-xl border border-border bg-card p-4">
              <span className="text-2xl mb-2 block">{p.emoji}</span>
              <p className="font-semibold text-sm mb-1">{p.title}</p>
              <p className="text-xs text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Downloads */}
      <div>
        <h2 className="font-heading text-lg font-bold mb-4">Downloads & Guides</h2>
        <div className="space-y-3">
          {filtered.map((res) => {
            const Icon = res.icon;
            return (
              <div
                key={res.id}
                className="rounded-xl border border-border bg-card p-4 flex items-start gap-3"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm">{res.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{res.description}</p>
                </div>
                {res.available && res.href ? (
                  <a
                    href={res.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3 py-2 text-xs font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                ) : (
                  <span className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-muted text-muted-foreground px-3 py-2 text-xs font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    Soon
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Credit */}
      <div className="rounded-xl border border-border bg-muted/30 p-4 text-sm">
        <p className="font-semibold mb-1">About this content</p>
        <p className="text-muted-foreground text-xs">
          All first aid guidance is authored by Dr Shaan Mocke, BVSc, MANZCVS, Grad Dip ABM.
          This resource is for first aid guidance only — always seek veterinary care for sick or injured animals.
          For appointments: <a href="mailto:vet@vetalign.com.au" className="text-primary underline">vet@vetalign.com.au</a>
        </p>
      </div>
    </div>
  );
}
