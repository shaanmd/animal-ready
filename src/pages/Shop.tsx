import { ShoppingBag, Bell } from "lucide-react";
import { useSpecies } from "@/contexts/SpeciesContext";
import { getProductsBySpecies } from "@/data/shop";
import { useState } from "react";

const speciesEmoji = { dog: "🐕", cat: "🐈", horse: "🐴" };

export function Shop() {
  const { species } = useSpecies();
  const products = getProductsBySpecies(species);
  const emoji = speciesEmoji[species];
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notified, setNotified] = useState(false);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    setNotified(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold">
          {emoji} First Aid Kits
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Vet-curated first aid kits for Australian {species} owners — coming soon.
        </p>
      </div>

      {/* Coming soon banner */}
      <div className="rounded-xl border border-secondary/30 bg-secondary/5 p-5 text-center">
        <ShoppingBag className="w-10 h-10 text-secondary mx-auto mb-3" />
        <h2 className="font-heading text-xl font-bold mb-1">Kits Coming Soon</h2>
        <p className="text-muted-foreground text-sm max-w-md mx-auto mb-4">
          We&apos;re putting together vet-curated first aid kits for dogs, cats, and horses.
          Each kit is designed by Dr Shaan Mocke for Australian conditions.
        </p>
        {!notified ? (
          <form onSubmit={handleNotify} className="flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              required
              value={notifyEmail}
              onChange={(e) => setNotifyEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 rounded-lg border border-input px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-secondary text-secondary-foreground px-4 py-2 text-sm font-semibold hover:bg-secondary/90 transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              Notify me
            </button>
          </form>
        ) : (
          <p className="text-secondary font-semibold text-sm">
            ✓ We&apos;ll let you know when kits are available!
          </p>
        )}
      </div>

      {/* Product placeholders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded-xl border border-border bg-card p-4 opacity-75"
          >
            <div className="w-full h-32 rounded-lg bg-muted flex items-center justify-center mb-3">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <p className="font-semibold text-sm">{product.name}</p>
            <p className="text-xs text-muted-foreground mt-1">{product.description}</p>
            <div className="flex items-center justify-between mt-3">
              <p className="font-bold text-lg">
                ${product.price_aud}
                <span className="text-xs font-normal text-muted-foreground"> AUD</span>
              </p>
              <span className="text-xs bg-muted text-muted-foreground rounded-full px-3 py-1">
                Coming Soon
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
