export type ProductStatus = "Undetected" | "Online" | "Out of stock";

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  game: string;
  gameId: string;
  image: string;
  price: number;
  status: ProductStatus;
  badge: string;
  tagline: string;
  description: string;
  features: string[];
  variants: ProductVariant[];
};

export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Review = {
  name: string;
  initial: string;
  time: string;
  stars: number;
  text: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type CartLine = {
  productId: string;
  variantId: string;
  quantity: number;
};

export type CartItem = {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  lineTotal: number;
};
