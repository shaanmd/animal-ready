import { Phone, Mail, MapPin, AlertTriangle } from "lucide-react";
import { globalContacts } from "@/data/contacts";
import { useSpecies } from "@/contexts/SpeciesContext";
import { cn } from "@/lib/utils";

const roleLabels: Record<string, string> = {
  primary_vet: "Primary Vet",
  emergency_vet: "Emergency Vet",
  specialist: "Specialist",
  farrier: "Farrier",
  other: "Contact",
};

export function Contacts() {
  const { species } = useSpecies();

  const visibleContacts = globalContacts.filter(
    (c) => c.species_relevance.length === 0 || c.species_relevance.includes(species)
  );

  const emergency = visibleContacts.filter((c) => c.is_emergency);
  const regular = visibleContacts.filter((c) => !c.is_emergency);

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl font-bold">Emergency Contacts</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Key contacts for your {species}&apos;s care.
        </p>
      </div>

      {/* Emergency contacts */}
      {emergency.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-destructive" />
            <h2 className="font-semibold text-sm text-destructive">24hr Emergency</h2>
          </div>
          <div className="space-y-3">
            {emergency.map((contact) => (
              <ContactCard key={contact.id} contact={contact} highlight />
            ))}
          </div>
        </div>
      )}

      {/* Regular contacts */}
      {regular.length > 0 && (
        <div>
          <h2 className="font-semibold text-sm mb-3">Your Vet</h2>
          <div className="space-y-3">
            {regular.map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </div>
        </div>
      )}

      <div className="rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
        <p className="font-medium mb-1">Add your own contacts</p>
        <p className="text-xs">Sign in to save your local vet, farrier, or specialist — coming soon.</p>
      </div>
    </div>
  );
}

function ContactCard({
  contact,
  highlight,
}: {
  contact: (typeof globalContacts)[number];
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border p-4",
        highlight
          ? "border-destructive/30 bg-destructive/5"
          : "border-border bg-card"
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <p className="font-semibold text-sm">{contact.name}</p>
          {contact.role && (
            <span className="inline-block text-xs bg-muted text-muted-foreground rounded px-2 py-0.5 mt-1">
              {roleLabels[contact.role] ?? contact.role}
            </span>
          )}
        </div>
        {contact.is_emergency && (
          <span className="shrink-0 text-[10px] font-bold bg-destructive text-destructive-foreground rounded px-2 py-1 tracking-wide">
            EMERGENCY
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {contact.phone && (
          <a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3 py-2 text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            {contact.phone}
          </a>
        )}
        {contact.email && (
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            {contact.email}
          </a>
        )}
        {contact.address && (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="w-3.5 h-3.5" />
            {contact.address}
          </span>
        )}
      </div>
    </div>
  );
}
