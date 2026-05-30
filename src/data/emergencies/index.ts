import type { EmergencyScenario, Species } from "@/types";
import { dogEmergencies } from "./dog";
import { catEmergencies } from "./cat";
import { horseEmergencies } from "./horse";

export const allEmergencies: EmergencyScenario[] = [
  ...dogEmergencies,
  ...catEmergencies,
  ...horseEmergencies,
];

export function getEmergenciesBySpecies(species: Species): EmergencyScenario[] {
  return allEmergencies
    .filter((e) => e.species.includes(species))
    .sort((a, b) => {
      const order = { critical: 0, urgent: 1, monitor: 2 };
      return order[a.severity] - order[b.severity];
    });
}

export { dogEmergencies, catEmergencies, horseEmergencies };
