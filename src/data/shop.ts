import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "kit-dog",
    name: "Dog First Aid Kit",
    description:
      "Everything you need to stabilise your dog while getting to the vet. Vet-curated for Australian conditions.",
    price_aud: 89,
    image_url: undefined,
    species: ["dog"],
    in_stock: false,
    sort_order: 1,
  },
  {
    id: "kit-cat",
    name: "Cat First Aid Kit",
    description:
      "A vet-curated kit for the unique first aid needs of cats — including blocked cat emergencies.",
    price_aud: 79,
    image_url: undefined,
    species: ["cat"],
    in_stock: false,
    sort_order: 2,
  },
  {
    id: "kit-horse",
    name: "Equine First Aid Kit",
    description:
      "Professional-grade equine first aid for horse owners and property managers in SE Queensland.",
    price_aud: 149,
    image_url: undefined,
    species: ["horse"],
    in_stock: false,
    sort_order: 3,
  },
  {
    id: "kit-all",
    name: "All-Species Kit",
    description:
      "One kit. Every species. Dog, cat, and horse first aid essentials — curated by Dr Shaan Mocke.",
    price_aud: 199,
    image_url: undefined,
    species: [],
    in_stock: false,
    sort_order: 4,
  },
];

export function getProductsBySpecies(species?: "dog" | "cat" | "horse") {
  if (!species) return products;
  return products.filter(
    (p) => p.species.length === 0 || p.species.includes(species)
  );
}
