import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { Species } from "@/types";

interface SpeciesContextValue {
  species: Species;
  setSpecies: (s: Species) => void;
}

const SpeciesContext = createContext<SpeciesContextValue | null>(null);

const STORAGE_KEY = "animal-ready-species";

export function SpeciesProvider({ children }: { children: ReactNode }) {
  const [species, setSpeciesState] = useState<Species>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return (stored as Species) ?? "dog";
  });

  const setSpecies = (s: Species) => {
    setSpeciesState(s);
    localStorage.setItem(STORAGE_KEY, s);
  };

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setSpeciesState(stored as Species);
  }, []);

  return (
    <SpeciesContext.Provider value={{ species, setSpecies }}>
      {children}
    </SpeciesContext.Provider>
  );
}

export function useSpecies() {
  const ctx = useContext(SpeciesContext);
  if (!ctx) throw new Error("useSpecies must be used within SpeciesProvider");
  return ctx;
}
