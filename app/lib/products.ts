export type Product = {
  id: number;
  name: string;
  price: number;
};

export const products: Product[] = [
  { id: 1, name: "Ноутбук", price: 2500 },
  { id: 2, name: "Мышь", price: 80 },
  { id: 3, name: "Клавиатура", price: 150 },
];
