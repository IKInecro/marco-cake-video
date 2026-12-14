import { C } from "../theme";

export type Product = {
  id: string;
  name: string;
  price: string;
  desc: string;
  img: string;
  badge?: string;
  badgeBg?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "matcha",
    name: "Brownies Matcha",
    price: "Rp15.000",
    desc: "Cup up to 300ml",
    img: "products/matcha.webp",
    badge: "PROMO MATCHA",
    badgeBg: C.matcha,
  },
  {
    id: "brownies",
    name: "Brownies Coklat",
    price: "Rp15.000",
    desc: "Cup 250ml",
    img: "products/brownies250.webp",
    badge: "BEST SELLER",
    badgeBg: C.pink,
  },
  {
    id: "brownies500",
    name: "Brownies Coklat",
    price: "Rp30.000",
    desc: "Cup 500ml",
    img: "products/brownies500.webp",
  },
  {
    id: "bolu",
    name: "Bolu 7x22 cm",
    price: "Rp45.000",
    desc: "Loyang 7x22 cm",
    img: "products/bolu.webp",
  },
];
