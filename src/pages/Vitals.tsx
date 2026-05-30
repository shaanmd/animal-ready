import { useState } from "react";
import { useSpecies } from "@/contexts/SpeciesContext";
import { getVitalRanges } from "@/data/vitals";
import { cn } from "@/lib/utils";

function isOutOfRange(value: number | undefined, min?: number, max?: number) {
  if (value === undefined || value === 0) return false;
  if (min !== undefined && value < min) return true;
  if (max !== undefined && value > max) return true;
  return false;
}

export function Vitals() {
  const { species } = useSpecies();
  const ranges = getVitalRanges(species);

  const [temp, setTemp] = useState("");
  const [hr, setHr] = useState("");
  const [rr, setRr] = useState("");
  const [crt, setCrt] = useState("");
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  const tempVal = parseFloat(temp) || undefined;
  const hrVal = parseInt(hr) || undefined;
  const rrVal = parseInt(rr) || undefined;
  const crtVal = parseFloat(crt) || undefined;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const speciesLabel = species.charAt(0).toUpperCase() + species.slice(1);

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div>
        <h1 className="font-heading text-2xl font-bold">Vitals Tracker</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Record your {species}&apos;s vital signs and compare against normal ranges.
        </p>
      </div>

      {/* Normal ranges reference */}
      <div className="rounded-xl border border-border bg-card p-4">
        <h2 className="font-semibold text-sm mb-3">
          Normal ranges — {speciesLabel}
        </h2>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground">Temperature</p>
            <p className="font-semibold">
              {ranges.temp.min}–{ranges.temp.max} {ranges.temp.unit}
            </p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground">Heart Rate</p>
            <p className="font-semibold">
              {ranges.hr.min}–{ranges.hr.max} {ranges.hr.unit}
            </p>
            {ranges.hr.note && (
              <p className="text-xs text-muted-foreground">{ranges.hr.note}</p>
            )}
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground">Respiratory Rate</p>
            <p className="font-semibold">
              {ranges.rr.min}–{ranges.rr.max} {ranges.rr.unit}
            </p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs text-muted-foreground">Cap. Refill Time</p>
            <p className="font-semibold">&lt;{ranges.crt.max} {ranges.crt.unit}</p>
          </div>
          {ranges.extras?.map((extra) => (
            <div key={extra.label} className="rounded-lg bg-muted/50 p-3">
              <p className="text-xs text-muted-foreground">{extra.label}</p>
              <p className="font-semibold text-sm">{extra.normal}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recording form */}
      <form onSubmit={handleSave} className="rounded-xl border border-border bg-card p-4 space-y-4">
        <h2 className="font-semibold text-sm">Record vitals now</h2>

        <div className="grid grid-cols-2 gap-3">
          {/* Temperature */}
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">
              Temperature (°C)
            </label>
            <input
              type="number"
              step="0.1"
              value={temp}
              onChange={(e) => setTemp(e.target.value)}
              placeholder="38.5"
              className={cn(
                "w-full rounded-lg border px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring",
                isOutOfRange(tempVal, ranges.temp.min, ranges.temp.max)
                  ? "border-destructive"
                  : "border-input"
              )}
            />
            {isOutOfRange(tempVal, ranges.temp.min, ranges.temp.max) && (
              <p className="text-xs text-destructive mt-1">Outside normal range</p>
            )}
          </div>

          {/* Heart rate */}
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">
              Heart Rate (bpm)
            </label>
            <input
              type="number"
              value={hr}
              onChange={(e) => setHr(e.target.value)}
              placeholder={`${ranges.hr.min}`}
              className={cn(
                "w-full rounded-lg border px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring",
                isOutOfRange(hrVal, ranges.hr.min, ranges.hr.max)
                  ? "border-destructive"
                  : "border-input"
              )}
            />
            {isOutOfRange(hrVal, ranges.hr.min, ranges.hr.max) && (
              <p className="text-xs text-destructive mt-1">Outside normal range</p>
            )}
          </div>

          {/* Resp rate */}
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">
              Resp. Rate (/min)
            </label>
            <input
              type="number"
              value={rr}
              onChange={(e) => setRr(e.target.value)}
              placeholder={`${ranges.rr.min}`}
              className={cn(
                "w-full rounded-lg border px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring",
                isOutOfRange(rrVal, ranges.rr.min, ranges.rr.max)
                  ? "border-destructive"
                  : "border-input"
              )}
            />
            {isOutOfRange(rrVal, ranges.rr.min, ranges.rr.max) && (
              <p className="text-xs text-destructive mt-1">Outside normal range</p>
            )}
          </div>

          {/* CRT */}
          <div>
            <label className="text-xs font-medium text-muted-foreground block mb-1">
              Cap. Refill (sec)
            </label>
            <input
              type="number"
              step="0.1"
              value={crt}
              onChange={(e) => setCrt(e.target.value)}
              placeholder="1.5"
              className={cn(
                "w-full rounded-lg border px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring",
                isOutOfRange(crtVal, undefined, ranges.crt.max)
                  ? "border-destructive"
                  : "border-input"
              )}
            />
            {isOutOfRange(crtVal, undefined, ranges.crt.max) && (
              <p className="text-xs text-destructive mt-1">Outside normal range</p>
            )}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="text-xs font-medium text-muted-foreground block mb-1">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="Behaviour, appetite, anything unusual..."
            className="w-full rounded-lg border border-input px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          {saved ? "✓ Saved!" : "Save Reading"}
        </button>
        <p className="text-xs text-center text-muted-foreground">
          Sign in to save history across devices (coming soon)
        </p>
      </form>
    </div>
  );
}
