// Catalog data — products, size/frame options, categories.
// Ported verbatim from the Storefront prototype's logic class.

export interface Product {
  id: string;
  title: string;
  photographer: string;
  category: string;
  price: number;
  image: string;
}

export interface SizeOption {
  key: string;
  label: string;
  dim: string;
  add: number;
}

export interface FrameOption {
  key: string;
  label: string;
  swatch: string;
  add: number;
  isNone: boolean;
}

export const PRODUCTS: Product[] = [
  { id: "p1", title: "Coastal fog", photographer: "Maya Iyer", category: "Landscape", price: 3200, image: "https://picsum.photos/seed/fog42/760/950" },
  { id: "p2", title: "Sand dunes", photographer: "Arjun Rao", category: "Landscape", price: 3200, image: "https://picsum.photos/seed/dune9/760/950" },
  { id: "p3", title: "Concrete lines", photographer: "Devika Nair", category: "Architecture", price: 3800, image: "https://picsum.photos/seed/arch3x/760/950" },
  { id: "p4", title: "Stairwell", photographer: "Kabir Shah", category: "Architecture", price: 3800, image: "https://picsum.photos/seed/stair7/760/950" },
  { id: "p5", title: "Monstera study", photographer: "Lena Fox", category: "Botanical", price: 2400, image: "https://picsum.photos/seed/leaf21/760/950" },
  { id: "p6", title: "Dried stems", photographer: "Noor Ali", category: "Botanical", price: 2400, image: "https://picsum.photos/seed/stem5x/760/950" },
  { id: "p7", title: "Still motion", photographer: "Sara Lin", category: "Abstract", price: 2900, image: "https://picsum.photos/seed/abs8x/760/950" },
  { id: "p8", title: "Colour field", photographer: "Ravi Menon", category: "Abstract", price: 2900, image: "https://picsum.photos/seed/field2/760/950" },
  { id: "p9", title: "Harbour, 6am", photographer: "Tara Bose", category: "Black & white", price: 3500, image: "https://picsum.photos/seed/harb6/760/950?grayscale" },
  { id: "p10", title: "Crowd, blurred", photographer: "Imran Q.", category: "Black & white", price: 3500, image: "https://picsum.photos/seed/crowd4/760/950?grayscale" },
  { id: "p11", title: "Salt flats", photographer: "Maya Iyer", category: "Landscape", price: 4200, image: "https://picsum.photos/seed/salt1x/760/950" },
  { id: "p12", title: "Window light", photographer: "Devika Nair", category: "Architecture", price: 3800, image: "https://picsum.photos/seed/win9x/760/950" },
];

export const SIZES: SizeOption[] = [
  { key: "a4", label: "A4", dim: "21 × 30 cm", add: 0 },
  { key: "a3", label: "A3", dim: "30 × 42 cm", add: 1400 },
  { key: "a2", label: "A2", dim: "42 × 59 cm", add: 3200 },
];

export const FRAMES: FrameOption[] = [
  { key: "oak", label: "Natural oak", swatch: "#C9A77C", add: 900, isNone: false },
  { key: "black", label: "Black", swatch: "#1C1917", add: 900, isNone: false },
  { key: "white", label: "White", swatch: "#FFFFFF", add: 900, isNone: false },
  { key: "none", label: "Unframed", swatch: "transparent", add: 0, isNone: true },
];

export const CATS = ["Landscape", "Architecture", "Botanical", "Abstract", "Black & white"];
