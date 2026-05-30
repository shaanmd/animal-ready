import type { VitalRanges } from "@/types";

export const vitalRanges: VitalRanges[] = [
  {
    species: "dog",
    temp: { min: 38.3, max: 39.2, unit: "°C" },
    hr: { min: 60, max: 140, unit: "bpm", note: "Smaller dogs trend higher" },
    rr: { min: 10, max: 35, unit: "breaths/min" },
    crt: { max: 2, unit: "seconds" },
  },
  {
    species: "cat",
    temp: { min: 38.1, max: 39.2, unit: "°C" },
    hr: { min: 140, max: 220, unit: "bpm" },
    rr: { min: 20, max: 30, unit: "breaths/min" },
    crt: { max: 2, unit: "seconds" },
  },
  {
    species: "horse",
    temp: { min: 37.5, max: 38.5, unit: "°C" },
    hr: { min: 28, max: 44, unit: "bpm" },
    rr: { min: 8, max: 16, unit: "breaths/min" },
    crt: { max: 2, unit: "seconds" },
    extras: [
      { label: "Gut sounds", normal: "Present on both sides" },
      { label: "Mucous membranes", normal: "Pink and moist" },
    ],
  },
];

export function getVitalRanges(species: "dog" | "cat" | "horse"): VitalRanges {
  return vitalRanges.find((v) => v.species === species)!;
}
