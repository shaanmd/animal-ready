export type Species = "dog" | "cat" | "horse";
export type Severity = "critical" | "urgent" | "monitor";

export interface EmergencyScenario {
  id: string;
  title: string;
  description: string;
  species: Species[];
  severity: Severity;
  symptoms: string[];
  immediateActions: string[];
  whenToCallVet: string[];
  doNotDo?: string[];
  credit?: string; // "Content by Dr Shaan Mocke, Vet Align" for horse entries
}

export interface VitalRanges {
  species: Species;
  temp: { min: number; max: number; unit: string };
  hr: { min: number; max: number; unit: string; note?: string };
  rr: { min: number; max: number; unit: string };
  crt: { max: number; unit: string };
  extras?: { label: string; normal: string }[];
}

export interface Animal {
  id: string;
  user_id: string;
  name: string;
  species: Species;
  breed?: string;
  age_years?: number;
  weight_kg?: number;
  color?: string;
  image_url?: string;
  baseline_temp?: number;
  baseline_hr?: number;
  baseline_rr?: number;
  baseline_crt?: number;
  last_checkup?: string;
  notes?: string;
  created_at: string;
}

export interface VitalRecord {
  id: string;
  animal_id: string;
  user_id: string;
  recorded_at: string;
  temp?: number;
  hr?: number;
  rr?: number;
  crt?: number;
  notes?: string;
}

export interface Contact {
  id: string;
  user_id?: string;
  name: string;
  role?: "primary_vet" | "emergency_vet" | "specialist" | "farrier" | "other";
  phone?: string;
  email?: string;
  address?: string;
  is_emergency: boolean;
  species_relevance: Species[];
  sort_order: number;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price_aud?: number;
  image_url?: string;
  species: Species[];
  in_stock: boolean;
  sort_order: number;
}
