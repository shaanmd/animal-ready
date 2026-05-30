import type { Contact } from "@/types";

export const globalContacts: Contact[] = [
  {
    id: "vet-align",
    name: "Vet Align — Dr Shaan Mocke",
    role: "primary_vet",
    phone: "0437 805 220",
    email: "vet@vetalign.com.au",
    is_emergency: false,
    species_relevance: [],
    sort_order: 1,
  },
  {
    id: "westvets-anstead",
    name: "Westvets Anstead (24hr Emergency)",
    role: "emergency_vet",
    phone: "07 3201 8788",
    address: "Anstead, QLD",
    is_emergency: true,
    species_relevance: [],
    sort_order: 2,
  },
  {
    id: "westvets-marburg",
    name: "Westvets Marburg (Large Animal)",
    role: "emergency_vet",
    phone: "07 5464 2444",
    address: "Marburg, QLD",
    is_emergency: true,
    species_relevance: ["horse"],
    sort_order: 3,
  },
];
